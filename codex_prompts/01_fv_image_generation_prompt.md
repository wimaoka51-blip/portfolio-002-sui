# Image Generation Prompt — LUMEN / 01 FV

以下はLUMEN（架空エステサロンPortfolio LP）01 FVセクション用メインビジュアルの画像生成指示です。本Promptと既存のDESIGN_SYSTEM.mdが矛盾する場合、または記載のない判断が必要な場合は自己判断で進めず作業を停止し確認を求めてください。

## 作業対象フォルダ

- 作業対象は `Claude Workspace/portfolio-002-esthetic-salon/`（Claude Codeが管理する同一Workspace内のプロジェクトフォルダ）
- 生成画像の保存先はこのフォルダ配下の`assets/images/`
- このフォルダ内の`docs/`（PROJECT.md・DESIGN_SYSTEM.md・COPY.md等）は参照してよいが、**書き込みは行わない**（書き込みはClaude Codeのみが行う）
- 実装中に本Promptと`docs/`の内容が矛盾する、または記載のない仕様判断が必要になった場合は、`docs/`を直接書き換えず、作業を停止してユーザー経由でClaude Codeに確認すること

## 画像の使用Section

01 / FV（ファーストビュー・メインビジュアル）

## 画像の目的

LP全体の第一印象を決めるビジュアル。「Clean / Trust / Bright / Approachable」というブランドコンセプトを、コピー「頑張った日ほど、肌にやさしくしていい。」と矛盾しない温度感で伝える。

## 正式ファイル名

`lumen_01_fv_main.jpg`

## 保存先

`assets/images/lumen_01_fv_main.jpg`

## Aspect Ratio / Resolution

- 生成解像度：2400×1600px以上（3:2ベース。PC/SPで異なるCropを行うため、余白を広めに生成する）
- 書き出し形式：JPEG（品質85〜90目安）

## 人物条件

- 女性1名、20代後半〜30代後半
- 施術チェアに座っている、または横たわる直前の自然な状態
- 過度に作り込まれたモデル感を避け、実在する客が写り込んだような自然さを意識する

## 服装

- 施術用ガウン、またはナチュラルな私服の上に施術用ケープ（オフホワイト〜生成り色）
- 装飾的なアクセサリーは最小限

## ポーズ／動作

- カメラ目線・作り笑顔にしない
- 目を閉じている、または視線を外して力を抜いている自然な表情
- 肩や首の力が抜けている、リラックスした姿勢

## Camera Angle

- Environmental Portrait（人物のクローズアップに寄りすぎない）
- 人物と施術チェア・室内空間の一部が同一フレームに収まる構図
- カメラ位置はやや斜め、目線より少し高い位置からの自然なアングル

## Composition

- 人物は画面の中央〜右寄りに配置し、左下または下部にテキスト・CTAが乗る余白（Text Safe Area）を確保
- 背景の一部（窓・観葉植物・リネン等）が写り込む程度の情報量に留め、ごちゃつかせない

## Lighting

- 窓からの自然光を主光源としたやわらかいサイド〜逆光気味の光
- 強いコントラスト・濃い影を作らない（`--background: #FDFBF9`と調和する明るさ）
- 色温度はやや暖色寄り（電球色に寄りすぎない、自然光に近いニュートラル〜暖色）

## Background / Environment

- 白〜オフホワイトの内装（`--background: #FDFBF9`と調和）
- 木・リネンなど自然素材を少量使用し、無機質になりすぎないようにする
- 観葉植物などのグリーンを差し色として少量入れてよい

## Color Tone

- ベース：白／オフホワイト
- アクセント：ブラッシュピンク（`--accent: #D9A5A0`）をタオル・ガウン・小物のいずれかに反映
- 全体として彩度を抑えた、落ち着いた明るいトーン

## Brandとの整合性

- [DESIGN_SYSTEM.md](../docs/DESIGN_SYSTEM.md) Photography Direction（Natural Light / Bright Airy Interior / Soft Focus / Warm Skin Tone / No Deep Shadow）に準拠
- Portfolio 001「ARC PERSONAL STUDIO」のDark Gym / Warm Amber / Deep Shadowとは明確に対照的なトーンにすること

## PC/SPでのCrop想定

- PC：横長構図のまま使用。人物は画面中央〜右寄り、左側に見出し・CTA用の余白
- SP：縦長Cropを想定し、人物の上半身〜顔まわりが中心に収まるよう、生成時に人物の周囲へ十分な余白を確保しておく

## Text Safe Area

- 画面左下〜下部（見出し・リード文・CTAが乗る領域）は情報量を減らし、単色に近い余白を確保する

## 禁止事項

- カメラ目線の作り笑顔（ストックフォト感が強く出るため）
- 濃い影・強いコントラスト（ARCと差別化できなくなるため）
- 紫〜青系のライティング演出、ネオン・グラデーション演出
- AI生成特有の過度に均一でのっぺりした肌質感（毛穴・質感が自然に残るリアルな肌表現にする）
- 商標・ロゴ・実在ブランドを想起させる要素

## Reference Imageの使用有無

なし（本Promptのテキスト指定のみで生成する）

## 既存画像との統一条件

本画像がLUMEN LPで最初に生成する画像のため、以後の02 ABOUT・04 TREATMENT・05 THERAPIST・06 RESULTS・10 CONTACTの画像は、本画像のLighting・Color Tone・肌質感の方向性を基準として統一する。

## 完了条件

- 指定解像度・ファイル名で`assets/images/`に保存
- Claude CodeによるReview後、正式採用の可否を確認

## STOP条件

- 本Promptに記載のない仕様判断が必要な場合
- 生成結果が[DESIGN_SYSTEM.md](../docs/DESIGN_SYSTEM.md)の禁止事項（Card UI等は本画像に無関係だが、色・Fontに関する既存Design Systemの正式値）と矛盾する場合
