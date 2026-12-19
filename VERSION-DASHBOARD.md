# PixelLayer version & CI dashboard

> One page for recruiters and interviewers: **four public repos**, pinned versions, CI badges, changelogs.  
> 招聘 / 面试一页看清：四个公开仓库的版本、CI 与更新说明。

**Source of truth:** [`versions.json`](./versions.json) · refresh: `node scripts/sync-version-dashboard.mjs` · live pins: `--github`  
**Last synced:** 2026-12-19

## Fleet status

| Product | Version | CI | Live / docs | Changelog | Latest |
| ------- | ------- | -- | ----------- | --------- | ------ |
| [Landing](https://github.com/pixellayer7-jpg/1) | **v2.3.0** | [![CI](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml) | [open](https://pixellayer7-jpg.github.io/1/) | [notes](https://pixellayer7-jpg.github.io/1/?section=changelog) | Pages builds can POST leads once VITE_LEAD_API_URL is set; zero-config path until then |
| [Calculator](https://github.com/pixellayer7-jpg/project-estimator) | **v2.11.0** | [![CI](https://github.com/pixellayer7-jpg/project-estimator/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/project-estimator/actions/workflows/ci.yml) | [open](https://pixellayer7-jpg.github.io/project-estimator/) | [notes](https://pixellayer7-jpg.github.io/project-estimator/?section=changelog) | CRM stays demo-first when the API URL is wired without a saved token |
| [Quote API](https://github.com/pixellayer7-jpg/estimator-api) | **v2.11.0** | [![CI](https://github.com/pixellayer7-jpg/estimator-api/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/estimator-api/actions/workflows/ci.yml) | [open](https://github.com/pixellayer7-jpg/estimator-api/blob/main/docs/openapi.json) | [notes](https://github.com/pixellayer7-jpg/estimator-api/blob/main/CHANGELOG.md) | Production requires tokens; CORS defaults to the GitHub Pages origin |
| [Rongen Church](https://github.com/pixellayer7-jpg/rongen-church) | **v1.2.5** | [![CI](https://github.com/pixellayer7-jpg/rongen-church/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/rongen-church/actions/workflows/ci.yml) | [open](https://pixellayer7-jpg.github.io/rongen-church/) | [notes](https://github.com/pixellayer7-jpg/rongen-church) | Bilingual WP theme + Pages preview (zh/en), print, og:image |

## 舰队状态

| 产品 | 版本 | CI | 线上 / 文档 | 更新说明 | 最近要点 |
| ---- | ---- | -- | ----------- | -------- | -------- |
| [营销主站](https://github.com/pixellayer7-jpg/1) | **v2.3.0** | [![CI](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml) | [打开](https://pixellayer7-jpg.github.io/1/) | [说明](https://pixellayer7-jpg.github.io/1/?section=changelog) | 设置 VITE_LEAD_API_URL 后 Pages 可提交线索；此前保持零配置路径 |
| [报价计算器](https://github.com/pixellayer7-jpg/project-estimator) | **v2.11.0** | [![CI](https://github.com/pixellayer7-jpg/project-estimator/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/project-estimator/actions/workflows/ci.yml) | [打开](https://pixellayer7-jpg.github.io/project-estimator/) | [说明](https://pixellayer7-jpg.github.io/project-estimator/?section=changelog) | 已接入 API 地址但未保存令牌时，CRM 仍先走演示数据 |
| [报价 API](https://github.com/pixellayer7-jpg/estimator-api) | **v2.11.0** | [![CI](https://github.com/pixellayer7-jpg/estimator-api/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/estimator-api/actions/workflows/ci.yml) | [打开](https://github.com/pixellayer7-jpg/estimator-api/blob/main/docs/openapi.json) | [说明](https://github.com/pixellayer7-jpg/estimator-api/blob/main/CHANGELOG.md) | 生产环境必须配置令牌；CORS 默认限制为 GitHub Pages 源 |
| [荣恩堂](https://github.com/pixellayer7-jpg/rongen-church) | **v1.2.5** | [![CI](https://github.com/pixellayer7-jpg/rongen-church/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/rongen-church/actions/workflows/ci.yml) | [打开](https://pixellayer7-jpg.github.io/rongen-church/) | [说明](https://github.com/pixellayer7-jpg/rongen-church) | 双语 WP 主题 + Pages 预览（中/英）、打印、og:image |

## Live GitHub snapshot

Pinned versions vs what GitHub reports for each default-branch `package.json`, plus the latest **CI** workflow run on `main`.

| Product | Pinned | GitHub `package.json` | Latest CI on `main` |
| ------- | ------ | --------------------- | ------------------- |
| [Landing](https://github.com/pixellayer7-jpg/1) | **v2.3.0** | v2.3.0 ✓ | [**pass**](https://github.com/pixellayer7-jpg/1/actions/runs/50534503114) 2026-12-19 `0833034` |
| [Calculator](https://github.com/pixellayer7-jpg/project-estimator) | **v2.11.0** | v2.11.0 ✓ | [**pass**](https://github.com/pixellayer7-jpg/project-estimator/actions/runs/50534503818) 2026-12-19 `e31cd50` |
| [Quote API](https://github.com/pixellayer7-jpg/estimator-api) | **v2.11.0** | v2.11.0 ✓ | [**pass**](https://github.com/pixellayer7-jpg/estimator-api/actions/runs/50534497319) 2026-12-19 `c0b3d47` |
| [Rongen Church](https://github.com/pixellayer7-jpg/rongen-church) | **v1.2.5** | v1.2.5 ✓ | [**pass**](https://github.com/pixellayer7-jpg/rongen-church/actions/runs/38256095922) 2026-10-12 `a6a9980` |

_Snapshot fetched:_ 2026-12-19 20:15:33 UTC (public GitHub API; optional `GITHUB_TOKEN`). Refresh: `node scripts/sync-version-dashboard.mjs --github`.

## 实时 GitHub 快照

钉选版本 vs 各仓库默认分支 `package.json`，以及 `main` 上最近一次 **CI**。

| 产品 | 钉选版本 | GitHub `package.json` | `main` 最近 CI |
| ---- | -------- | --------------------- | -------------- |
| [营销主站](https://github.com/pixellayer7-jpg/1) | **v2.3.0** | v2.3.0 ✓ | [**pass**](https://github.com/pixellayer7-jpg/1/actions/runs/50534503114) 2026-12-19 `0833034` |
| [报价计算器](https://github.com/pixellayer7-jpg/project-estimator) | **v2.11.0** | v2.11.0 ✓ | [**pass**](https://github.com/pixellayer7-jpg/project-estimator/actions/runs/50534503818) 2026-12-19 `e31cd50` |
| [报价 API](https://github.com/pixellayer7-jpg/estimator-api) | **v2.11.0** | v2.11.0 ✓ | [**pass**](https://github.com/pixellayer7-jpg/estimator-api/actions/runs/50534497319) 2026-12-19 `c0b3d47` |
| [荣恩堂](https://github.com/pixellayer7-jpg/rongen-church) | **v1.2.5** | v1.2.5 ✓ | [**pass**](https://github.com/pixellayer7-jpg/rongen-church/actions/runs/38256095922) 2026-10-12 `a6a9980` |

_快照时间：_ 2026-12-19 20:15:33 UTC（公开 GitHub API；可选 `GITHUB_TOKEN`）。刷新：`node scripts/sync-version-dashboard.mjs --github`。

## How this stays current

1. After shipping a repo, bump its `package.json` version and update the matching `highlightEn` / `highlightZh` in `versions.json` (or run the sync script from a sibling checkout — it pulls versions from local `package.json` files).
2. Run `node scripts/sync-version-dashboard.mjs` from this repo root.
3. Optional: `node scripts/sync-version-dashboard.mjs --github` to refresh the **Live GitHub snapshot** (CI on `main` + remote `package.json` version). Scheduled via [`.github/workflows/sync-live.yml`](./.github/workflows/sync-live.yml) when enabled.
4. Commit `versions.json`, `VERSION-DASHBOARD.md`, and any hub docs the script rewrites.

## Related

- [Hub Index](./HUB-INDEX.md) — demos + source map
- [Interview one-pager](./INTERVIEW-DEMO.md)
- [Career / job copy](./CAREER-DESCRIPTIONS.md)
- [Profile setup](./GITHUB_PROFILE_SETUP.md)

---

<sub>PixelLayer L.L.C · profile hub · [github.com/pixellayer7-jpg](https://github.com/pixellayer7-jpg)</sub>
