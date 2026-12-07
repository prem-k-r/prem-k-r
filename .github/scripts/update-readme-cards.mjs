import { mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const USERNAME = 'prem-k-r';
const TOKEN = process.env.GITHUB_TOKEN || '';
const ASSETS_DIR = join(process.cwd(), 'assets');
const TRAILHEAD_B64 = readFileSync(join(process.cwd(), '.github', 'scripts', 'trailhead-b64.txt'), 'utf8').trim();

const FONT_STACK = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

const THEMES = {
  dark: {
    bg: '#121218',
    border: '#24242c',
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

const SKILL_GROUPS = [
  {
    title: 'PLATFORMS',
    items: [
      { name: 'Salesforce', color: '#00A1E0', path: 'M10.006 5.415a4.195 4.195 0 0 1 3.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.176 5.22c-.345 0-.69-.044-1.02-.104a3.75 3.75 0 0 1-3.3 1.95c-.6 0-1.155-.15-1.65-.375A4.314 4.314 0 0 1 8.88 20.4a4.302 4.302 0 0 1-4.05-2.82c-.27.062-.54.076-.825.076-2.204 0-4.005-1.8-4.005-4.05 0-1.5.811-2.805 2.01-3.51-.255-.57-.39-1.2-.39-1.846 0-2.58 2.1-4.65 4.65-4.65 1.53 0 2.85.705 3.72 1.8' },
      { name: 'LWC', color: '#00A1E0', path: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z' },
      { name: 'GitHub', color: '#ededf2', lightColor: '#181717', path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' },
      { name: 'Git', color: '#F05032', path: 'M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187' },
      { name: 'VS Code', color: '#007ACC', path: 'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z' },
    ],
  },
  {
    title: 'LANGUAGES',
    items: [
      { name: 'Apex', color: '#1797C0', path: 'M12 2 2 21h4.2l2.1-4.2h7.4L17.8 21H22L12 2Zm-2.1 11.4L12 9.1l2.1 4.3H9.9Z' },
      { name: 'JavaScript', color: '#F7DF1E', path: 'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z' },
      { name: 'Python', color: '#3776AB', path: 'M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09zm3.378 20.3c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 16.361 24 10.181c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 22.15 12.086 22.15zm3.206-1.85a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z' },
      { name: 'Java', color: '#ED8B00', path: 'M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639' },
      { name: 'C', color: '#A8B9CC', path: 'M16.592 9.196s-.355-3.347-3.679-3.441c-3.325-.093-5.05 2.501-5.05 6.224 0 3.723 1.874 6.462 5.098 6.462 3.224 0 3.63-3.679 3.63-3.679l6.265.374s.369 3.337-2.25 5.875c-2.618 2.539-5.833 2.952-8.081 2.936-2.248-.018-5.357.035-8.374-2.99-3.018-3.025-3.525-5.94-3.525-8.779 0-2.838.554-6.609 4.028-9.527C7.072.633 9.754.051 11.964.051c8.742 0 10.673 6.235 10.892 8.765z' },
      { name: 'HTML', color: '#E34F26', path: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z' },
      { name: 'CSS', color: '#1572B6', path: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z' },
      { name: 'SQL', color: '#4479A1', path: 'M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4Zm0 2c4.42 0 8 1.12 8 2.5S16.42 9 12 9 4 7.88 4 6.5 7.58 4 12 4Zm0 16c-4.42 0-8-1.12-8-2.5V14.3c1.82 1.03 4.74 1.7 8 1.7s6.18-.67 8-1.7v3.2c0 1.38-3.58 2.5-8 2.5Zm0-6c-4.42 0-8-1.12-8-2.5V8.3c1.82 1.03 4.74 1.7 8 1.7s6.18-.67 8-1.7v3.2c0 1.38-3.58 2.5-8 2.5Z' },
      { name: 'Markdown', color: '#ededf2', lightColor: '#181717', path: 'M22.27 19.385H1.73A1.73 1.73 0 0 1 0 17.655V6.345a1.73 1.73 0 0 1 1.73-1.73h20.54A1.73 1.73 0 0 1 24 6.345v11.308a1.73 1.73 0 0 1-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z' },
      { name: 'SVG', color: '#FFB13B', path: 'M5.48 16.215a1.815 1.815 0 0 1-2.567 0L.532 13.834a1.815 1.815 0 1 1 2.567-2.567l1.097 1.098v-5.73a1.815 1.815 0 1 1 3.63 0v5.73l1.098-1.098a1.815 1.815 0 1 1 2.567 2.567l-2.382 2.38a1.815 1.815 0 0 1-2.567 0Zm13.04-8.43a1.815 1.815 0 0 1 2.567 0l2.381 2.381a1.815 1.815 0 1 1-2.567 2.567l-1.097-1.098v5.73a1.815 1.815 0 1 1-3.63 0v-5.73l-1.098 1.098a1.815 1.815 0 1 1-2.567-2.567l2.382-2.38a1.815 1.815 0 0 1 2.567 0Z' },
    ],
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
  const h = 144;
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
  <radialGradient id="glow" cx="0.85" cy="0.15" r="0.6"><stop offset="0" stop-color="${t.accent}" stop-opacity="0.16"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></radialGradient>
</defs>
<g clip-path="url(#c)">
  <rect width="880" height="${h}" fill="url(#glow)"/>
  <path d="${gridLines.join('')}" stroke="${t.divider}" stroke-width="1" mask="url(#m)"/>
</g>
<text x="44" y="54" font-size="12" font-weight="700" fill="${t.accent}" letter-spacing="2">SALESFORCE DEVELOPER &amp; ADMIN</text>
<text x="42" y="102" font-size="44" font-weight="800" fill="${t.text}" letter-spacing="-1">Hey, I&#39;m Prem</text>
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

function renderSkills(themeName) {
  const t = THEMES[themeName];
  const pillW = 128;
  const pillH = 31;
  const gapX = 9;
  const gapY = 10;
  const startX = 170;
  const maxCols = 5;

  let y = 20;
  const rows = [];

  for (const group of SKILL_GROUPS) {
    rows.push(`<text x="28" y="${y + 20}" font-size="11" font-weight="700" fill="${t.muted}" letter-spacing="1.2">${esc(group.title)}</text>`);
    group.items.forEach((item, idx) => {
      const col = idx % maxCols;
      const row = Math.floor(idx / maxCols);
      const px = startX + col * (pillW + gapX);
      const py = y + row * (pillH + gapY);
      const iconColor = themeName === 'light' && item.lightColor ? item.lightColor : item.color;
      rows.push(
        `<rect x="${px}.5" y="${py}.5" width="${pillW}" height="${pillH}" rx="8" fill="${t.pillBg}" fill-opacity="${t.pillOpacity}" stroke="${t.border}"/>`,
        `<g transform="translate(${px + 10} ${py + 8}) scale(0.625)"><path d="${item.path}" fill="${iconColor}"/></g>`,
        `<text x="${px + 33}" y="${py + 20}" font-size="12" font-weight="500" fill="${t.text}">${esc(item.name)}</text>`
      );
    });
    const rowCount = Math.ceil(group.items.length / maxCols);
    y += rowCount * pillH + (rowCount - 1) * gapY + 18;
  }

  const height = y + 4;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${height}" viewBox="0 0 880 ${height}" fill="none" role="img" aria-label="Skills">
<title>Skills</title>
<style>text{font-family:${FONT_STACK}}</style>
<rect x="0.5" y="0.5" width="879" height="${height - 1}" rx="14" fill="${t.bg}" stroke="${t.border}"/>
${rows.join('\n')}
</svg>
`;
}

function renderRepoCard(repo, item, themeName) {
  const t = THEMES[themeName];
  const title = repo.name;
  const titleSize = title.length > 26 ? 14.5 : 18;
  const descLines = wrapText(repo.description || 'Open-source project on GitHub.', 46, 2);
  const langName = item.language || repo.language || 'Markdown';
  const langColor = item.languageColor || repo.languageColor || '#8b949e';
  const starX = 40 + langName.length * 7.5 + 24;
  const forkX = starX + String(repo.stars).length * 7.5 + 30;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="164" viewBox="0 0 420 164" fill="none" role="img" aria-label="${USERNAME}/${esc(repo.name)}">
<title>${USERNAME}/${esc(repo.name)}</title>
<style>text{font-family:${FONT_STACK}}</style>
<rect x="0.5" y="0.5" width="419" height="163" rx="14" fill="${t.bg}" stroke="${t.border}"/>
<text x="24" y="38" font-size="11" font-weight="700" fill="${t.accent}" letter-spacing="1.2">${esc(item.label.toUpperCase())}</text>
<path transform="translate(24 51) scale(1)" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" fill="${t.muted}"/>
<text x="48" y="65" font-size="${titleSize}" font-weight="800" fill="${t.text}">${esc(title)}</text>
${descLines[0] ? `<text x="24" y="94" font-size="12.5" font-weight="400" fill="${t.muted}">${esc(descLines[0])}</text>` : ''}
${descLines[1] ? `<text x="24" y="114" font-size="12.5" font-weight="400" fill="${t.muted}">${esc(descLines[1])}</text>` : ''}
<circle cx="29" cy="136" r="5" fill="${langColor}"/>
<text x="40" y="140" font-size="12" font-weight="400" fill="${t.text}">${esc(langName)}</text>
<path transform="translate(${starX} 128) scale(0.875)" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" fill="${t.muted}"/>
<text x="${starX + 19}" y="140" font-size="12" font-weight="400" fill="${t.text}">${repo.stars}</text>
<path transform="translate(${forkX} 128) scale(0.875)" d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" fill="${t.muted}"/>
<text x="${forkX + 19}" y="140" font-size="12" font-weight="400" fill="${t.text}">${repo.forks}</text>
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
      [`skills-${theme}.svg`, renderSkills(theme)],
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
