# Codex Implementation Prompt — LUMEN / 01 FV

以下はLUMEN（架空エステサロンPortfolio LP）01 FVセクションの実装指示です。分割せず、この内容のみで作業を完結してください。判断に迷う場合、または本Promptと矛盾する情報を見つけた場合は、自己判断で進めず作業を停止し確認を求めてください。

## 作業対象フォルダ

- 作業対象は `Claude Workspace/portfolio-002-esthetic-salon/`（Claude Codeが管理する同一Workspace内のプロジェクトフォルダ）
- `docs/`（PROJECT.md・DESIGN_SYSTEM.md・COPY.md等）は参照してよいが、書き込みは行わない
- 本Promptと`docs/`の内容が矛盾する、または記載のない仕様判断が必要な場合は、作業を停止しユーザー経由でClaude Codeに確認すること

## 目的

LUMEN LPの新規ファイル一式（`index.html` / `styles.css` / `script.js`）を作成し、01 FVセクションを実装する。あわせて、今後の全Sectionで再利用するグローバルなCSS変数（Color / Font）をこの工程で正式に定義する。

## 作業対象

- 対象ファイル：`index.html`（新規） / `styles.css`（新規） / `script.js`（新規、空でよい）
- 対象Section：01 FV

## 正式使用素材

| ファイル名 | 用途 |
|---|---|
| `assets/images/lumen_01_fv_main.jpg` | 01 FV 背景ビジュアル（2400×1600px） |

**Do Not Regenerate Rule**：この画像は正式採用済み。再生成・差し替えは行わない。

## グローバルCSS変数（`:root`、今回ここで正式定義する）

```css
:root {
  --background: #FDFBF9;
  --text-primary: #3A3532;
  --text-secondary: #9B928C;
  --accent: #D9A5A0;
  --accent-soft: #F5E8E5;
}
```

## フォント

- 英字（Display / UI）：`"Cormorant Garamond", Georgia, serif`（Google Fontsから読み込む。Weight 400/600程度）
- 日本語（本文・リード文・CTA）：`"Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif`（Google Fontsから読み込む。Weight 400/500/700程度）
- Section毎に新しいFontを追加しない

## コピー（正式テキスト）

```
[ブランド表記] LUMEN

[見出し] 頑張った日ほど、肌にやさしくしていい。

[リード文] 仕事帰りにふらっと立ち寄れる、肩の力を抜けるエステサロン。無理な勧誘はしません。まずは肌の状態を、一緒に見てみませんか。

[CTAメイン] 空き状況を見てみる
[CTA補助（小さめ）] まずは相談だけでも
```

## カラー

| 役割 | 変数 | HEX |
|---|---|---|
| Background | `--background` | `#FDFBF9` |
| Text Primary | `--text-primary` | `#3A3532` |
| Text Secondary | `--text-secondary` | `#9B928C` |
| Accent | `--accent` | `#D9A5A0` |
| Accent Soft | `--accent-soft` | `#F5E8E5` |

## PC仕様（`min-width: 1200px`）

- Section高さ：概ね100svh目安（`scroll-snap`による強制はしない）
- `lumen_01_fv_main.jpg`をSection全面の背景として敷く（`object-fit: cover; object-position: right center;`）。画像自体の左側に余白（Text Safe Area）があるため、テキストは画像の上に直接重ねる
- テキストブロックは画面左側に配置。`max-width: 500px`、左パディングは`clamp(24px, 5vw, 80px)`
- 縦積み順：LUMENワードマーク（Cormorant Garamond、小さめ、letter-spacing広め）→ 見出し（Zen Maru Gothic、`font-size: clamp(28px, 3vw, 44px)`、`color: var(--text-primary)`）→ リード文（Zen Maru Gothic、`font-size: 16px`前後、`color: var(--text-primary)`）→ CTAボタン
- テキストは背景写真の明るいオフホワイト部分に乗るため、追加のオーバーレイ・グラデーション暗幕は不要（可読性を確認し、不足する場合のみ薄いオフホワイトのグラデーション（`rgba(253,251,249,x)`、`--background`のalpha違いのみ）を画像左側に敷いてよい）

## SP仕様（`max-width: 767px`）

- 画像は上部に`aspect-ratio: 3 / 4`程度のコンテナで配置し、`object-fit: cover; object-position: right center;`（人物が中央〜右寄りに収まるよう調整）
- テキストブロックは画像の下、`var(--background)`地の上に配置（画像への重ね書きはしない）
- 縦積み順はPCと同じ（LUMEN → 見出し → リード文 → CTA）
- 左右パディング：`clamp(24px, 6vw, 32px)`

## CTA Component（Global／今回ここで正式定義する）

- Background：`var(--accent)`のソリッドカラーのみ（グラデーション禁止）
- 角丸：`border-radius: 8px`
- 内側：メインラベル「空き状況を見てみる」＋その下または右に小さく補助ラベル「まずは相談だけでも」
- 文字色：`var(--background)`（白系）
- Hover（`@media (hover: hover)`環境のみ）：背景を`var(--accent-soft)`、文字色を`var(--accent)`に切り替え、border `1px solid var(--accent)`
- このCTA ComponentはLUMEN全体のGlobal CTAとして、以後のSection（10 CONTACT等）でも再利用する

## レイアウト

```
<section id="fv">
  <img class="fv__bg" src="assets/images/lumen_01_fv_main.jpg" alt="...">
  <div class="fv__content">
    <p class="fv__brand">LUMEN</p>
    <h1 class="fv__headline">頑張った日ほど、肌にやさしくしていい。</h1>
    <p class="fv__lead">仕事帰りにふらっと立ち寄れる、肩の力を抜けるエステサロン。無理な勧誘はしません。まずは肌の状態を、一緒に見てみませんか。</p>
    <a href="#contact" class="cta">
      <span class="cta__main">空き状況を見てみる</span>
      <span class="cta__sub">まずは相談だけでも</span>
    </a>
  </div>
</section>
```

上記はマークアップの一例。クラス名・構造は変更してよいが、要素の種類（見出しはh1等）・情報の順序・内容は変更しないこと。

## Responsive仕様

| Viewport | Media Query |
|---|---|
| PC | `@media (min-width: 1200px)` |
| Tablet | `@media (min-width: 768px) and (max-width: 1199px)` |
| SP | `@media (max-width: 767px)` |

Tabletは基本的にPCレイアウトを縮小適用しつつ、テキストブロックの`max-width`のみ調整してよい（新しいレイアウトパターンを作らない）。

## 変更禁止事項

- 本Promptに記載のない要素（文言・数値・写真・色・レイアウト・CTA）の変更
- `lumen_01_fv_main.jpg`の再生成・差し替え
- Section毎の新しい色・Fontの追加
- 紫〜青グラデーションCTA、Card UI、絵文字アイコン、装飾的な波線・ブロブ背景の使用
- `scroll-snap`によるSection高さの強制

## 確認項目

- [ ] PC表示（1440×900）：見出し・CTAが画像内の人物に被っていない
- [ ] SP表示（390×844）：画像と文章が縦に破綻なく収まっている
- [ ] 画像表示（パス・altテキスト）
- [ ] CTAのHover挙動（`hover: hover`環境のみ）
- [ ] 横スクロールが発生しない
- [ ] Cormorant Garamond / Zen Maru GothicがGoogle Fontsから正しく読み込まれている

## 保存先

`Claude Workspace/portfolio-002-esthetic-salon/`直下（`index.html` / `styles.css` / `script.js`）

## 完了条件

01 FVがPC（1440×900）/ SP（390×844）双方で本Prompt通りに表示され、崩れ・横スクロールがないこと。

## STOP条件

以下に該当する場合は実装を進めず、作業を停止してClaude Codeに確認を求めてから再開すること。

- 指定された使用素材（`lumen_01_fv_main.jpg`）が見つからない場合
- 本Promptの指示と既存コード・DESIGN_SYSTEM.mdの内容が矛盾する場合
- 本Promptに記載のない仕様判断が必要な場合
