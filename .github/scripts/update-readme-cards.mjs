import { mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const USERNAME = 'prem-k-r';
const TOKEN = process.env.GITHUB_TOKEN || '';
const ASSETS_DIR = join(process.cwd(), 'assets');
const TRAILHEAD_B64 = readFileSync(join(process.cwd(), '.github', 'scripts', 'trailhead-b64.txt'), 'utf8').trim();
const REPO_ICONS = JSON.parse(readFileSync(join(process.cwd(), '.github', 'scripts', 'repo-icons.json'), 'utf8'));

const FONT_STACK = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const THEMES = {
  dark: {
    bg: '#121218',
    border: '#343442',
    divider: '#1c1c24',
    pillBg: '#1f1f27',
    pillOpacity: '0.55',
    text: '#ededf2',
    muted: '#9b9aa6',
    accent: '#f0894f',
    heatmap: ['#1b1b24', '#4d2310', '#853c1b', '#bd582b', '#f0894f'],
  },
  light: {
    bg: '#ffffff',
    border: '#e4e4e9',
    divider: '#ececf0',
    pillBg: '#f4f4f7',
    pillOpacity: '0.85',
    text: '#17161a',
    muted: '#5e5b66',
    accent: '#c85e24',
    heatmap: ['#efeff3', '#fbd5be', '#f7b28b', '#f0894f', '#c85e24'],
  },
};

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#663399',
  Python: '#3572A5',
  Java: '#b07219',
  C: '#555555',
  Apex: '#1797c0',
  Shell: '#89e051',
  SQL: '#e38c00',
};

const FEATURED_REPOS = [
  { name: 'MaterialYouNewTab', label: 'browser extension' },
  { name: 'CRXtract', label: 'developer tool' },
  { name: 'Salesforce-Inspector-Reloaded-Plus', label: 'browser extension' },
  { name: 'Frostmark', label: 'browser extension' },
  { name: 'multilingual-quotes-api', label: 'api', language: 'JSON', languageColor: '#cbcb41' },
  { name: 'MYNT-Themes', label: 'themes', language: 'JSON', languageColor: '#cbcb41' },
];

const BADGES = [
  {
    id: 'website',
    label: 'prem-k-r.github.io',
    color: '#f0894f',
    lightColor: '#c85e24',
    scale: 1,
    path: 'm7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z',
  },
  {
    id: 'email',
    label: 'Email',
    color: '#EA4335',
    path: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    color: '#0A66C2',
    path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    color: '#26A5E4',
    path: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0Zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635Z',
  },
  {
    id: 'trailhead',
    label: 'Trailhead',
    imageDataUri: `data:image/png;base64,${TRAILHEAD_B64}`,
  },
];

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapText(text, maxChars, maxLines = 2) {
  const words = (text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, Math.max(0, maxChars - 1)).trimEnd() + '…';
  }
  return lines;
}

async function fetchJson(url) {
  const headers = {
    'User-Agent': 'prem-k-r-readme-generator',
    Accept: 'application/vnd.github+json',
  };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`GitHub API ${url} returned ${res.status}`);
  return res.json();
}

async function fetchGraphQL() {
  if (!TOKEN) return null;
  const query = `
    query($login: String!) {
      user(login: $login) {
        createdAt
        repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC) {
          totalCount
          nodes {
            name
            isFork
            description
            stargazerCount
            forkCount
            primaryLanguage { name color }
            languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                size
                node { name color }
              }
            }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
        }
      }
    }
  `;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'User-Agent': 'prem-k-r-readme-generator',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    },
    body: JSON.stringify({ query, variables: { login: USERNAME } }),
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json?.data?.user || null;
}

function computeStreaks(days) {
  let longest = 0;
  let running = 0;
  for (const d of days) {
    if (d.contributionCount > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  let current = 0;
  let sinceDate = '';
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].contributionCount > 0) {
      current += 1;
      sinceDate = days[i].date;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }
  return { current, longest, sinceDate };
}

function formatSince(dateStr) {
  if (!dateStr) return 'active';
  const d = new Date(`${dateStr}T00:00:00Z`);
  return `since ${d.toLocaleString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}`;
}

async function getGitHubData() {
  const gql = await fetchGraphQL();
  if (gql) {
    const allRepos = gql.repositories.nodes;
    const ownRepos = allRepos.filter((r) => !r.isFork);
    const stars = ownRepos.reduce((sum, r) => sum + r.stargazerCount, 0);
    const langMap = new Map();
    for (const r of ownRepos) {
      for (const edge of r.languages.edges) {
        const prev = langMap.get(edge.node.name) || { name: edge.node.name, color: edge.node.color || '#8b949e', size: 0 };
        prev.size += edge.size;
        langMap.set(edge.node.name, prev);
      }
    }
    const totalBytes = [...langMap.values()].reduce((s, l) => s + l.size, 0) || 1;
    const topLanguages = [...langMap.values()]
      .sort((a, b) => b.size - a.size)
      .slice(0, 5)
      .map((l) => ({
        name: l.name,
        color: l.color,
        pct: (l.size / totalBytes) * 100,
      }));

    const weeks = gql.contributionsCollection.contributionCalendar.weeks;
    const days = weeks.flatMap((w) => w.contributionDays);
    const streak = computeStreaks(days);

    return {
      sinceYear: new Date(gql.createdAt).getUTCFullYear(),
      stars,
      reposCount: ownRepos.length,
      totalContributions: gql.contributionsCollection.contributionCalendar.totalContributions,
      streak,
      topLanguages,
      weeks,
      reposByName: new Map(
        allRepos.map((r) => [
          r.name,
          {
            name: r.name,
            description: r.description || '',
            stars: r.stargazerCount,
            forks: r.forkCount,
            language: r.primaryLanguage?.name || '',
            languageColor: r.primaryLanguage?.color || LANG_COLORS[r.primaryLanguage?.name] || '#8b949e',
          },
        ])
      ),
    };
  }

  const [user, repos] = await Promise.all([
    fetchJson(`https://api.github.com/users/${USERNAME}`),
    fetchJson(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=100`),
  ]);

  const ownRepos = repos.filter((r) => !r.fork);
  const stars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const langCounts = new Map();
  for (const r of ownRepos) {
    if (!r.language) continue;
    langCounts.set(r.language, (langCounts.get(r.language) || 0) + 1);
  }
  const totalLangRepos = [...langCounts.values()].reduce((s, n) => s + n, 0) || 1;
  const topLanguages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      color: LANG_COLORS[name] || '#8b949e',
      pct: (count / totalLangRepos) * 100,
    }));

  return {
    sinceYear: new Date(user.created_at).getUTCFullYear(),
    stars,
    reposCount: ownRepos.length,
    totalContributions: null,
    streak: null,
    topLanguages,
    weeks: null,
    reposByName: new Map(
      repos.map((r) => [
        r.name,
        {
          name: r.name,
          description: r.description || '',
          stars: r.stargazers_count || 0,
          forks: r.forks_count || 0,
          language: r.language || '',
          languageColor: LANG_COLORS[r.language] || '#8b949e',
        },
      ])
    ),
  };
}

function renderBanner(themeName) {
  const t = THEMES[themeName];
  const h = 96;
  const gridLines = [];
  for (let x = 24; x < 880; x += 24) gridLines.push(`M${x} 0V${h}`);
  for (let y = 24; y < h; y += 24) gridLines.push(`M0 ${y}H880`);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${h}" viewBox="0 0 880 ${h}" fill="none" role="img" aria-label="Hey, I'm Prem">
<title>Hey, I'm Prem</title>
<style>text{font-family:${FONT_STACK}}</style>
<rect x="0.5" y="0.5" width="879" height="${h - 1}" rx="14" fill="${t.bg}" stroke="${t.border}"/>
<defs>
  <radialGradient id="fade" cx="0.72" cy="0.5" r="0.75"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <mask id="m"><rect width="880" height="${h}" fill="url(#fade)"/></mask>
  <clipPath id="c"><rect x="1" y="1" width="878" height="${h - 2}" rx="13"/></clipPath>
</defs>
<g clip-path="url(#c)">
  <path d="${gridLines.join('')}" stroke="${t.divider}" stroke-width="1" mask="url(#m)"/>
</g>
<text x="36" y="61" font-size="44" font-weight="800" fill="${t.text}" letter-spacing="-1">Hey, I&#39;m Prem</text>
</svg>
`;
}

function renderBadge(badge, themeName) {
  const t = THEMES[themeName];
  const iconColor = themeName === 'light' && badge.lightColor ? badge.lightColor : badge.color;
  const width = Math.round(48 + badge.label.length * 8.1);
  const iconEl = badge.imageDataUri
    ? `<image href="${badge.imageDataUri}" x="12" y="8" width="18" height="18"/>`
    : `<g transform="translate(13 9) scale(${badge.scale ?? 0.6667})"><path d="${badge.path}" fill="${iconColor}"/></g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="34" viewBox="0 0 ${width} 34" fill="none" role="img" aria-label="${esc(badge.label)}">
<title>${esc(badge.label)}</title>
<style>text{font-family:${FONT_STACK}}</style>
<rect x="0.5" y="0.5" width="${width - 1}" height="33" rx="10" fill="${t.bg}" stroke="${t.border}"/>
${iconEl}
<text x="38" y="21.5" font-size="12.5" font-weight="500" fill="${t.text}">${esc(badge.label)}</text>
</svg>
`;
}

function renderRepoCard(repo, item, themeName) {
  const t = THEMES[themeName];
  const title = repo.name;
  const descLines = wrapText(repo.description || 'Open-source project on GitHub.', 84, 2);
  const langName = item.language || repo.language || 'Markdown';
  const langColor = item.languageColor || repo.languageColor || '#8b949e';
  const customIcon = REPO_ICONS[repo.name];
  const iconEl = customIcon
    ? `<image href="${customIcon}" x="28" y="41" width="20" height="20" preserveAspectRatio="xMidYMid meet"/>`
    : `<path transform="translate(28 44) scale(1)" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" fill="${t.muted}"/>`;
  const titleX = customIcon ? 56 : 52;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="118" viewBox="0 0 880 118" fill="none" role="img" aria-label="${USERNAME}/${esc(repo.name)}">
<title>${USERNAME}/${esc(repo.name)}</title>
<style>text{font-family:${FONT_STACK}}</style>
<rect x="0.5" y="0.5" width="879" height="117" rx="14" fill="${t.bg}" stroke="${t.border}"/>
<text x="28" y="32" font-size="11" font-weight="700" fill="${t.accent}" letter-spacing="1.2">${esc(item.label.toUpperCase())}</text>
${iconEl}
<text x="${titleX}" y="58" font-size="18" font-weight="800" fill="${t.text}">${esc(title)}</text>
${descLines[0] ? `<text x="28" y="82" font-size="12.5" font-weight="400" fill="${t.muted}">${esc(descLines[0])}</text>` : ''}
${descLines[1] ? `<text x="28" y="100" font-size="12.5" font-weight="400" fill="${t.muted}">${esc(descLines[1])}</text>` : ''}
<line x1="708" y1="22" x2="708" y2="96" stroke="${t.divider}"/>
<circle cx="737" cy="36" r="5" fill="${langColor}"/>
<text x="750" y="40" font-size="12" font-weight="400" fill="${t.text}">${esc(langName)}</text>
<path transform="translate(730 52) scale(0.875)" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" fill="${t.muted}"/>
<text x="750" y="64" font-size="12" font-weight="400" fill="${t.text}">${repo.stars}</text>
<path transform="translate(730 76) scale(0.875)" d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" fill="${t.muted}"/>
<text x="750" y="88" font-size="12" font-weight="400" fill="${t.text}">${repo.forks}</text>
</svg>
`;
}

function renderStatsCard(data, themeName) {
  const t = THEMES[themeName];
  const hasCalendar = Array.isArray(data.weeks) && data.weeks.length > 0;
  const height = hasCalendar ? 462 : 254;
  const fmt = (n) => (n === null || n === undefined ? '—' : n.toLocaleString('en-US'));
  const starsText = fmt(data.stars);

  const streakDays = data.streak ? String(data.streak.current) : String(data.reposCount);
  const streakUnit = data.streak ? 'days' : 'repos';
  const streakSub = data.streak ? formatSince(data.streak.sinceDate) : 'public repositories';
  const streakHeader = data.streak ? 'CURRENT STREAK' : 'OPEN SOURCE';
  const metric1Label = data.streak ? 'LONGEST' : 'TOP REPO';
  const metric1Val = data.streak ? `${data.streak.longest} days` : 'MaterialYouNewTab';
  const metric2Label = data.streak ? 'CONTRIBUTIONS' : '';
  const metric2Val = data.streak ? fmt(data.totalContributions) : '';

  const barWidth = 262;
  let barX = 590;
  const barSegments = data.topLanguages
    .map((l) => {
      const w = Math.max(2, (l.pct / 100) * barWidth);
      const seg = `<rect x="${barX.toFixed(2)}" y="98" width="${w.toFixed(2)}" height="8" fill="${l.color}"/>`;
      barX += w;
      return seg;
    })
    .join('');

  const langRows = data.topLanguages
    .map((l, i) => {
      const y = 130 + i * 23;
      const pctText = l.pct >= 10 ? `${Math.round(l.pct)}%` : `${l.pct.toFixed(1)}%`;
      return (
        `<circle cx="594" cy="${y - 4}" r="4" fill="${l.color}"/>` +
        `<text x="606" y="${y}" font-size="13" font-weight="400" fill="${t.text}">${esc(l.name)}</text>` +
        `<text x="852" y="${y}" font-size="13" font-weight="400" fill="${t.muted}" text-anchor="end">${pctText}</text>`
      );
    })
    .join('\n');

  let calendarSvg = '';
  if (hasCalendar) {
    const weeks = data.weeks.slice(-53);
    const maxCount = Math.max(1, ...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
    const cells = [];
    let lastMonth = '';
    weeks.forEach((week, wi) => {
      const x = 28 + wi * 15.6;
      const firstDay = week.contributionDays[0];
      if (firstDay) {
        const m = new Date(`${firstDay.date}T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
        if (m !== lastMonth && wi < weeks.length - 1) {
          lastMonth = m;
          cells.push(`<text x="${x.toFixed(2)}" y="306" font-size="10" font-weight="400" fill="${t.muted}">${m}</text>`);
        }
      }
      week.contributionDays.forEach((day, di) => {
        const y = 314 + di * 15.6;
        const c = day.contributionCount;
        const level = c === 0 ? 0 : Math.min(4, Math.ceil((c / maxCount) * 4));
        cells.push(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="12.6" height="12.6" rx="2.5" fill="${t.heatmap[level]}"><title>${c} on ${day.date}</title></rect>`);
      });
    });

    const legend = t.heatmap
      .map((color, idx) => `<rect x="${758 + idx * 13}" y="430.23" width="10" height="10" rx="2" fill="${color}"/>`)
      .join('');

    calendarSvg = `
<line x1="28" y1="252" x2="852" y2="252" stroke="${t.divider}"/>
<text x="28" y="282" font-size="11" font-weight="700" fill="${t.muted}" letter-spacing="1.2">LAST YEAR</text>
<text x="852" y="282" font-size="12" font-weight="400" fill="${t.muted}" text-anchor="end">${fmt(data.totalContributions)} contributions</text>
${cells.join('\n')}
<text x="750" y="439.23" font-size="10" font-weight="400" fill="${t.muted}" text-anchor="end">less</text>
${legend}
<text x="828" y="439.23" font-size="10" font-weight="400" fill="${t.muted}">more</text>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${height}" viewBox="0 0 880 ${height}" fill="none" role="img" aria-label="Prem's GitHub stats">
<title>Prem's GitHub stats</title>
<style>text{font-family:${FONT_STACK}}</style>
<rect x="0.5" y="0.5" width="879" height="${height - 1}" rx="14" fill="${t.bg}" stroke="${t.border}"/>
<text x="28" y="44" font-size="15" font-weight="800" fill="${t.text}">@${USERNAME}</text>
<text x="118" y="44" font-size="12" font-weight="400" fill="${t.muted}">on GitHub</text>
<text x="852" y="44" font-size="11" font-weight="700" fill="${t.accent}" text-anchor="end" letter-spacing="1">since ${data.sinceYear}</text>
<line x1="28" y1="60" x2="852" y2="60" stroke="${t.divider}"/>
<text x="28" y="84" font-size="11" font-weight="700" fill="${t.muted}" letter-spacing="1.2">TOTAL STARS</text>
<text x="28" y="146" font-size="52" font-weight="800" fill="${t.accent}" letter-spacing="-1.5">${starsText}</text>
<text x="28" y="170" font-size="12" font-weight="400" fill="${t.muted}">earned across GitHub</text>
<text x="324" y="84" font-size="11" font-weight="700" fill="${t.muted}" letter-spacing="1.2">${streakHeader}</text>
<text x="322" y="146" font-size="52" font-weight="800" fill="${t.accent}" letter-spacing="-1.5">${streakDays}</text>
<text x="${326 + streakDays.length * 32}" y="146" font-size="14" font-weight="500" fill="${t.muted}">${streakUnit}</text>
<text x="324" y="170" font-size="12" font-weight="400" fill="${t.muted}">${esc(streakSub)}</text>
<text x="324" y="202" font-size="10" font-weight="700" fill="${t.muted}" letter-spacing="1">${metric1Label}</text>
<text x="324" y="222" font-size="14" font-weight="700" fill="${t.text}">${esc(metric1Val)}</text>
${metric2Label ? `<text x="429" y="202" font-size="10" font-weight="700" fill="${t.muted}" letter-spacing="1">${metric2Label}</text>` : ''}
${metric2Val ? `<text x="429" y="222" font-size="14" font-weight="700" fill="${t.text}">${esc(metric2Val)}</text>` : ''}
<text x="590" y="84" font-size="11" font-weight="700" fill="${t.muted}" letter-spacing="1.2">TOP LANGUAGES</text>
<clipPath id="bar"><rect x="590" y="98" width="${barWidth}" height="8" rx="4"/></clipPath>
<g clip-path="url(#bar)"><rect x="590" y="98" width="${barWidth}" height="8" fill="${t.divider}"/>${barSegments}</g>
${langRows}
<line x1="296" y1="76" x2="296" y2="226" stroke="${t.divider}"/>
<line x1="562" y1="76" x2="562" y2="226" stroke="${t.divider}"/>
${calendarSvg}
</svg>
`;
}

async function main() {
  mkdirSync(ASSETS_DIR, { recursive: true });
  const data = await getGitHubData();

  const expectedFiles = new Set();

  for (const theme of ['dark', 'light']) {
    const files = [
      [`banner-${theme}.svg`, renderBanner(theme)],
      [`stats-${theme}.svg`, renderStatsCard(data, theme)],
      ...BADGES.map((b) => [`badge-${b.id}-${theme}.svg`, renderBadge(b, theme)]),
      ...FEATURED_REPOS.map((item) => {
        const repo = data.reposByName.get(item.name) || {
          name: item.name,
          description: '',
          stars: 0,
          forks: 0,
          language: 'JavaScript',
          languageColor: LANG_COLORS.JavaScript,
        };
        return [`repo-${item.name}-${theme}.svg`, renderRepoCard(repo, item, theme)];
      }),
    ];

    for (const [filename, content] of files) {
      expectedFiles.add(filename);
      writeFileSync(join(ASSETS_DIR, filename), content);
    }
  }

  for (const existing of readdirSync(ASSETS_DIR)) {
    if (existing.endsWith('.svg') && !expectedFiles.has(existing)) {
      unlinkSync(join(ASSETS_DIR, existing));
    }
  }

  console.log(`Generated ${expectedFiles.size} SVGs in ${ASSETS_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
