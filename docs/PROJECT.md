# PROJECT — SUI

## 概要

| 項目 | 内容 |
|---|---|
| Project Name | SUI |
| Project Folder | `portfolio-002-esthetic-salon/` |
| Project Type | 架空エステサロン（肌質改善フェイシャルサロン）Landing Page（Portfolio Project） |
| LP対応 | PC / SP |
| LP Status | **FORMALLY COMPLETED / LOCKED** |
| Portfolio Status | NOT STARTED（LP本体完成後の次工程） |

## 重要な経緯

このプロジェクトは当初、企画名「LUMEN」として本Workspace内で壁打ち・コピー確定・01 FVのImplementation Prompt作成まで進めていた。その後、Claude Codeが直接関与しない工程（ユーザー主導のCodex実装）で大幅に発展し、ブランド名・Section構成・デザイン方向を含めて「SUI」として正式完成した。

LUMEN時代の企画・コピー・Design Systemは[99_Archive/Old_Files/portfolio-002-lumen-concept-superseded-20260827/](../../99_Archive/Old_Files/portfolio-002-lumen-concept-superseded-20260827/)に保存済み。以後、Portfolio 002の正式仕様は本ドキュメント群（SUI）のみを正とする。詳細な経緯は[DECISIONS.md](DECISIONS.md) Decision 10参照。

## Purpose

案件獲得用ポートフォリオとして、以下の実案件レベルのLP制作能力を示す。

- LP設計
- Brand Design（Quiet Luxury × Beauty Editorial、Portfolio 001とは対照的なUIトーン）
- コピーライティング
- Editorial Photography Layout（意図的な非対称配置）
- PC / SP個別設計によるResponsive Design
- Implementation／アクセシビリティ対応（ARIA・focus・SPメニュー）
- 品質検査フロー（検査と修正を分離したA/B/C判定）

## Brand Concept

Quiet Luxury × Beauty Editorial × Minimal × Conversion。

「要素を増やして豪華にする」のではなく、写真・タイポグラフィ・余白・位置・サイズ・わずかな非対称性で完成度を上げる方向性。高級感＝巨大な余白ではなく、適切な情報密度を保ちながら余白に強弱をつけることを基本思想とする。

配色はCharcoal（`#292929`）× Pure White（`#fafaf8`）× Pearl Gray／Soft Greigeという抑えたニュートラルパレットで、Portfolio 001「ARC PERSONAL STUDIO」（Black × Bronze／Cinematic）とは異なる、静かな高級感を表現する。

詳細な配色・書体・写真方針は[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)を参照。

## Section構成（正式・実装済み10Section）

`index.html`実ファイルから確認した正式構成。

| # | Section | id | 役割 |
|---|---|---|---|
| 01 | FV（hero） | `#top` | ファーストビュー |
| 02 | SKIN CONCERNS | `#skin-concerns` | 肌悩み訴求 |
| 03 | SUI METHOD | `#concept` | 施術哲学・3Step（ANALYZE / TREAT / SUPPORT） |
| 04 | TREATMENT | `#treatment` | 施術内容・3項目（DEEP CLEANSE / CUSTOM TREATMENT / FACIAL & NECK CARE） |
| 05 | RESULTS | `#results` | Before/After実績・CASE紹介 |
| 06 | PRICE | `#price` | 料金プラン（3メニュー＋初回限定価格） |
| 07 | SALON | `#salon` | サロン紹介・空間写真2枚（Editorialオーバーラップ配置） |
| 08 | FAQ | `#faq` | よくある質問（Accordion、6問） |
| 09 | ACCESS / INFORMATION | `#access` | アクセス・営業情報 |
| 10 | FINAL CTA | `#reservation` | 最終CTA（安心材料・価格・予約導線） |

過去の途中案（LUMEN時代のSection名称：ABOUT / CONCERN / THERAPIST / FLOW等）より、この完成版を優先する。

各Sectionの正式コピーは[COPY.md](COPY.md)、デザイン仕様は[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)、正式採用の経緯は[DECISIONS.md](DECISIONS.md)を参照。

## Portfolio掲載計画

LP完成後、案件獲得用Portfolioへ展開する。構成・枚数は着手時に確定する。

| # | ファイル名（予定） | 内容 |
|---|---|---|
| 01 | | 未確定（Portfolio制作は次フェーズ） |

保存先：`portfolio/final/`

## 公開情報

| 項目 | 内容 |
|---|---|
| GitHub Repository | 未公開 |
| Vercel Production URL | 未公開 |
| Deploy Status | 未公開 |
| Last Verified | — |

## 最終検査結果（Codex実施）

| 項目 | 内容 |
|---|---|
| 判定 | **A｜正式完成版として固定して問題なし** |
| Critical | 0 |
| Major | 0 |
| Minor | 0 |
| 確認済みPC幅 | 1440px / 1280px / 1024px |
| 確認済みSP幅 | 430px / 390px / 375px / 360px |
| 320px | 未確認（未解決バグとして扱わない） |
| 最終検査時のファイル変更 | なし |

詳細は[DECISIONS.md](DECISIONS.md) Decision 15、検査項目一覧は[WORKFLOW.md](WORKFLOW.md)参照。

## Current Project Status

- LUMEN構想からSUIへの発展・引き継ぎ確認：COMPLETE（[DECISIONS.md](DECISIONS.md) Decision 10）
- 全10Section実装：COMPLETE
- PC / SP Responsive：COMPLETE
- アクセシビリティ対応（ARIA / focus / SPメニュー）：COMPLETE
- Codex最終検査：COMPLETE（A判定、Critical/Major/Minorすべて0）
- LP Design：**LOCKED**（明示的な修正指示がない限り変更禁止）
- Portfolio Asset整理（PC/SPスクリーンショット取得）：NOT STARTED
- Portfolio Design：NOT STARTED
- GitHub / Vercel公開：NOT STARTED
