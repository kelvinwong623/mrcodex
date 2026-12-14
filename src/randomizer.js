import { HEROES, HERO_BY_ID, ROLES } from '../data/heroes.js';

function shuffle(items, rng = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Computes the eligible hero list for a squad slot based on its profile and favoritesOnly flag.
 */
export function getEligibleHeroes(slot, profilesById) {
  const profile = slot.profileId ? profilesById[slot.profileId] : null;
  if (slot.favoritesOnly) {
    if (!profile) {
      return {
        heroes: [],
        error: `Slot ${slot.slotIndex + 1} has "Favorites Only" checked, but no profile is assigned.`
      };
    }
    const favHeroes = (profile.favorites || [])
      .map((id) => HERO_BY_ID[id])
      .filter(Boolean);
    if (favHeroes.length === 0) {
      return {
        heroes: [],
        error: `${profile.name} has "Favorites Only" checked, but has 0 favorite heroes selected.`
      };
    }
    return { heroes: favHeroes, error: null };
  }
  return { heroes: HEROES, error: null };
}

/**
 * Checks whether a target role quota can be satisfied across remaining slots.
 */
function getTargetQuotas(compMode, activeCount) {
  if (compMode === 'balanced') {
    if (activeCount === 6) {
      return { min: { Vanguard: 2, Duelist: 2, Strategist: 2 }, max: { Vanguard: 2, Duelist: 2, Strategist: 2 } };
    }
    const base = Math.floor(activeCount / 3);
    const rem = activeCount % 3;
    const min = { Vanguard: base, Duelist: base, Strategist: base };
    const max = {
      Vanguard: base + (rem > 0 ? 1 : 0),
      Duelist: base + (rem > 0 ? 1 : 0),
      Strategist: base + (rem > 0 ? 1 : 0)
    };
    return { min, max };
  }
  if (compMode === 'min-support-tank') {
    const minTank = activeCount >= 2 ? 1 : 0;
    const minSupp = activeCount >= 1 ? 1 : 0;
    return {
      min: { Vanguard: minTank, Duelist: 0, Strategist: minSupp },
      max: { Vanguard: activeCount, Duelist: activeCount, Strategist: activeCount }
    };
  }
  return null;
}

/**
 * Rolls heroes for all unlocked, enabled squad slots while respecting favorites-only filters,
 * duplicate rules, locked slots, and optional team composition constraints.
 */
export function rollSquad({
  slots,
  profilesById,
  compMode = 'any',
  allowDuplicates = false,
  rng = Math.random
}) {
  const activeSlots = slots.filter((s) => s.enabled);
  if (activeSlots.length === 0) {
    return { ok: false, error: 'Enable at least one player slot to roll.' };
  }

  const lockedSlots = activeSlots.filter((s) => s.locked && s.assignedHeroId && HERO_BY_ID[s.assignedHeroId]);
  const unlockedSlots = activeSlots.filter((s) => !(s.locked && s.assignedHeroId && HERO_BY_ID[s.assignedHeroId]));

  if (unlockedSlots.length === 0) {
    return { ok: false, error: 'All active slots are locked. Unlock at least one player to roll.' };
  }

  // Validate pools for every unlocked slot upfront
  const slotPools = new Map();
  for (const slot of unlockedSlots) {
    const { heroes, error } = getEligibleHeroes(slot, profilesById);
    if (error) {
      return { ok: false, error };
    }
    slotPools.set(slot.slotIndex, heroes);
  }

  // Count already-locked roles and used hero IDs
  const usedHeroIds = new Set(lockedSlots.map((s) => s.assignedHeroId));
  const initialRoleCounts = { Vanguard: 0, Duelist: 0, Strategist: 0 };
  for (const s of lockedSlots) {
    const hero = HERO_BY_ID[s.assignedHeroId];
    const role = s.assignedRole && hero.roles.includes(s.assignedRole) ? s.assignedRole : hero.roles[0];
    initialRoleCounts[role] += 1;
  }

  const quotas = getTargetQuotas(compMode, activeSlots.length);

  if (quotas) {
    for (const role of ROLES) {
      if (initialRoleCounts[role] > quotas.max[role]) {
        return {
          ok: false,
          error: `Locked slots already have ${initialRoleCounts[role]} ${role}(s), exceeding the ${compMode === 'balanced' ? '2-2-2' : 'comp'} limit of ${quotas.max[role]}.`
        };
      }
    }
  }

  // Build candidate (hero, role) pairs per unlocked slot
  const candidatesBySlot = new Map();
  for (const slot of unlockedSlots) {
    const pairs = [];
    for (const hero of slotPools.get(slot.slotIndex)) {
      if (!allowDuplicates && usedHeroIds.has(hero.id)) continue;
      for (const role of hero.roles) {
        pairs.push({ hero, role });
      }
    }
    if (pairs.length === 0) {
      const profile = slot.profileId ? profilesById[slot.profileId] : null;
      const who = profile ? profile.name : `Player ${slot.slotIndex + 1}`;
      return {
        ok: false,
        error: `No eligible unique heroes left for ${who}. Add more favorites or allow duplicates.`
      };
    }
    candidatesBySlot.set(slot.slotIndex, shuffle(pairs, rng));
  }

  // Order slots by fewest candidates first (MRV) for fast backtracking
  const orderedSlots = [...unlockedSlots].sort(
    (a, b) => candidatesBySlot.get(a.slotIndex).length - candidatesBySlot.get(b.slotIndex).length
  );

  const assignments = new Map();
  const roleCounts = { ...initialRoleCounts };
  const chosenIds = new Set(usedHeroIds);
  let steps = 0;
  const MAX_STEPS = 25000;

  function canStillReachMin(remainingSlots) {
    if (!quotas) return true;
    let needed = 0;
    for (const role of ROLES) {
      if (roleCounts[role] < quotas.min[role]) {
        needed += quotas.min[role] - roleCounts[role];
      }
    }
    return needed <= remainingSlots;
  }

  function solve(idx) {
    if (steps++ > MAX_STEPS) return false;
    if (idx === orderedSlots.length) {
      if (!quotas) return true;
      return ROLES.every((r) => roleCounts[r] >= quotas.min[r] && roleCounts[r] <= quotas.max[r]);
    }

    const remainingAfterThis = orderedSlots.length - idx - 1;
    const slot = orderedSlots[idx];
    const candidates = candidatesBySlot.get(slot.slotIndex);

    for (const { hero, role } of candidates) {
      if (!allowDuplicates && chosenIds.has(hero.id)) continue;
      if (quotas && roleCounts[role] + 1 > quotas.max[role]) continue;

      roleCounts[role] += 1;
      if (canStillReachMin(remainingAfterThis)) {
        if (!allowDuplicates) chosenIds.add(hero.id);
        assignments.set(slot.slotIndex, { heroId: hero.id, role });

        if (solve(idx + 1)) return true;

        assignments.delete(slot.slotIndex);
        if (!allowDuplicates) chosenIds.delete(hero.id);
      }
      roleCounts[role] -= 1;
    }

    return false;
  }

  const solved = solve(0);
  if (!solved) {
    return {
      ok: false,
      error:
        'Could not satisfy the team composition rule with the current Favorites Only pools and duplicate settings. Try relaxing the comp rule or unchecking Favorites Only for a player.'
    };
  }

  return {
    ok: true,
    assignments,
    roleCounts
  };
}
