# DECISIONS — SUI（旧LUMEN構想を含む）

正式採用されたDecisionのみを記録する。不採用案・試作・一時的な検討は含めない。

**重要**：Decision 01〜09は、企画名「LUMEN」時代に本Workspace内で決定した内容であり、Decision 10により「SUI」へ差し替えられた。過去の正式決定として削除せず保持するが、**現在の正式仕様として有効なのはDecision 10以降**である。LUMEN時代の詳細は[99_Archive/Old_Files/portfolio-002-lumen-concept-superseded-20260827/](../../99_Archive/Old_Files/portfolio-002-lumen-concept-superseded-20260827/)を参照。

---

### Decision 01：ジャンルを「エステサロン（非医療）」に確定

**Decision**：Portfolio 002のジャンルを美容クリニック（医療）ではなく、エステサロン（非医療）とする。
**Reason**：Portfolio 001（パーソナルジム）とは異なる領域で案件獲得の幅を広げつつ、医療広告特有の表現規制を避け、コピー・デザインの自由度を確保するため。
**Status**：COMPLETE

---

### Decision 02：名称を「PLUME」から「LUMEN」へ変更

**Decision**：プロジェクト名称を「LUMEN（ルーメン）」とする。
**Reason**：当初候補「PLUME」は検索の結果、埼玉・草加、東京・浅草、滋賀・草津など複数の実在エステサロンと同名であることが判明。ポートフォリオを公開（GitHub/Vercel）する前提のため、実在店舗との混同リスクを避け、同名の実在店舗が確認されなかった「LUMEN」に変更した。
**Status**：COMPLETE（※簡易検索による確認であり、正式な商標調査ではない）

---

### Decision 03：Section構成は10Section、「DOCTOR」ではなく「THERAPIST」

**Decision**：FV / ABOUT / CONCERN / TREATMENT / THERAPIST / RESULTS / FLOW / PRICE / FAQ / CONTACTの10Section構成とする。
**Reason**：Portfolio 001の骨格（10Section）を踏襲しつつ、エステサロン（非医療）である点を反映し、05は「DOCTOR」ではなく「THERAPIST（施術者・オーナー紹介）」とする。
**Status**：COMPLETE

---

### Decision 04：Design Keywordsと配色を「White × Blush Pink」で確定

**Decision**：Design Keywordsを「Clean / Trust / Bright / Approachable / Feminine Minimal」とし、配色は白ベース（`#FDFBF9`）×ブラッシュピンクアクセント（`#D9A5A0`）とする。
**Reason**：Portfolio 001の「Black × Warm Ivory × Bronze／Premium・Editorial・Cinematic」と明暗・世界観を反転させ、対照的なUIトーンを示すというユーザー方針に沿った。
**Status**：COMPLETE（詳細は[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)）

---

### Decision 05：「AIが作った感」の排除方針を確定

**Decision**：コピー面・デザイン面それぞれに排除すべきAIテンプレート型パターンのリストを定め、実装前チェックとして運用する。
**Reason**：ユーザーから「AIが作ったなという感は無くしたい」という明確な指示があったため。過去のフィードバック（コピーライティングの質基準）と合わせ、案件固有の基準として明文化した。
**Status**：COMPLETE（詳細は[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) AI感排除の方針）

---

### Decision 06：06 RESULTSは劇的Before/After写真ではなく体験談ベースの見せ方にする

**Decision**：06 RESULTSセクションは、劇的な変化を強調するBefore/After写真ではなく、肌の質感・リラックス感を伝える写真＋体験談コピーを中心とした構成にする。
**Reason**：エステ（非医療）における効果の劇的な写真訴求は、景品表示法・薬機法上の誇大広告リスクと隣り合わせであり、架空案件であっても実務レベルで誠実な表現をポートフォリオとして示したいというユーザー意向を反映した。
**Status**：COMPLETE（Section名称・役割は「RESULTS」のまま維持し、内容の見せ方のみ変更。[PROJECT.md](PROJECT.md) Section構成参照）

---

### Decision 07：FV／CONTACTのCTAをLUMEN Global CTA Componentとして統一

**Decision**：01 FVと10 CONTACTで「空き状況を見てみる」（補助：まずは相談だけでも）という同一のCTA文言・構成を使用し、LUMEN全体の正式CTA Componentとする。
**Reason**：Portfolio 001でもCONTACTのCTAをGlobal CTAとして統一した実績があり（[ARC Decision 02](../../portfolio-001-personal-gym/docs/DECISIONS.md)）、同様の一貫性をLUMENでも持たせるため。「無理な勧誘をしない」というブランド約束をLP冒頭と末尾で同じ言葉で挟むことで、コピー全体の一貫性を強める狙いもある。
**Status**：COMPLETE（詳細は[COPY.md](COPY.md) 6. CTA文言）

---

### Decision 08：全10Sectionのコピーを正式確定

**Decision**：01 FV〜10 CONTACTまで、全Sectionのコピーをユーザー承認済みとして正式採用する。
**Reason**：Section単位で1つずつユーザー確認を取りながら進行し（[../../CLAUDE.md](../../CLAUDE.md) ⑮ 実装ワークフロー準拠）、全Section完了に至った。
**Status**：COMPLETE（詳細は[COPY.md](COPY.md)）

---

### Decision 09：01 FVメインビジュアルを正式採用

**Decision**：Codexが生成した`assets/images/lumen_01_fv_main.jpg`を01 FVの正式採用画像とする。
**Reason**：Image Generation Prompt（[codex_prompts/01_fv_image_generation_prompt.md](../codex_prompts/01_fv_image_generation_prompt.md)）で指定した人物条件・構図・Lighting・Color Tone・Text Safe Area・禁止事項をすべて満たしていることをClaude CodeでReview済み。
**Status**：COMPLETE（Do Not Regenerate Ruleに従い、以後理由のない再生成は行わない）

---

### Decision 10：企画名「LUMEN」を「SUI」へ差し替え、Decision 01〜09を旧構想として保持

**Decision**：Portfolio 002の正式名称・企画内容を「LUMEN」から「SUI」へ差し替える。Decision 01〜09（ジャンル確定・名称重複チェック・Section構成・Design System・コピー・FV画像採用）は、LUMEN構想時点の正式決定として記録を保持するが、以後の正式仕様としては扱わない。
**Reason**：LUMEN構想でのコピー確定・01 FV Implementation Prompt作成までをこのWorkspace内で進めていたが、その後ユーザー主導でCodexによる実装が大きく発展し、ブランド名・Section構成・デザイン方向（Quiet Luxury × Beauty Editorial）を含めて「SUI」として正式完成した。CLAUDE.md ⑨修正対応ルールに従い、大幅変更前の旧版として、LUMEN時代のdocs一式・codex_promptsを[99_Archive/Old_Files/portfolio-002-lumen-concept-superseded-20260827/](../../99_Archive/Old_Files/portfolio-002-lumen-concept-superseded-20260827/)へ保存したうえで、現行ドキュメントをSUI基準に更新した。
**Status**：COMPLETE

---

### Decision 11：SUIを正式ブランド・Section構成として確定

**Decision**：ブランド名「SUI」、Section構成「01 FV／02 SKIN CONCERNS／03 SUI METHOD／04 TREATMENT／05 RESULTS／06 PRICE／07 SALON／08 FAQ／09 ACCESS/INFORMATION／10 FINAL CTA」を正式仕様とする。FV内ではヘッダーロゴ（SUI）との重複を避けるため、本文中にブランド名を再掲せず、旧案にあった英字サブタイトル「SKIN TREATMENT SALON」はFV内から削除する。
**Reason**：`index.html`の実装内容を正として確認。ヘッダーとFVで同じブランド名が近接して重複すると視覚的な重複感が出るため、単純削除ではなく削除後の余白・メインコピー位置・写真とのバランスまで含めて再調整した（余白を全部詰めない）。
**Status**：COMPLETE（詳細は[PROJECT.md](PROJECT.md) Section構成、[COPY.md](COPY.md) 4. 01 FV）

---

### Decision 12：Design Systemを「Quiet Luxury」パレットで確定

**Decision**：配色をCharcoal（`#292929`）× Pure White（`#fafaf8`）× Pearl Gray（`#eeedea`）× Soft Greige（`#d9d5cf`）のニュートラル4色、書体をCormorant Garamond（英字）× Noto Serif JP（見出し）× Noto Sans JP（本文）とする。CTAはグラデーション・派手な色を使わず、Charcoalのソリッドカラー＋角丸なしのSharp Rectangleとする。
**Reason**：「要素を増やして豪華にする」のではなく、写真・タイポグラフィ・余白・位置・サイズ・わずかな非対称性で完成度を上げるというQuiet Luxury × Beauty Editorial × Minimalの方針に基づく。高級感＝巨大な余白ではなく、情報密度を保ちながら余白に強弱をつける思想を採用した。
**Status**：COMPLETE（詳細は[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)）

---

### Decision 13：写真の意図的な非対称配置（Editorial Layout）を正式採用

**Decision**：07 SALONのPCレイアウトでは、正式画像2枚をオーバーラップさせ右側写真を下方向へずらす構図を採用する。SPでは同寸2枚を完全中央揃えにせず左右へわずかにずらし、写真間余白を詰めすぎない配置とする。いずれもSection高さの圧縮を目的化しない。
**Reason**：「すべて同じサイズ・完全中央揃え・均等配置」だけを正解にせず、上下左右のわずかなずらしや重なりで洗練された構図を作るというEditorial表現の学習に基づく。ずらしすぎ・重ねすぎ・不規則すぎは禁止し、意図が感じられる範囲に留めた。
**Status**：COMPLETE（詳細は[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) Photography Layout Direction）

---

### Decision 14：10 FINAL CTAの情報設計（安心材料→価格→余白→CTA）を正式採用

**Decision**：10 FINAL CTAを「メインコピー→サブコピー→安心材料3点（PERSONAL CARE／PRIVATE／COUNSELING）→初回体験価格（¥9,800）→余白→CTA（初回体験を予約する）→所要時間/予約形式」という情報階層で構成する。
**Reason**：CTAを目立たせるために派手な色・巨大化・バッジ・SALE表現を使うのではなく、価格提示の直後に余白を置いて「確認」と「行動」を視覚的に分離する方法を採用した。CTAの強さは色だけでなく、余白・位置・文字サイズ・情報階層でも作れるという学習に基づく。
**Status**：COMPLETE（詳細は[COPY.md](COPY.md) 13. 10 FINAL CTA）

---

### Decision 15：Codex最終検査でA判定を取得し、LP本体をLOCK

**Decision**：Codexによる最終検査（PC 1440/1280/1024px、SP 430/390/375/360px、横スクロール・画像404・JSエラー・FAQ・SPメニュー・予約導線・ID重複・アンカー・画像alt・ARIA・レスポンシブ）の結果、Critical 0／Major 0／Minor 0の「A｜正式完成版として固定して問題なし」判定を取得した。320pxは未確認だが未解決バグとして扱わない。この判定をもってPortfolio 002「SUI」のLP本体（index.html／styles.css／script.js／assets/images）を正式完成・LOCKとする。
**Reason**：デザイン・実装が完成して見えても、重複ID・存在しないアンカー・予約リンク不整合・SPメニュー未実装等はスクリーンショットだけでは見落としやすいため、「デザイン完成」と「LP正式完成」を分けて判定する。今回の検査ではファイル変更を伴わず、検査と修正を分離した。
**Status**：COMPLETE / LOCKED（変更が必要な場合は明示的な修正指示→Claude Code確認→Codex実装→同一基準での再検査を経ること）

---
