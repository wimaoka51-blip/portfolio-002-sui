# SUI

架空エステサロン（肌質改善フェイシャルサロン）「SUI」のLanding Page制作プロジェクト。

案件獲得用ポートフォリオとして、LP設計・Brand Design（Quiet Luxury × Beauty Editorial）・コピーライティング・Editorial Photography Layout・PC/SP個別設計のResponsive Design・アクセシビリティ対応・品質検査フローを示すことを目的とする。

企画名「LUMEN」として本Workspace内で壁打ち・コピー確定まで進めた後、ユーザー主導のCodex実装で「SUI」として発展・完成した。経緯は[DECISIONS.md](DECISIONS.md) Decision 10を参照。

## Current Status

| 項目 | Status |
|---|---|
| LP Design | **COMPLETE / LOCKED** |
| PC Responsive | COMPLETE |
| SP Responsive | COMPLETE |
| Codex最終検査 | COMPLETE（A判定、Critical/Major/Minorすべて0） |
| Portfolio Asset整理 | NOT STARTED |
| GitHub / Vercel公開 | NOT STARTED |

LP本体は正式完成・**LOCKED DESIGN**として扱う。今後の変更は明示的な修正指示がない限り行わない。変更が必要な場合はユーザー確認 → Claude Code判断 → Codex Implementation → 同一基準での再検査の工程を踏む。詳細は[WORKFLOW.md](WORKFLOW.md)を参照。

## Folder Structure

```
portfolio-002-esthetic-salon/
├── index.html / styles.css / script.js   … LP本体（完成・LOCKED）
├── assets/images/                         … LP正式採用画像（Codex Built-in ImageGenで生成）
├── codex_prompts/                         … Codex用Image Generation Prompt / Implementation Prompt（LUMEN構想時の01 FV分）
├── portfolio/
│   ├── materials/
│   │   ├── pc/ sp/ full/                  … セクション別スクリーンショット（未取得）
│   │   └── references/                    … 参考資料
│   └── final/                             … Portfolio完成物（未着手）
└── docs/                                  … 本ドキュメント
```

## Documentation一覧

| ファイル | 役割 |
|---|---|
| [README.md](README.md) | プロジェクト入口（本ファイル） |
| [PROJECT.md](PROJECT.md) | プロジェクト概要・Section構成・進捗・最終検査結果・公開情報 |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Color / Typography / Photography Layout等のDesign System |
| [COPY.md](COPY.md) | 正式コピー（`index.html`実ファイルから抽出） |
| [WORKFLOW.md](WORKFLOW.md) | このPortfolioで採用した制作フロー・最終検査結果 |
| [DECISIONS.md](DECISIONS.md) | 正式Decision Log（LUMEN構想からSUIへの経緯を含む） |

Workspace全体のGlobal Rule（AI役割分担・承認ルール・画像運用・Codex Implementation Prompt・最終検査フロー・公開管理等）は[../../CLAUDE.md](../../CLAUDE.md)を参照。

LUMEN構想時のdocs一式は[99_Archive/Old_Files/portfolio-002-lumen-concept-superseded-20260827/](../../99_Archive/Old_Files/portfolio-002-lumen-concept-superseded-20260827/)に保存済み。

比較対象として、方向性が対照的な[Portfolio 001「ARC PERSONAL STUDIO」](../../portfolio-001-personal-gym/docs/README.md)も参照可能。
