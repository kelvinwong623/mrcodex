import { HEROES, HERO_BY_ID, ROLES } from '../data/heroes.js';
import { HERO_SYNERGY } from '../data/teamUps.js';

export const PLAYSTYLES = ['any', 'Brawl', 'Dive', 'Poke', 'Anti-Dive', 'Sustain'];

function shuffle(items, rng = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function clampInt(value, fallback = 0) {
  if (value === null || value === undefined || value === '') return fallback;
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.floor(num));
}

function doesHeroMatchPlaystyle(heroId, playstyle) {
  if (!playstyle || playstyle === 'any') return true;
  if (!heroId) return false;
  const archetypes = HERO_SYNERGY[heroId]?.archetypes;
  return Array.isArray(archetypes) && archetypes.includes(playstyle);
}

/**
 * Returns all heroes matching the requested comp playstyle ('any' returns all heroes).
 */
export function getHeroesMatchingPlaystyle(playstyle = 'any') {
  if (!playstyle || playstyle === 'any') {
    return [...HEROES];
  }
  return HEROES.filter((hero) => doesHeroMatchPlaystyle(hero.id, playstyle));
}

/**
 * Computes the eligible hero list for a squad slot based on its profile and favoritesOnly flag.
 */
export function getEligibleHeroes(slot, profilesById) {
  const profile = slot.profileId && profilesById ? profilesById[slot.profileId] : null;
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
 * Normalizes roleRule (or legacy compMode when roleRule is omitted) into min/max role quotas.
 */
function resolveRoleQuotas(roleRule, compMode, activeCount) {
  if (roleRule && typeof roleRule === 'object') {
    const mode = roleRule.mode || 'off';
    if (mode === 'off') {
      return { ok: true, mode: 'off', quotas: null };
    }

    const counts = {
      Vanguard: clampInt(roleRule.Vanguard, 0),
      Duelist: clampInt(roleRule.Duelist, 0),
      Strategist: clampInt(roleRule.Strategist, 0)
    };
    const sum = counts.Vanguard + counts.Duelist + counts.Strategist;

    if (mode === 'min') {
      if (sum > activeCount) {
        return {
          ok: false,
          error: `Minimum role counts sum to ${sum}, which exceeds the ${activeCount} active players.`
        };
      }
      return {
        ok: true,
        mode: 'min',
        quotas: {
          mode: 'min',
          min: counts,
          max: { Vanguard: activeCount, Duelist: activeCount, Strategist: activeCount }
        }
      };
    }

    if (mode === 'fixed') {
      if (sum !== activeCount) {
        return {
          ok: false,
          error: `Fixed role counts sum to ${sum}, which must equal the ${activeCount} active players.`
        };
      }
      return {
        ok: true,
        mode: 'fixed',
        quotas: {
          mode: 'fixed',
          min: counts,
          max: counts
        }
      };
    }

    return { ok: true, mode: 'off', quotas: null };
  }

  // Legacy compMode fallback when roleRule is omitted
  if (compMode === 'balanced') {
    if (activeCount === 6) {
      const fixed = { Vanguard: 2, Duelist: 2, Strategist: 2 };
      return {
        ok: true,
        mode: 'fixed',
        quotas: { mode: 'fixed', min: fixed, max: fixed }
      };
    }
    const base = Math.floor(activeCount / 3);
    const rem = activeCount % 3;
    return {
      ok: true,
      mode: 'balanced',
      quotas: {
        mode: 'balanced',
        min: { Vanguard: base, Duelist: base, Strategist: base },
        max: {
          Vanguard: base + (rem > 0 ? 1 : 0),
          Duelist: base + (rem > 0 ? 1 : 0),
          Strategist: base + (rem > 0 ? 1 : 0)
        }
      }
    };
  }

  if (compMode === 'min-support-tank') {
    const minTank = activeCount >= 2 ? 1 : 0;
    const minSupp = activeCount >= 1 ? 1 : 0;
    return {
      ok: true,
      mode: 'min',
      quotas: {
        mode: 'min',
        min: { Vanguard: minTank, Duelist: 0, Strategist: minSupp },
        max: { Vanguard: activeCount, Duelist: activeCount, Strategist: activeCount }
      }
    };
  }

  return { ok: true, mode: 'off', quotas: null };
}

/**
 * Runs MRV backtracking search over flex-locked and unlocked slots for a candidate map.
 */
function solveAssignments({
  slotsToSolve,
  candidateMap,
  matchingCounts,
  startRoleCounts,
  startChosenIds,
  quotas,
  allowDuplicates,
  prioritizePlaystyle,
  maxSteps
}) {
  const orderedSlots = [...slotsToSolve].sort((a, b) => {
    const diffTotal = candidateMap.get(a.slotIndex).length - candidateMap.get(b.slotIndex).length;
    if (diffTotal !== 0) return diffTotal;
    if (prioritizePlaystyle) {
      return (matchingCounts.get(a.slotIndex) ?? 0) - (matchingCounts.get(b.slotIndex) ?? 0);
    }
    return 0;
  });

  // Precompute how many slots from idx..end can supply each role for fast pruning
  const suffixCapable = Array.from({ length: orderedSlots.length + 1 }, () => ({
    Vanguard: 0,
    Duelist: 0,
    Strategist: 0
  }));
  for (let i = orderedSlots.length - 1; i >= 0; i--) {
    const cands = candidateMap.get(orderedSlots[i].slotIndex);
    const hasRole = { Vanguard: false, Duelist: false, Strategist: false };
    for (const c of cands) hasRole[c.role] = true;
    for (const role of ROLES) {
      suffixCapable[i][role] = suffixCapable[i + 1][role] + (hasRole[role] ? 1 : 0);
    }
  }

  const chosenPicks = new Map();
  const roleCounts = { ...startRoleCounts };
  const chosenIds = new Set(startChosenIds);
  let steps = 0;

  function canStillReachMin(nextIdx) {
    if (!quotas) return true;
    const remainingSlots = orderedSlots.length - nextIdx;
    let needed = 0;
    for (const role of ROLES) {
      const deficit = quotas.min[role] - roleCounts[role];
      if (deficit > 0) {
        if (suffixCapable[nextIdx][role] < deficit) return false;
        needed += deficit;
      }
    }
    return needed <= remainingSlots;
  }

  function solve(idx) {
    if (steps++ > maxSteps) return false;
    if (idx === orderedSlots.length) {
      if (!quotas) return true;
      return ROLES.every((r) => roleCounts[r] >= quotas.min[r] && roleCounts[r] <= quotas.max[r]);
    }

    const slot = orderedSlots[idx];
    const candidates = candidateMap.get(slot.slotIndex);

    for (const candidate of candidates) {
      const { hero, role, isFlexLocked } = candidate;
      if (!isFlexLocked && !allowDuplicates && chosenIds.has(hero.id)) continue;
      if (quotas && roleCounts[role] + 1 > quotas.max[role]) continue;

      roleCounts[role] += 1;
      if (canStillReachMin(idx + 1)) {
        if (!isFlexLocked && !allowDuplicates) chosenIds.add(hero.id);
        chosenPicks.set(slot.slotIndex, candidate);

        if (solve(idx + 1)) return true;

        chosenPicks.delete(slot.slotIndex);
        if (!isFlexLocked && !allowDuplicates) chosenIds.delete(hero.id);
      }
      roleCounts[role] -= 1;
    }

    return false;
  }

  const solved = solve(0);
  return { solved, chosenPicks, roleCounts };
}

/**
 * Rolls heroes for all unlocked, enabled squad slots while respecting pinned/locked heroes,
 * favorites-only filters, duplicate rules, role limits (off/min/fixed), and playstyle preferences.
 */
export function rollSquad({
  slots,
  profilesById,
  compMode = 'any',
  roleRule = null,
  playstyle = 'any',
  allowDuplicates = false,
  rng = Math.random
}) {
  const activeSlots = (slots || []).filter((s) => s.enabled);
  if (activeSlots.length === 0) {
    return { ok: false, error: 'Enable at least one player slot to roll.' };
  }

  const quotaResult = resolveRoleQuotas(roleRule, compMode, activeSlots.length);
  if (!quotaResult.ok) {
    return { ok: false, error: quotaResult.error };
  }
  const quotas = quotaResult.quotas;

  const lockedSlots = activeSlots.filter(
    (s) => s.locked && s.assignedHeroId && HERO_BY_ID[s.assignedHeroId]
  );
  const unlockedSlots = activeSlots.filter(
    (s) => !(s.locked && s.assignedHeroId && HERO_BY_ID[s.assignedHeroId])
  );

  // Check duplicate pinned heroes and split rigid vs multi-role pinned slots
  const usedHeroIds = new Set();
  const rigidRoleCounts = { Vanguard: 0, Duelist: 0, Strategist: 0 };
  const flexLockedSlots = [];

  for (const s of lockedSlots) {
    const hero = HERO_BY_ID[s.assignedHeroId];
    if (!allowDuplicates && usedHeroIds.has(hero.id)) {
      return {
        ok: false,
        error: `${hero.name} is pinned to multiple slots, but duplicate heroes are disabled.`
      };
    }
    usedHeroIds.add(hero.id);

    if (hero.roles.length <= 1) {
      rigidRoleCounts[hero.roles[0]] += 1;
    } else {
      flexLockedSlots.push(s);
    }
  }

  // Validate pinned role conflicts before rolling
  if (quotas) {
    for (const role of ROLES) {
      if (rigidRoleCounts[role] > quotas.max[role]) {
        const ruleLabel = quotas.mode === 'fixed' ? 'Fixed' : 'role';
        return {
          ok: false,
          error: `Pinned heroes already include ${rigidRoleCounts[role]} ${role}(s), exceeding the ${ruleLabel} limit of ${quotas.max[role]}.`
        };
      }
    }

    let neededForMin = 0;
    const shortages = [];
    for (const role of ROLES) {
      if (rigidRoleCounts[role] < quotas.min[role]) {
        const diff = quotas.min[role] - rigidRoleCounts[role];
        neededForMin += diff;
        shortages.push(`${diff} ${role}`);
      }
    }
    const remainingSlotCount = flexLockedSlots.length + unlockedSlots.length;
    if (neededForMin > remainingSlotCount) {
      return {
        ok: false,
        error: `Pinned heroes leave only ${remainingSlotCount} remaining slot(s), which is not enough for the required roles (${shortages.join(', ')}).`
      };
    }
  }

  if (unlockedSlots.length === 0) {
    return {
      ok: false,
      error: 'All active slots are locked. Unlock at least one player to roll.'
    };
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

  // Build candidate pairs for unlocked slots (playstyle matches prioritized and shuffled per tier)
  const effectivePlaystyle = playstyle || 'any';
  const isPlaystyleFiltered = effectivePlaystyle !== 'any';
  const strictCandidatesBySlot = new Map();
  const fullCandidatesBySlot = new Map();
  const matchingCountBySlot = new Map();
  let allSlotsHaveMatchingCandidates = true;

  for (const slot of unlockedSlots) {
    const matchingPairs = [];
    const fallbackPairs = [];

    for (const hero of slotPools.get(slot.slotIndex)) {
      if (!allowDuplicates && usedHeroIds.has(hero.id)) continue;
      const matchesPlaystyle = doesHeroMatchPlaystyle(hero.id, effectivePlaystyle);
      for (const role of hero.roles) {
        const pair = { hero, role, matchesPlaystyle, isFlexLocked: false };
        if (matchesPlaystyle) {
          matchingPairs.push(pair);
        } else {
          fallbackPairs.push(pair);
        }
      }
    }

    if (matchingPairs.length === 0 && fallbackPairs.length === 0) {
      const profile = slot.profileId && profilesById ? profilesById[slot.profileId] : null;
      const who = profile ? profile.name : `Player ${slot.slotIndex + 1}`;
      return {
        ok: false,
        error: `No eligible unique heroes left for ${who}. Add more favorites or allow duplicates.`
      };
    }

    const shuffledMatching = shuffle(matchingPairs, rng);
    const shuffledFallback = shuffle(fallbackPairs, rng);

    if (shuffledMatching.length === 0) {
      allSlotsHaveMatchingCandidates = false;
    }

    matchingCountBySlot.set(slot.slotIndex, shuffledMatching.length);
    strictCandidatesBySlot.set(slot.slotIndex, shuffledMatching);
    fullCandidatesBySlot.set(slot.slotIndex, [...shuffledMatching, ...shuffledFallback]);
  }

  // Add multi-role pinned slots (e.g. Deadpool) so they keep their assigned role if possible or flex to fit quotas
  for (const slot of flexLockedSlots) {
    const hero = HERO_BY_ID[slot.assignedHeroId];
    const preferredRole =
      slot.assignedRole && hero.roles.includes(slot.assignedRole) ? slot.assignedRole : null;
    const otherRoles = shuffle(
      hero.roles.filter((r) => r !== preferredRole),
      rng
    );
    const orderedRoles = preferredRole ? [preferredRole, ...otherRoles] : otherRoles;
    const flexPairs = orderedRoles.map((role) => ({
      hero,
      role,
      matchesPlaystyle: true,
      isFlexLocked: true
    }));

    matchingCountBySlot.set(slot.slotIndex, flexPairs.length);
    strictCandidatesBySlot.set(slot.slotIndex, flexPairs);
    fullCandidatesBySlot.set(slot.slotIndex, flexPairs);
  }

  const slotsToSolve = [...flexLockedSlots, ...unlockedSlots];
  let solution = null;

  // When a playstyle is requested, first try finding a zero-fallback solution
  if (isPlaystyleFiltered && allSlotsHaveMatchingCandidates) {
    const strictAttempt = solveAssignments({
      slotsToSolve,
      candidateMap: strictCandidatesBySlot,
      matchingCounts: matchingCountBySlot,
      startRoleCounts: rigidRoleCounts,
      startChosenIds: usedHeroIds,
      quotas,
      allowDuplicates,
      prioritizePlaystyle: true,
      maxSteps: 4000
    });
    if (strictAttempt.solved) {
      solution = strictAttempt;
    }
  }

  if (!solution) {
    const fullAttempt = solveAssignments({
      slotsToSolve,
      candidateMap: fullCandidatesBySlot,
      matchingCounts: matchingCountBySlot,
      startRoleCounts: rigidRoleCounts,
      startChosenIds: usedHeroIds,
      quotas,
      allowDuplicates,
      prioritizePlaystyle: isPlaystyleFiltered,
      maxSteps: 25000
    });
    if (fullAttempt.solved) {
      solution = fullAttempt;
    }
  }

  if (!solution) {
    return {
      ok: false,
      error:
        'Could not satisfy the team composition rule with the current Favorites Only pools, pinned heroes, and duplicate settings. Try relaxing the role rule, unchecking Favorites Only, or allowing duplicates.'
    };
  }

  const assignments = new Map();
  const fallbackDetails = [];

  for (const slot of flexLockedSlots) {
    const pick = solution.chosenPicks.get(slot.slotIndex);
    if (pick && pick.role !== slot.assignedRole) {
      assignments.set(slot.slotIndex, { heroId: pick.hero.id, role: pick.role });
    }
  }

  for (const slot of unlockedSlots) {
    const pick = solution.chosenPicks.get(slot.slotIndex);
    assignments.set(slot.slotIndex, { heroId: pick.hero.id, role: pick.role });
    if (isPlaystyleFiltered && !pick.matchesPlaystyle) {
      const profile = slot.profileId && profilesById ? profilesById[slot.profileId] : null;
      fallbackDetails.push({
        who: profile ? profile.name : `Player ${slot.slotIndex + 1}`,
        heroName: pick.hero.name,
        favoritesOnly: Boolean(slot.favoritesOnly)
      });
    }
  }

  const warnings = [];
  if (fallbackDetails.length === 1) {
    const f = fallbackDetails[0];
    const reason = f.favoritesOnly
      ? `no ${effectivePlaystyle} hero available in Favorites Only / role limits`
      : `no ${effectivePlaystyle} hero available under role/duplicate limits`;
    warnings.push(`${f.who} fell back to ${f.heroName} (${reason}).`);
  } else if (fallbackDetails.length > 1) {
    const summary = fallbackDetails.map((f) => `${f.who}: ${f.heroName}`).join(', ');
    warnings.push(
      `${fallbackDetails.length} players fell back from ${effectivePlaystyle} due to Favorites Only or role/duplicate limits (${summary}).`
    );
  }

  return {
    ok: true,
    assignments,
    roleCounts: solution.roleCounts,
    warnings
  };
}
