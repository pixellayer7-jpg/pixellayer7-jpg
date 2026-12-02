#!/usr/bin/env node
/**
 * Rebuild VERSION-DASHBOARD.md (and pin lines in hub docs) from versions.json.
 * When sibling package.json files exist locally, pull versions from them.
 *
 * Usage (from pixellayer7-jpg/):
 *   node scripts/sync-version-dashboard.mjs
 *   node scripts/sync-version-dashboard.mjs --github
 *     Optional: fetch latest main-branch CI + remote package.json version
 *     via the public GitHub API (set GITHUB_TOKEN for higher rate limits).
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const versionsPath = join(root, 'versions.json')
const wantGithub = process.argv.includes('--github')

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

function badge(repo, workflow) {
  const [owner, name] = repo.split('/')
  const src = `https://github.com/${owner}/${name}/actions/workflows/${workflow}/badge.svg`
  const href = `https://github.com/${owner}/${name}/actions/workflows/${workflow}`
  return `[![CI](${src})](${href})`
}

function versionLine(repos) {
  return (
    '**Versions (update when shipping):** ' +
    repos
      .map((r) => {
        const label =
          r.id === 'landing'
            ? 'Landing'
            : r.id === 'calculator'
              ? 'Calculator'
              : r.id === 'api'
                ? 'API'
                : 'Rongen'
        return `${label} **v${r.version}**`
      })
      .join(' · ')
  )
}

function interviewVersionLine(repos) {
  return (
    '**Versions:** ' +
    repos
      .map((r) => {
        const label =
          r.id === 'landing'
            ? 'Landing'
            : r.id === 'calculator'
              ? 'Calculator'
              : r.id === 'api'
                ? 'API'
                : 'Rongen'
        return `${label} **v${r.version}**`
      })
      .join(' · ')
  )
}

function fleetTable(repos) {
  const header =
    '| Product | Version | CI | Live / docs | Changelog | Latest |\n' +
    '| ------- | ------- | -- | ----------- | --------- | ------ |\n'
  const rows = repos
    .map((r) => {
      const repoLink = `[${r.name}](https://github.com/${r.github})`
      const live = `[open](${r.live})`
      const log = `[notes](${r.changelog})`
      return `| ${repoLink} | **v${r.version}** | ${badge(r.github, r.ciWorkflow)} | ${live} | ${log} | ${r.highlightEn} |`
    })
    .join('\n')
  return header + rows
}

function fleetTableZh(repos) {
  const header =
    '| 产品 | 版本 | CI | 线上 / 文档 | 更新说明 | 最近要点 |\n' +
    '| ---- | ---- | -- | ----------- | -------- | -------- |\n'
  const rows = repos
    .map((r) => {
      const repoLink = `[${r.nameZh}](https://github.com/${r.github})`
      const live = `[打开](${r.live})`
      const log = `[说明](${r.changelog})`
      return `| ${repoLink} | **v${r.version}** | ${badge(r.github, r.ciWorkflow)} | ${live} | ${log} | ${r.highlightZh} |`
    })
    .join('\n')
  return header + rows
}

function formatUtcDay(iso) {
  if (!iso) return '—'
  return String(iso).slice(0, 10)
}

function ciLabel(live) {
  if (!live?.ciConclusion) return '—'
  const word =
    live.ciConclusion === 'success'
      ? 'pass'
      : live.ciConclusion === 'failure'
        ? 'fail'
        : live.ciConclusion
  const when = formatUtcDay(live.ciAt)
  const sha = live.ciSha ? ` \`${live.ciSha}\`` : ''
  if (live.ciUrl) {
    return `[**${word}**](${live.ciUrl}) ${when}${sha}`
  }
  return `**${word}** ${when}${sha}`
}

function liveTable(repos, fetchedAt) {
  const header =
    '| Product | Pinned | GitHub `package.json` | Latest CI on `main` |\n' +
    '| ------- | ------ | --------------------- | ------------------- |\n'
  const rows = repos
    .map((r) => {
      const live = r.liveGithub || {}
      const remote = live.remoteVersion
        ? `v${live.remoteVersion}`
        : '—'
      const match =
        live.remoteVersion && live.remoteVersion === r.version
          ? ' ✓'
          : live.remoteVersion
            ? ' (differs)'
            : ''
      return `| [${r.name}](https://github.com/${r.github}) | **v${r.version}** | ${remote}${match} | ${ciLabel(live)} |`
    })
    .join('\n')
  const note = fetchedAt
    ? `\n_Snapshot fetched:_ ${fetchedAt} UTC (public GitHub API; optional \`GITHUB_TOKEN\`). Refresh: \`node scripts/sync-version-dashboard.mjs --github\`.\n`
    : '\n_No live snapshot yet._ Run `node scripts/sync-version-dashboard.mjs --github` to pull CI + remote versions.\n'
  return `## Live GitHub snapshot

Pinned versions vs what GitHub reports for each default-branch \`package.json\`, plus the latest **CI** workflow run on \`main\`.

${header}${rows}
${note}`
}

function liveTableZh(repos, fetchedAt) {
  const header =
    '| 产品 | 钉选版本 | GitHub `package.json` | `main` 最近 CI |\n' +
    '| ---- | -------- | --------------------- | -------------- |\n'
  const rows = repos
    .map((r) => {
      const live = r.liveGithub || {}
      const remote = live.remoteVersion
        ? `v${live.remoteVersion}`
        : '—'
      const match =
        live.remoteVersion && live.remoteVersion === r.version
          ? ' ✓'
          : live.remoteVersion
            ? '（不一致）'
            : ''
      return `| [${r.nameZh}](https://github.com/${r.github}) | **v${r.version}** | ${remote}${match} | ${ciLabel(live)} |`
    })
    .join('\n')
  const note = fetchedAt
    ? `\n_快照时间：_ ${fetchedAt} UTC（公开 GitHub API；可选 \`GITHUB_TOKEN\`）。刷新：\`node scripts/sync-version-dashboard.mjs --github\`。\n`
    : '\n_尚无实时快照。_ 运行 `node scripts/sync-version-dashboard.mjs --github` 拉取 CI 与远端版本。\n'
  return `## 实时 GitHub 快照

钉选版本 vs 各仓库默认分支 \`package.json\`，以及 \`main\` 上最近一次 **CI**。

${header}${rows}
${note}`
}

function buildDashboard(data) {
  const { updated, repos, liveFetchedAt } = data
  const hasLive = repos.some((r) => r.liveGithub)
  return `# PixelLayer version & CI dashboard

> One page for recruiters and interviewers: **four public repos**, pinned versions, CI badges, changelogs.  
> 招聘 / 面试一页看清：四个公开仓库的版本、CI 与更新说明。

**Source of truth:** [\`versions.json\`](./versions.json) · refresh: \`node scripts/sync-version-dashboard.mjs\` · live pins: \`--github\`  
**Last synced:** ${updated}

## Fleet status

${fleetTable(repos)}

## 舰队状态

${fleetTableZh(repos)}

${hasLive ? liveTable(repos, liveFetchedAt) : liveTable(repos, null)}
${hasLive ? liveTableZh(repos, liveFetchedAt) : liveTableZh(repos, null)}
## How this stays current

1. After shipping a repo, bump its \`package.json\` version and update the matching \`highlightEn\` / \`highlightZh\` in \`versions.json\` (or run the sync script from a sibling checkout — it pulls versions from local \`package.json\` files).
2. Run \`node scripts/sync-version-dashboard.mjs\` from this repo root.
3. Optional: \`node scripts/sync-version-dashboard.mjs --github\` to refresh the **Live GitHub snapshot** (CI on \`main\` + remote \`package.json\` version). Scheduled via [\`.github/workflows/sync-live.yml\`](./.github/workflows/sync-live.yml) when enabled.
4. Commit \`versions.json\`, \`VERSION-DASHBOARD.md\`, and any hub docs the script rewrites.

## Related

- [Hub Index](./HUB-INDEX.md) — demos + source map
- [Interview one-pager](./INTERVIEW-DEMO.md)
- [Career / job copy](./CAREER-DESCRIPTIONS.md)
- [Profile setup](./GITHUB_PROFILE_SETUP.md)

---

<sub>PixelLayer L.L.C · profile hub · [github.com/pixellayer7-jpg](https://github.com/pixellayer7-jpg)</sub>
`
}

function patchBetweenMarkers(text, start, end, replacement) {
  const re = new RegExp(`${start}[\\s\\S]*?${end}`, 'm')
  if (!re.test(text)) {
    throw new Error(`Markers not found: ${start} … ${end}`)
  }
  return text.replace(re, `${start}\n${replacement}\n${end}`)
}

function patchVersionLine(text, nextLine) {
  return text.replace(
    /\*\*Versions(?: \(update when shipping\))?:\*\*[^\n]*/,
    nextLine,
  )
}

function patchHubIndexVersions(text, repos) {
  const byId = Object.fromEntries(repos.map((r) => [r.id, r.version]))
  let out = text
  out = out.replace(
    /(\*\*Marketing landing\*\*[^\n]*\|\s*)v[\d.]+/,
    `$1v${byId.landing}`,
  )
  out = out.replace(
    /(\*\*Quote calculator\*\*[^\n]*\|\s*)v[\d.]+/,
    `$1v${byId.calculator}`,
  )
  out = out.replace(
    /(\*\*Shareable proposal\*\*[^\n]*\|\s*)v[\d.]+/,
    `$1v${byId.calculator}`,
  )
  out = out.replace(
    /(\*\*Client status portal\*\*[^\n]*\|\s*)v[\d.]+/,
    `$1v${byId.calculator}`,
  )
  out = out.replace(/(\*\*Quote API\*\*[^\n]*\|\s*)v[\d.]+/, `$1v${byId.api}`)
  out = out.replace(
    /(\*\*Parish WordPress\*\*[^\n]*\|\s*)v[\d.]+/,
    `$1v${byId.rongen}`,
  )
  out = out.replace(/(主站演示 )v[\d.]+/, `$1v${byId.landing}`)
  out = out.replace(/(计算器 )v[\d.]+/, `$1v${byId.calculator}`)
  return out
}

function githubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'pixellayer-version-dashboard',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
  if (token) headers.Authorization = `Bearer ${token}`
  return headers
}

async function githubJson(url) {
  const res = await fetch(url, { headers: githubHeaders() })
  const text = await res.text()
  let json = null
  try {
    json = text ? JSON.parse(text) : null
  } catch {
    json = null
  }
  if (!res.ok) {
    const msg =
      (json && typeof json.message === 'string' && json.message) ||
      `HTTP ${res.status}`
    const err = new Error(`${url} → ${msg}`)
    err.status = res.status
    throw err
  }
  return json
}

async function fetchLiveGithub(repo) {
  const workflow = repo.ciWorkflow || 'ci.yml'
  const [owner, name] = repo.github.split('/')
  const live = {
    remoteVersion: null,
    ciConclusion: null,
    ciStatus: null,
    ciAt: null,
    ciUrl: null,
    ciSha: null,
    ciEvent: null,
  }

  try {
    const runs = await githubJson(
      `https://api.github.com/repos/${owner}/${name}/actions/workflows/${encodeURIComponent(workflow)}/runs?branch=main&per_page=1`,
    )
    const run = runs.workflow_runs?.[0]
    if (run) {
      live.ciConclusion = run.conclusion || run.status || null
      live.ciStatus = run.status || null
      live.ciAt = run.created_at || null
      live.ciUrl = run.html_url || null
      live.ciSha = run.head_sha ? String(run.head_sha).slice(0, 7) : null
      live.ciEvent = run.event || null
    }
  } catch (e) {
    console.warn(`CI fetch failed for ${repo.github}: ${e.message}`)
  }

  try {
    const file = await githubJson(
      `https://api.github.com/repos/${owner}/${name}/contents/package.json?ref=main`,
    )
    if (file?.content) {
      const pkg = JSON.parse(
        Buffer.from(file.content, 'base64').toString('utf8'),
      )
      if (pkg.version) live.remoteVersion = String(pkg.version)
    }
  } catch (e) {
    console.warn(`package.json fetch failed for ${repo.github}: ${e.message}`)
  }

  return live
}

async function main() {
  const data = readJson(versionsPath)
  let pulled = 0

  for (const repo of data.repos) {
    if (!repo.packagePath) continue
    const pkgPath = join(root, repo.packagePath)
    if (!existsSync(pkgPath)) continue
    const pkg = readJson(pkgPath)
    if (pkg.version && pkg.version !== repo.version) {
      console.log(
        `version pull: ${repo.id} ${repo.version} → ${pkg.version} (${repo.packagePath})`,
      )
      repo.version = pkg.version
      pulled++
    } else if (pkg.version) {
      console.log(`version ok: ${repo.id} v${pkg.version}`)
    }
  }

  if (wantGithub) {
    console.log('fetching live GitHub CI + remote package.json …')
    const fetchedAt = new Date().toISOString()
    data.liveFetchedAt = fetchedAt.slice(0, 19).replace('T', ' ')
    for (const repo of data.repos) {
      repo.liveGithub = await fetchLiveGithub(repo)
      const g = repo.liveGithub
      console.log(
        `live: ${repo.id} remote=v${g.remoteVersion || '?'} ci=${g.ciConclusion || '?'} ${g.ciSha || ''}`.trim(),
      )
    }
  }

  data.updated = new Date().toISOString().slice(0, 10)
  writeFileSync(versionsPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8')

  const dashboard = buildDashboard(data)
  writeFileSync(join(root, 'VERSION-DASHBOARD.md'), dashboard, 'utf8')
  console.log('wrote VERSION-DASHBOARD.md')

  const careerPath = join(root, 'CAREER-DESCRIPTIONS.md')
  const career = readFileSync(careerPath, 'utf8')
  writeFileSync(
    careerPath,
    patchVersionLine(career, versionLine(data.repos)),
    'utf8',
  )
  console.log('patched CAREER-DESCRIPTIONS.md version line')

  const interviewPath = join(root, 'INTERVIEW-DEMO.md')
  const interview = readFileSync(interviewPath, 'utf8')
  writeFileSync(
    interviewPath,
    patchVersionLine(interview, interviewVersionLine(data.repos)),
    'utf8',
  )
  console.log('patched INTERVIEW-DEMO.md version line')

  const hubPath = join(root, 'HUB-INDEX.md')
  let hub = readFileSync(hubPath, 'utf8')
  hub = patchHubIndexVersions(hub, data.repos)
  const fleetBlock = `## Version & CI fleet

One-page dashboard: **[VERSION-DASHBOARD.md](./VERSION-DASHBOARD.md)** (\`versions.json\` + \`npm\`-free sync script; optional \`--github\` live pins).

${fleetTable(data.repos)}
`
  if (hub.includes('<!-- FLEET:START -->')) {
    hub = patchBetweenMarkers(
      hub,
      '<!-- FLEET:START -->',
      '<!-- FLEET:END -->',
      fleetBlock.trim(),
    )
  } else {
    hub = hub.replace(
      '## Live demos',
      `<!-- FLEET:START -->\n${fleetBlock.trim()}\n<!-- FLEET:END -->\n\n## Live demos`,
    )
  }
  writeFileSync(hubPath, hub, 'utf8')
  console.log('patched HUB-INDEX.md fleet + versions')

  console.log(
    pulled
      ? `done (${pulled} version(s) pulled from local packages)${wantGithub ? ' + github live' : ''}`
      : `done (versions.json unchanged vs local packages)${wantGithub ? ' + github live' : ''}`,
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
