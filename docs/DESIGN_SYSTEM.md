# DESIGN SYSTEM — SUI

`styles.css`実ファイルから抽出した正式値。今後SUI LPを参照・修正する際は、この値を正とする（推測で新しい値を追加しない）。

## Design Keywords

Quiet Luxury / Beauty Editorial / Minimal / Conversion

「要素を増やして豪華にする」のではなく、写真・タイポグラフィ・余白・位置・サイズ・わずかな非対称性で完成度を上げる。高級感＝巨大な余白ではなく、適切な情報密度を保ちながら余白に強弱をつける。

## Color System

`styles.css` `:root`で定義（[styles.css:1](../styles.css#L1)）。

| 役割 | 変数 | HEX |
|---|---|---|
| Pure White（背景） | `--pure-white` | `#fafaf8` |
| Pearl Gray（区切り・淡背景） | `--pearl-gray` | `#eeedea` |
| Soft Greige（補助・境界線） | `--soft-greige` | `#d9d5cf` |
| Charcoal（本文・CTA背景） | `--charcoal` | `#292929` |

Portfolio 001「ARC PERSONAL STUDIO」（Black × Warm Ivory × Bronze）とは異なり、彩度を抑えたニュートラル4色のみで構成する。CTAやアクセントに派手な色（ブラッシュピンクや紫〜青系）を使わず、Charcoal濃淡と余白だけで強弱をつけるのがSUIの特徴。

**Sectionごとに新しい色を増やさない。** 既存4変数を再利用する。

## Typography

### English（Display / UI・ラベル・数字）

```css
font-family: "Cormorant Garamond", Garamond, "Times New Roman", serif;
```

ロゴ・Section英字ラベル（例：SKIN CONCERNS、SUI METHOD）・番号（01/02/03）に使用。

### Japanese（見出し・リード文）

```css
font-family: "Noto Serif JP", "Yu Mincho", "Hiragino Mincho ProN", serif;
```

Section見出し・リード文に使用。Font Weight 300中心の細身セリフで、静かな高級感を表現する。

### Japanese（本文・UI・CTA）

```css
font-family: "Noto Sans JP", "Hiragino Kaku Gothic ProN", sans-serif;
```

本文説明・CTAボタン内テキスト・補足情報に使用。

**Sectionごとに新しいFontを追加しない。**

## Breakpoints

`styles.css`内で実際に使用されているブレークポイント（[styles.css:26-28](../styles.css#L26)ほか）。

| Viewport | Media Query |
|---|---|
| PC（基準） | `min-width: 1200px` |
| PC（微調整） | `@media (max-width: 1350px) and (min-width: 1200px)` |
| Tablet | `@media (max-width: 1199px) and (min-width: 992px)` |
| SP | `@media (max-width: 991px)` |
| SP（中間微調整） | `@media (max-width: 1050px)`（Hero周辺の早めの縮小調整） |
| SP（小型） | `@media (max-width: 374px)` |

Hover演出は`@media (hover: hover)`で分岐し、SP（タッチデバイス）にhover演出を出さない。`@media (prefers-reduced-motion: reduce)`でアニメーションを抑制する対応も実装済み。

Portfolio 001（PC 1200 / Tablet 768-1199 / SP <768）と比べ、SUIはSP判定の境界を`991px`に置いている点が異なる。今後SUIを修正する場合はこの値を正とする。

## Container / Spacing Philosophy

- Heroコンテンツ幅：`width: 44vw`前後（Viewportに応じて可変）、左マージンで基準グリッドに合わせる
- 「情報密度を保ちながら余白に強弱をつける」がSUI全体の余白思想。単純に余白を最大化するのではなく、要素ごとに意図的な余白差をつける
- Section高さを「圧縮すること」自体を目的にしない（07 SALON参照）

## Responsive Philosophy

PC完成後にそのまま縦積みしてSPを作らない。SPでは情報優先順位・写真順序・余白・画像サイズ・画像位置・CTA位置・読み進める順序をSP専用に再設計する。内容（コピー・写真・情報）はPC/SPで一致させる。

## CTA Component（Global）

`.hero__cta`（[styles.css:22](../styles.css#L22)）・`.final-cta__button`（[styles.css:627](../styles.css#L627)）で共通の構成。

- Background：`var(--charcoal)`のソリッドカラーのみ（グラデーション禁止）
- 角丸：なし（Sharp Rectangle。Quiet Luxury / Editorialの直線的な印象を優先）
- 文字色：`var(--pure-white)`
- Hover（`hover: hover`環境のみ）：背景を`#414141`（Charcoalよりわずかに明るいグレー）に変化、矢印アイコンが`translateX(3px)`
- 構成：ラベルテキスト＋右側に矢印（`→`）

CTAの強さは色の派手さではなく、価格提示 → 余白 → CTA、という情報階層と余白の使い方で作る（詳細は[DECISIONS.md](DECISIONS.md) Decision 14）。

補助的なテキストリンク型CTA（`.price__link`、[styles.css:357](../styles.css#L357)）も存在し、下線ボーダーのみのミニマルな構成。すべてのCTAをボタン化せず、重要度に応じてボタン／テキストリンクを使い分けている。

## Photography Layout Direction（Editorial非対称配置）

写真を複数配置する場合、「すべて同じサイズ」「完全中央揃え」「均等配置」だけを正解にしない。上下にずらす、左右にわずかにずらす、重ねる、余白に差をつけることで洗練された構図を作る。ただし、ずらしすぎ・重ねすぎ・不規則すぎは禁止。意図が感じられる範囲で使用する。

### 07 SALON（PC）

- 正式画像2枚（`portfolio-002-sui-salon-treatment-room.png` / `portfolio-002-sui-salon-reception.png`）
- 写真をオーバーラップさせ、右側写真を下方向へずらす
- Section高さを無理に圧縮せず、写真を自然に下方向へ逃がして構図として成立させる

### 07 SALON（SP）

- PCのオーバーラップをそのまま縮小しない
- 写真2枚は同寸・縦配置、完全中央揃えにせず左右へわずかにずらす
- 写真間の余白は詰めすぎない（離しすぎると別コンテンツに見え、近すぎると窮屈になるため、「少しずらす」＋「余白をやや詰める」の両立が有効）
- 両サイドに十分な余白を確保する

### SP写真サイズの目安

SP写真は画面幅いっぱい（`width: 100%`）を機械的に採用せず、画面幅に対して84〜90%程度を第一候補として検討し、実画面で判断する。固定ルールではなく、写真とSectionの目的を優先する。

## FAQ Accordion（08 FAQ）

- `.faq__item`（[index.html:371](../index.html#L371)ほか）、初期状態は1問目のみOpen
- クリックで同時に1項目のみOpenへ切り替え（`script.js`参照）
- `aria-expanded` / `aria-controls` / `aria-hidden`を状態と同期
- Card UIではなく、番号（Q.01）・Typography・開閉記号のみで構成するEditorial Accordion

## SPメニュー仕様

- ハンバーガーアイコン（`.site-header__menu`）は見た目だけで完成扱いにしない
- 実装済み機能：OPEN / CLOSE / リンク選択後CLOSE / ESCキーでCLOSE / `aria-expanded` / `aria-controls` / `aria-label`の動的切り替え / CLOSE後のフォーカス戻し（`menuButton.focus()`）
- タップ領域は44px前後を確保（`.site-header__mobile-nav a { min-height: 44px }`）

## 架空LPの予約導線

実在しない予約URLや実在他社のURLを作らない。ヘッダーRESERVATION・FV CTA・PRICE CTAはすべてSection内リンク（`#reservation`）で10 FINAL CTAへ遷移させ、FINAL CTA自体はデモボタン（`aria-label="初回体験を予約する（デモ）"`）とする。架空作品として不自然な外部URLを作らず、LP内導線として成立させる。

## 禁止事項

- Sectionごとの新しい色の追加
- Sectionごとの新しいFontの追加
- Card UI（FAQ・SALON等、Typography・余白・非対称配置中心のEditorial表現を優先するSection）
- CTAへの紫〜青グラデーション、過度な装飾（バッジ・SALE表現・強い影）
- 正式採用画像（人物・構図・色味・背景）の理由のない変更
- Section高さを削ることを目的化した写真の無理な圧縮
- 実在しない、または実在他社の予約URLの使用
