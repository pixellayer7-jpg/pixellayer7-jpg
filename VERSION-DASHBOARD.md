# PixelLayer version & CI dashboard

> One page for recruiters and interviewers: **four public repos**, pinned versions, CI badges, changelogs.  
> 招聘 / 面试一页看清：四个公开仓库的版本、CI 与更新说明。

**Source of truth:** [`versions.json`](./versions.json) · refresh: `node scripts/sync-version-dashboard.mjs` · live pins: `--github`  
**Last synced:** 2026-12-19

## Fleet status

| Product | Version | CI | Live / docs | Changelog | Latest |
| ------- | ------- | -- | ----------- | --------- | ------ |
| [Landing](https://github.com/pixellayer7-jpg/1) | **v2.2.0** | [![CI](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml) | [open](https://pixellayer7-jpg.github.io/1/) | [notes](https://pixellayer7-jpg.github.io/1/?section=changelog) | Deep-linkable `?case=<id>` study pages + Oct–Dec 2026 milestones narrative |
| [Calculator](https://github.com/pixellayer7-jpg/project-estimator) | **v2.10.0** | [![CI](https://github.com/pixellayer7-jpg/project-estimator/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/project-estimator/actions/workflows/ci.yml) | [open](https://pixellayer7-jpg.github.io/project-estimator/) | [notes](https://pixellayer7-jpg.github.io/project-estimator/?section=changelog) | CRM filters by project type and inclusive UTC from/to dates (demo + live API) |
| [Quote API](https://github.com/pixellayer7-jpg/estimator-api) | **v2.10.0** | [![CI](https://github.com/pixellayer7-jpg/estimator-api/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/estimator-api/actions/workflows/ci.yml) | [open](https://github.com/pixellayer7-jpg/estimator-api/blob/main/docs/openapi.json) | [notes](https://github.com/pixellayer7-jpg/estimator-api/blob/main/CHANGELOG.md) | List/export accept projectType and inclusive UTC from/to on createdAt |
| [Rongen Church](https://github.com/pixellayer7-jpg/rongen-church) | **v1.2.5** | [![CI](https://github.com/pixellayer7-jpg/rongen-church/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/rongen-church/actions/workflows/ci.yml) | [open](https://pixellayer7-jpg.github.io/rongen-church/) | [notes](https://github.com/pixellayer7-jpg/rongen-church) | Bilingual WP theme + Pages preview (zh/en), print, og:image |

## 舰队状态

| 产品 | 版本 | CI | 线上 / 文档 | 更新说明 | 最近要点 |
| ---- | ---- | -- | ----------- | -------- | -------- |
| [营销主站](https://github.com/pixellayer7-jpg/1) | **v2.2.0** | [![CI](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/1/actions/workflows/ci.yml) | [打开](https://pixellayer7-jpg.github.io/1/) | [说明](https://pixellayer7-jpg.github.io/1/?section=changelog) | 可深链 `?case=<id>` 案例详情页 + 2026 年 10–12 月里程碑叙事 |
| [报价计算器](https://github.com/pixellayer7-jpg/project-estimator) | **v2.10.0** | [![CI](https://github.com/pixellayer7-jpg/project-estimator/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/project-estimator/actions/workflows/ci.yml) | [打开](https://pixellayer7-jpg.github.io/project-estimator/) | [说明](https://pixellayer7-jpg.github.io/project-estimator/?section=changelog) | CRM 按项目类型与含首尾的 UTC 起止日期筛选（演示 + 线上 API） |
| [报价 API](https://github.com/pixellayer7-jpg/estimator-api) | **v2.10.0** | [![CI](https://github.com/pixellayer7-jpg/estimator-api/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/estimator-api/actions/workflows/ci.yml) | [打开](https://github.com/pixellayer7-jpg/estimator-api/blob/main/docs/openapi.json) | [说明](https://github.com/pixellayer7-jpg/estimator-api/blob/main/CHANGELOG.md) | 列表/导出支持 projectType 与 createdAt 的含首尾 UTC from/to |
| [荣恩堂](https://github.com/pixellayer7-jpg/rongen-church) | **v1.2.5** | [![CI](https://github.com/pixellayer7-jpg/rongen-church/actions/workflows/ci.yml/badge.svg)](https://github.com/pixellayer7-jpg/rongen-church/actions/workflows/ci.yml) | [打开](https://pixellayer7-jpg.github.io/rongen-church/) | [说明](https://github.com/pixellayer7-jpg/rongen-church) | 双语 WP 主题 + Pages 预览（中/英）、打印、og:image |

## Live GitHub snapshot

Pinned versions vs what GitHub reports for each default-branch `package.json`, plus the latest **CI** workflow run on `main`.

| Product | Pinned | GitHub `package.json` | Latest CI on `main` |
| ------- | ------ | --------------------- | ------------------- |
| [Landing](https://github.com/pixellayer7-jpg/1) | **v2.2.0** | v2.1.27 (differs) | [**pass**](https://github.com/pixellayer7-jpg/1/actions/runs/40256756159) 2026-10-26 `70ac3db` |
| [Calculator](https://github.com/pixellayer7-jpg/project-estimator) | **v2.10.0** | v2.8.0 (differs) | [**fail**](https://github.com/pixellayer7-jpg/project-estimator/actions/runs/48934360541) 2026-12-12 `52c733e` |
| [Quote API](https://github.com/pixellayer7-jpg/estimator-api) | **v2.10.0** | v2.9.0 (differs) | [**pass**](https://github.com/pixellayer7-jpg/estimator-api/actions/runs/49434977642) 2026-12-15 `9b1f32a` |
| [Rongen Church](https://github.com/pixellayer7-jpg/rongen-church) | **v1.2.5** | v1.2.5 ✓ | [**pass**](https://github.com/pixellayer7-jpg/rongen-church/actions/runs/38256095922) 2026-10-12 `a6a9980` |

_Snapshot fetched:_ 2026-12-15 11:50:43 UTC (public GitHub API; optional `GITHUB_TOKEN`). Refresh: `node scripts/sync-version-dashboard.mjs --github`.

## 实时 GitHub 快照

钉选版本 vs 各仓库默认分支 `package.json`，以及 `main` 上最近一次 **CI**。

| 产品 | 钉选版本 | GitHub `package.json` | `main` 最近 CI |
| ---- | -------- | --------------------- | -------------- |
| [营销主站](https://github.com/pixellayer7-jpg/1) | **v2.2.0** | v2.1.27（不一致） | [**pass**](https://github.com/pixellayer7-jpg/1/actions/runs/40256756159) 2026-10-26 `70ac3db` |
| [报价计算器](https://github.com/pixellayer7-jpg/project-estimator) | **v2.10.0** | v2.8.0（不一致） | [**fail**](https://github.com/pixellayer7-jpg/project-estimator/actions/runs/48934360541) 2026-12-12 `52c733e` |
| [报价 API](https://github.com/pixellayer7-jpg/estimator-api) | **v2.10.0** | v2.9.0（不一致） | [**pass**](https://github.com/pixellayer7-jpg/estimator-api/actions/runs/49434977642) 2026-12-15 `9b1f32a` |
| [荣恩堂](https://github.com/pixellayer7-jpg/rongen-church) | **v1.2.5** | v1.2.5 ✓ | [**pass**](https://github.com/pixellayer7-jpg/rongen-church/actions/runs/38256095922) 2026-10-12 `a6a9980` |

_快照时间：_ 2026-12-15 11:50:43 UTC（公开 GitHub API；可选 `GITHUB_TOKEN`）。刷新：`node scripts/sync-version-dashboard.mjs --github`。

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
