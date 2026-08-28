# WORKFLOW — SUI

制作フローのGlobal Rule（AI役割分担・承認ルール・画像運用・Codex Implementation Prompt・スクリーンショット運用・公開管理・ドキュメント管理・最終検査フロー）は[../../CLAUDE.md](../../CLAUDE.md)で一元管理する。本ファイルには重複記載せず、このPortfolioで実際に採用したFlowのみを記録する。

## 経緯

企画名「LUMEN」として、01 FVのコピー確定・Implementation Prompt作成まではこのWorkspace内（Claude Code＋Codex）で進行した。その後、ユーザー主導でCodex実装が発展し、ブランド「SUI」として全10Sectionが完成した。詳細は[DECISIONS.md](DECISIONS.md) Decision 10参照。

## AI Role Division（このPortfolioでの実績）

- **Claude Code**：企画壁打ち（LUMEN構想時）・Codex Implementation Prompt作成（01 FV分）・完成後の正式記録／Documentation管理／Global Workflowへの学習反映（本工程）
- **Codex**：HTML/CSS/JavaScript実装（全10Section）・画像生成（Built-in ImageGen）・Responsive対応・最終整合性検査
- **ChatGPT**：使用なし（このWorkspaceの標準体制はClaude Code＋Codexの2者。[../../CLAUDE.md](../../CLAUDE.md) Decision 11／CLAUDE.md ⑫参照）

## 完成までのFlow（実績）

Planning / Section Decision（Claude Code、LUMEN構想時） → コピー確定 → 01 FV画像生成・採用 → 01 FV Implementation Prompt作成 →（以降、ユーザー主導でCodex実装が発展しSUIとして全Section完成）→ Codexによる最終整合性検査（変更禁止・検査のみ） → A判定取得 → 正式完成・LOCK → Claude Codeで完成状態・学習を記録（本工程）

## 最終検査（実施済み）

検査と修正を分離し、検査時にファイル変更を行わない方針で実施。

**確認済みViewport**

- PC：1440px / 1280px / 1024px
- SP：430px / 390px / 375px / 360px
- 320px：未確認（未解決バグとして扱わない）

**確認済み項目**：横スクロールなし／画像404なし／JavaScriptエラーなし／FAQ正常／SPメニュー正常／予約導線正常／重複IDなし／存在しないアンカーなし／画像altあり／ARIA対応／レスポンシブ正常

**判定**：A｜正式完成版として固定して問題なし（Critical 0／Major 0／Minor 0）

## Screenshot Workflow

CLAUDE.md ⑯の命名規則に沿って記録する（未実施・次フェーズ）。

- PC（1440×900）：未取得
- SP（390×844）：未取得
- 保存先：`portfolio/materials/`

## 公開Workflow

CLAUDE.md ⑲に沿って記録する（未実施）。

- GitHub Repository作成日：未定
- Vercel初回Deploy日：未定
- 確認済み項目：未定

## 今後のFlow（LP変更が必要になった場合）

SUI LPはLOCKED DESIGN。変更が必要になった場合のみ以下を踏む（CLAUDE.md ⑥・⑧・本Workflow「最終検査」と同じ原則）。

明示的な修正指示 → Claude Code確認 → 影響範囲の確認 → Codex実装（変更対象・変更禁止対象を明記したPromptで） → 同一基準での再検査 → A判定 → 正式完成へ復帰

## 今後のFlow（Portfolio制作フェーズ）

Portfolio Design（枚数・構成未確定）は次フェーズとして未着手。着手時はPC/SPスクリーンショットを新規取得する。
