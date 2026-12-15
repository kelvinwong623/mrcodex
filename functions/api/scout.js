/**
 * Stateless Cloudflare Pages Function proxy for MarvelRivalsAPI.com.
 * Reads MARVEL_RIVALS_API_KEY from Cloudflare Pages environment variables and
 * never logs or persists player queries, UIDs, or match data server-side.
 */

function jsonResponse(payload, status = 200, cacheSeconds = 0) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8'
  };
  if (cacheSeconds > 0) {
    headers['Cache-Control'] = `public, max-age=${cacheSeconds}`;
  } else {
    headers['Cache-Control'] = 'no-store';
  }
  return new Response(JSON.stringify(payload), { status, headers });
}

function toInt(val) {
  const n = Number(val);
  return Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
}

function toWinRate(rawWr, wins, matches) {
  if (rawWr !== undefined && rawWr !== null && rawWr !== '') {
    const parsed = Number(String(rawWr).replace('%', '').trim());
    if (Number.isFinite(parsed)) {
      return parsed <= 1 && matches > 1 ? Math.round(parsed * 100) : Math.round(parsed);
    }
  }
  return matches > 0 ? Math.round((wins / matches) * 100) : 0;
}

function normalizeTopHeroes(raw) {
  const list =
    raw?.heroes_ranked ||
    raw?.player?.heroes_ranked ||
    raw?.heroes ||
    raw?.hero_stats ||
    [];
  if (!Array.isArray(list)) return [];

  return list
    .map((item) => {
      const heroName = String(
        item?.hero_name || item?.name || item?.hero?.name || item?.hero || ''
      ).trim();
      if (!heroName) return null;
      const matches = toInt(item?.matches ?? item?.matches_played ?? item?.games ?? item?.total_matches);
      const wins = toInt(item?.wins ?? item?.matches_won);
      const mvps = toInt(item?.mvp ?? item?.mvps ?? item?.mvp_count);
      const winRate = toWinRate(item?.win_rate ?? item?.winRate, wins, matches);
      return { heroName, matches, wins, winRate, mvps };
    })
    .filter(Boolean)
    .sort((a, b) => b.matches - a.matches)
    .slice(0, 6);
}

function normalizeMatchHistory(rawHistory) {
  const list = Array.isArray(rawHistory)
    ? rawHistory
    : rawHistory?.match_history || rawHistory?.matches || rawHistory?.data || [];
  if (!Array.isArray(list)) return [];

  return list
    .map((m) => {
      const heroName = String(
        m?.hero_name || m?.hero?.name || m?.hero || m?.player_hero?.hero_name || ''
      ).trim();
      if (!heroName) return null;

      const rawResult = m?.is_win ?? m?.win ?? m?.result ?? m?.match_result;
      let result = 'L';
      if (rawResult === true || String(rawResult).toLowerCase() === 'win' || String(rawResult).toUpperCase() === 'W') {
        result = 'W';
      } else if (String(rawResult).toLowerCase() === 'draw' || String(rawResult).toUpperCase() === 'D') {
        result = 'D';
      }

      const kills = m?.kills ?? m?.k;
      const deaths = m?.deaths ?? m?.d;
      const assists = m?.assists ?? m?.a;
      const kda =
        kills !== undefined && deaths !== undefined && assists !== undefined
          ? `${toInt(kills)}/${toInt(deaths)}/${toInt(assists)}`
          : String(m?.kda || '').trim();

      return { heroName, result, kda };
    })
    .filter(Boolean)
    .slice(0, 6);
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const query = (url.searchParams.get('query') || '').trim();
  const includeHistory = url.searchParams.get('includeHistory') === '1';

  if (!query) {
    return jsonResponse(
      { ok: false, code: 'MISSING_QUERY', message: 'Provide a Marvel Rivals username or numeric UID.' },
      400
    );
  }

  const apiKey = (context.env?.MARVEL_RIVALS_API_KEY || '').trim();
  if (!apiKey) {
    return jsonResponse({
      ok: false,
      code: 'API_KEY_NOT_CONFIGURED',
      query,
      message:
        'Add MARVEL_RIVALS_API_KEY in Cloudflare Pages Settings → Environment variables to enable live Marvel Rivals profile lookups.'
    });
  }

  const headers = {
    'x-api-key': apiKey,
    Accept: 'application/json'
  };

  let playerResp;
  try {
    playerResp = await fetch(
      `https://marvelrivalsapi.com/api/v1/player/${encodeURIComponent(query)}`,
      { headers }
    );
  } catch {
    return jsonResponse(
      { ok: false, code: 'UPSTREAM_ERROR', query, message: 'Could not reach MarvelRivalsAPI.' },
      502
    );
  }

  if (playerResp.status === 404 || playerResp.status === 403) {
    return jsonResponse({
      ok: false,
      code: 'PRIVATE_OR_NOT_FOUND',
      query,
      message: 'Player not found or in-game profile is set to Private.'
    });
  }

  if (playerResp.status === 429) {
    return jsonResponse({
      ok: false,
      code: 'RATE_LIMITED',
      query,
      message: 'Rate limited by MarvelRivalsAPI; retry shortly.'
    });
  }

  if (!playerResp.ok) {
    return jsonResponse(
      {
        ok: false,
        code: 'UPSTREAM_ERROR',
        status: playerResp.status,
        query,
        message: `Upstream stats API returned HTTP ${playerResp.status}.`
      },
      502
    );
  }

  const rawPlayer = await playerResp.json().catch(() => null);
  if (!rawPlayer || typeof rawPlayer !== 'object') {
    return jsonResponse(
      { ok: false, code: 'UPSTREAM_ERROR', query, message: 'Invalid JSON received from stats API.' },
      502
    );
  }

  if (rawPlayer.is_private === true || rawPlayer.private === true) {
    return jsonResponse({
      ok: false,
      code: 'PRIVATE_OR_NOT_FOUND',
      query,
      message: 'Player profile is set to Private in-game.'
    });
  }

  let recentMatches = normalizeMatchHistory(rawPlayer);
  if (includeHistory) {
    try {
      const histResp = await fetch(
        `https://marvelrivalsapi.com/api/v1/player/${encodeURIComponent(query)}/match-history?limit=8`,
        { headers }
      );
      if (histResp.ok) {
        const rawHist = await histResp.json().catch(() => null);
        const parsedHist = normalizeMatchHistory(rawHist);
        if (parsedHist.length > 0) recentMatches = parsedHist;
      }
    } catch {
      // Ignore match history lookup failures so seasonal profile stats still return
    }
  }

  const uid = String(rawPlayer.uid ?? rawPlayer.player?.uid ?? '');
  const name = String(rawPlayer.name ?? rawPlayer.player?.name ?? query);
  const rank = String(
    rawPlayer.player?.rank?.rank ??
      rawPlayer.rank?.rank ??
      (typeof rawPlayer.rank === 'string' ? rawPlayer.rank : '') ??
      'Ranked'
  ) || 'Ranked';

  return jsonResponse(
    {
      ok: true,
      isDemo: false,
      player: {
        query,
        uid,
        name,
        rank,
        topHeroes: normalizeTopHeroes(rawPlayer),
        recentMatches
      }
    },
    200,
    120
  );
}
