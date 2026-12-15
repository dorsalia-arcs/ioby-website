# ioby-website（ioby.net）

| 一次情報 | 場所 |
|---|---|
| TKclock のプライバシー・特商法の根拠 | `../ioby-clock/docs/販売計画.md` §6-2 |
| iObY の方針・URL の決定事項 | `G:\マイドライブ\ぶっちーメモ\20_Projects\iObY\現在地サマリー.md`（読むだけ） |
| 会社情報・DNS | `G:\マイドライブ\ぶっちーメモ\20_Projects\DorsaliaArcs\法人の基本と計画.md` §3・同じフォルダの `ドメインと開発基盤.md` §14（読むだけ） |

## いま有効なルール

- Astro + GitHub Pages（`.github/workflows/deploy.yml`、main への push で公開）。リポジトリ `dorsalia-arcs/ioby-website`（public）。push はワークスペース CLAUDE.md の GitHub 節の手順で `takahiro-iwabuchi` に切り替えて行う
- 製品名は **iObY Clock**（2026-10-10 に TKclock から改名。URL も `/tkclock/` → `/iobyclock/` に変更し、旧 URL は `astro.config.mjs` の redirects で転送）。
- 検索向け: ページのタイトルの後ろはサイト名 `iObY│アイオビー`（site.ts の `siteName`、岩渕さん決定）。`/sitemap.xml`（`src/pages/sitemap.xml.ts`。ページを足したらここにも足す）・`public/robots.txt`・アイコン（`public/favicon.ico`・`apple-touch-icon.png`・`icon-512.png`。`ioby-logo.svg` から作成）。Google Search Console に `https://ioby.net/`（URL プレフィックス）を登録済み（2026-11-28、Google アカウント dorsaliaarcs。サイトマップ送信済み）。確認用の **`public/googleb36d17b510a60bb0.html` は消さない**（消すと所有権の確認が外れる）
- `/iobyclock/` は大山さんの LP の完全再現＋岩渕さん指示の追加。中身は `src/iobyclock-lp/index.html` を直接直す（2026-10-20 に取り込みスクリプトをやめた。大山さんから丸ごとの新しい版が届いたら、岩渕さんの修正を手でかけ直す）。見た目・構成・文言は指示のあった箇所以外変えない。追加物は LP の既存クラス・配色で組み、製品紹介の節は入れない。`%%NAME%%` の目印と `<!--soon…-->` の囲みは `src/pages/iobyclock/index.astro` が site.ts の値で置き換える
- LP のストアのボタンの行き先は `src/data/site.ts` の `iobyclock.storeUrl`（2026-11-03 に Microsoft Store の掲載ページ https://apps.microsoft.com/detail/9P72DPB3Q5HK を設定。null にすると押せなくなり「Microsoft Store で近日公開」の注記が出る。App Store は `iosUrl`（2026-11-26 公開）、Google Play は `androidUrl`（未公開））。法務リンク・連絡先・会社名も site.ts から `src/pages/iobyclock/index.astro` が差し込む。価格は ￥330（2026-10-12 改定）、対応 OS 表記は「Windows 11（64bit）」のまま（岩渕さん決定）
- `/iobyclock/` は大山さんの Windows 版 LP とスマホ版 LP（iPhone・Android）を 1 枚にまとめたもの。どの端末でも同じ内容を見せる（タブ・端末判定での出し分けはしない。岩渕さん決定）。共通の節は 1 回だけ載せ、版で違う部分は両方を並べる（使い方の節は 1 つで、写真のモニターとスマホの画面に時計を重ねる。`#desk` は節、`#phone` は写真の上端。購入の節・動作環境は版ごとのボタン・列、FAQ は版ごとに書き分け）。スマホ側のストアのボタンは site.ts の `iobyclock.iosUrl`・`androidUrl`（null のあいだは近日公開）。目印の囲みは `<!--soon-windows-->`・`<!--soon-mobile-->` などに分けてある。hero のダウンロードは各社公式のストアのバッジの列（`public/iobyclock/badges/`。配布元のまま改変しない）で、site.ts の URL が null のストアのバッジは出さない（`<!--has-windows/ios/android-->` の囲み。代わりに近日公開の文字）。App Store のバッジは Apple の決まりでいつも先頭、その次に開いた端末のストアを並べ、近日公開の文字はバッジの下の行に出す。ヘッダーのボタンは開いた端末のストアへ向ける（無ければ `#compare`）。購入の節のボタンはストアごとに 1 つ（有償版はアプリ内で購入）。**旧 `/iobyclock/mobile/` は App Store Connect に登録済みなので、`astro.config.mjs` の redirects（`/iobyclock/#phone` へ転送）を消さない**
- `/iobylauncher/` は確定デザイン（案J）の LP。`public/iobylauncher/index.html` を直接直す（Astro を通さないので site.ts とつながっていない。ストアの URL は HTML 内の TODO 3 か所）。冒頭のデモの候補は `../ioby-launcher/web/src/quick` の検索が実際に返す行に合わせてある（変えるときも実際の結果を確かめる）。アプリの画面写真 `assets/app-*.webp` は `../ioby-launcher/store/screenshots/ja` から切り出したもの（`-sp` はスマホ用）で、アプリの見た目が変わったら作り直す。05「見た目」の画面は `assets/looks/`（`../ioby-launcher/build/make-lp-looks.mjs --out <フォルダ>` で撮り、画面の範囲を切り出して webp にする）。背景画像ありは写真・膜・中身の層を `quick-bg.css` と同じ重ね方で組み直し、濃さ・ぼかしを動かす（層の位置は書き出される json の値）見た目・構成・文言は指示のあった箇所以外変えない。書体 `fonts/`（Noto Sans JP=OFL・Material Symbols=Apache 2.0）は使っている文字・アイコンだけのサブセットで、無い漢字を足すと書体が変わるので作り直す
- トップ `/` はデザイナーのモック（`_design/ioby-site/ioby-website-03/`、デザイン03）の再現。中身は `src/ioby-top/index.html` を直接直し、素材は `public/assets/`。モックの `styles.css` は手を入れず、追加のスタイルは `public/assets/css/ioby.css` に書く。メニュー（TOP・NEWS・BUSINESS・PRODUCTS・COMPANY・CONTACT）はタブではなくページごとに URL を持つ（`/`・`/news/`・`/business/`…。2026-11-28、検索対策で岩渕さん了承。デザインは変えない条件）。`src/lib/topPage.ts` が `index.html` からヘッダー・フッターとそのページの `<section id="panel-…">` だけを切り出し、タイトル・説明・canonical を付ける（`/` と `[section].astro`）。メニューのリンクは `%%PAGE_…%%` の目印、選択中の見た目は `aria-current` で `ioby.css` に写してある。大山さんから丸ごと新しい版が届いたら、タブのボタン・`data-page`・`role="tabpanel"` をこの形に直してから入れる（形が違うとビルドが止まる）。旧アドレス `/#contact`・`/?page=contact` はトップのスクリプトで新しい URL へ転送する。`%%NAME%%` の目印は `src/lib/topPage.ts` が site.ts の値で置き換える。指示のあった箇所以外、構成・文言は変えない。業務効率化に AI 活用サポート・ツール開発を含める（岩渕さん指示）。PRODUCTS パネルと TOP の製品欄はアプリの一覧（ライブラリ型、2026-11-28 大山さん納品。絞り込みは `public/assets/js/products.js`、追加の見た目は `ioby.css` 末尾、画像は `public/assets/images/products/`）。カードの対応端末・ストアのリンクは HTML に直接書いてあり site.ts とつながっていないので、Android 版の公開やアプリの追加のときは手で直す
- それ以外のページ（ポリシー・特商法・404）の共通の見た目は `src/layouts/BaseLayout.astro`（トップの CSS を読み込み、ヘッダー・フッターはトップと同じ作り。片方を直したらもう片方も直す）、会社情報・連絡先は `src/data/site.ts` に集約する
- LP の背景の写真 4 枚・動画 4 本（`public/iobyclock/media/`）は Pexels の素材（2026-10-10 大山さんに確認済み）。差し替えるときも出所を確かめる。使い方の節（`#desk`）の写真 `desk-home.webp` は ChatGPT で作った画像（2026-11-27、岩渕さん作成）
- LP の書体 `public/iobyclock/fonts/tk-*.woff2` は TKclock 同梱 OFL 書体のサブセット。ライセンス全文は同じフォルダの `LICENSE.txt`
- **`/iobyclock/privacy/` と `/tokushoho/` の URL は変えない**（exe と Microsoft Store に登録するため）。旧 `/tkclock/`・`/tkclock/privacy/` の転送は消さない（旧 URL を埋め込んだビルドがあるため）
- サイト全体のプライバシーポリシーは `/privacy/`（`src/pages/privacy/index.astro`、2026-11-04 制定）。会社のサイトのポリシー（`dorsalia-website/src/texts/privacy.md`）をもとにしているので、改定するときは両方の食い違いを確かめる。問い合わせフォームは送信でメールソフトを開く方式（`public/assets/js/main.js`）で、ポリシーの「1. 取得する情報」はこの方式を前提に書いてある。受付方法を変えたらポリシーも直す
- 問い合わせ先は `support@ioby.net`。電話番号は 050-5586-3492（`site.ts` の `contact.phone`）
- 権利の帰属先を断定する文言は書かない（大山さんと協議中）。規約・ポリシー・特商法の文面を変えるときは岩渕さんに確認する
- DNS はお名前メールのネームサーバーのまま。MX/SPF は触らない
