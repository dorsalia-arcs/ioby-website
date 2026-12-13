# ioby-website

iObY のサイト [ioby.net](https://ioby.net) のソースです。Astro で作り、GitHub Pages で公開しています。
運営は合同会社Dorsalia Arcs です。

> **`main` に push すると、そのまま ioby.net に公開されます**（GitHub Actions が 1 分ほどでデプロイ）。
> push の前に、手元で `npm run build` が通ることと、表示を確かめてください。

## 手元で動かす

Node.js 22.12 以上が必要です。

```sh
npm install
npm run dev       # http://localhost:4321/ で確認しながら編集できる
npm run build     # 公開と同じものを dist/ に作る（push の前に必ず通す）
npm run preview   # dist/ の中身を確認する
```

## ページとファイルの場所

| URL | ソース | メモ |
|---|---|---|
| `/` | `src/ioby-top/index.html`（`src/pages/index.astro` が読み込む） | トップ。デザイナーのモック（デザイン03）に岩渕さんの指示した修正を加えたもの。CSS・JS・画像は `public/assets/`、追加したスタイルは `public/assets/css/ioby.css` |
| `/news/`・`/business/`・`/products/`・`/company/`・`/contact/` | 同じ `src/ioby-top/index.html`（`src/pages/[section].astro` が読み込む） | トップのメニュー。`src/lib/topPage.ts` が `index.html` から各ページの部分だけを切り出す |
| `/sitemap.xml`・`/robots.txt` | `src/pages/sitemap.xml.ts`・`public/robots.txt` | 検索エンジン向け。ページを足したら `sitemap.xml.ts` にも足す |
| `/iobyclock/` | `src/iobyclock-lp/index.html`（`src/pages/iobyclock/index.astro` が読み込む） | iObY Clock の LP。Windows 版と iPhone・Android 版を 1 枚に並べて載せている（下の「LP の直し方」） |
| `/iobyclock/mobile/` | `astro.config.mjs` の `redirects` | `/iobyclock/#phone`（iPhone・Android 版の使い方の節）へ転送。App Store Connect に登録しているので消さない |
| `/iobyclock/privacy/` | `src/pages/iobyclock/privacy/index.astro` | プライバシーポリシー（日本語・英語） |
| `/iobylauncher/` | `public/iobylauncher/index.html` | iObY Launcher の LP（案J）。そのままの HTML を直接直す（ダブルクリックで開いて確かめられる）。書体 `fonts/` は使っている文字・アイコンだけの抜き出しなので、新しい漢字やアイコンを足したら作り直す。`npm run dev` では `/iobylauncher/index.html` で開く |
| `/tokushoho/` | `src/pages/tokushoho/index.astro` | 特定商取引法に基づく表記 |
| `/privacy/` | `src/pages/privacy/index.astro` | サイト全体（お問い合わせ）のプライバシーポリシー。会社のサイトのポリシー（dorsalia-website）をもとにしている |
| 404 | `src/pages/404.astro` | |
| `/tkclock/`・`/tkclock/privacy/` | `astro.config.mjs` の `redirects` | 旧 URL。新しい URL へ転送している |

- 特商法・ポリシー・404 の共通のヘッダー・フッター・見た目: `src/layouts/BaseLayout.astro`。トップと同じ CSS（`public/assets/css/`）を読み込みます。ヘッダー・フッターは `src/ioby-top/index.html` と同じ作りなので、片方を直したらもう片方も直してください
- NEWS の記事は `src/data/news.ts` に書き、記事ページ `/news/<slug>/` は `src/pages/news/[slug].astro` が作ります。トップの NEWS の節（`src/ioby-top/index.html`）のカードは手で書いているので、記事を足したらそちらも直してください
- 会社名・連絡先・電話番号・Store の URL など: `src/data/site.ts`（ここを直せば全ページに反映される）
- 画像などの素材: `public/`（ロゴは `public/ioby-logo.svg`）

## LP の直し方（/iobyclock/）

LP は、デザイナー（大山滉大さん）の HTML をもとに、岩渕さんの指示した修正（製品名・価格・ロゴ・フッターのリンク・動作環境と FAQ の節など）を加えたものです。

- 中身は `src/iobyclock-lp/index.html` を**直接直します**。見た目・構成・文言は、岩渕さんの指示がある箇所以外は変えないでください
- その中の `%%STORE_URL%%`・`%%PRIVACY%%` などの目印と `<!--soon-->…<!--/soon-->` の囲みは、ビルドのときに `src/data/site.ts` の値に置き換わります（`src/pages/iobyclock/index.astro`）。目印は消さないでください
- Microsoft Store の URL が決まったら `src/data/site.ts` の `iobyclock.storeUrl` に入れると、ボタンがリンクになり「近日公開」の表示が消えます
- 画像・動画・書体は `public/iobyclock/` にあります

Windows 版と iPhone・Android 版は 1 枚にまとめてあり、どの端末でも同じ内容が出ます。共通の節は 1 回だけ書き、版で違うところは両方を並べます（使い方の節は 1 枚の写真のモニターとスマホの画面に時計を重ね、`#desk` は節・`#phone` は写真の上端。購入の節はストアごとに 1 つのボタン、動作環境は版ごとの列、FAQ は「Windows 版：」「iPhone・Android 版：」で書き分け）。

- ストアの目印: `%%STORE_URL%%`（Microsoft Store）・`%%IOS_URL%%`（App Store）・`%%ANDROID_URL%%`（Google Play）
- 「近日公開」の囲みは 6 種類: `<!--soon-windows-->`（Microsoft Store が未公開のあいだ）、`<!--soon-mobile-->`（App Store・Google Play の両方とも未公開のあいだ）、`<!--soon-ios-->`・`<!--soon-android-->`（そのストアが未公開のあいだ）、`<!--soon-ios-only-->`・`<!--soon-android-only-->`（そのストアだけが未公開のあいだ）
- `src/data/site.ts` の `iobyclock.iosUrl`・`iobyclock.androidUrl` に掲載ページの URL を入れると、そのストアのボタンがリンクになり、そのストアの「近日公開」が消えます
- 冒頭のダウンロードは各社公式のストアのバッジ（`public/iobyclock/badges/`。配布元のファイルのまま。色・比率・文言を変えない）。URL が null のストアのバッジは出しません（`<!--has-windows-->`・`<!--has-ios-->`・`<!--has-android-->` の囲み）。App Store のバッジは Apple の決まりでいつも先頭、その次に開いた端末のストアのバッジが来ます。「近日公開」の文字はバッジの下の行に出ます。ヘッダーの「無償版をダウンロード」は開いた端末のストアへ飛びます（公開前なら `#compare`）

## 守ってほしいこと

- **`/iobyclock/privacy/` と `/tokushoho/` の URL は変えない。** アプリ本体と各ストア（Microsoft Store・Google Play・App Store）に登録しています。旧 URL `/tkclock/` の転送も消さないでください
- **プライバシーポリシー・特商法の文面を変えるときは、先に岩渕さんに確認する。** 改定したら、ポリシー末尾の「最終改定日」（ファイル先頭の `updatedJa`・`updatedEn`）も直す
- **製品や権利の帰属を言い切る文言は書かない**（扱いを協議中のため）。販売者の表記は「合同会社Dorsalia Arcs」のまま
- 価格は ￥330
- 外部のスクリプト・アナリティクス・CDN は入れない。npm の依存を増やすときは先に相談する
- リポジトリは公開されています。パスワードやキーなどの秘密情報はコミットしない
- LP の背景の写真・動画は Pexels の素材（使い方の節の写真 `public/iobyclock/media/desk-home.webp` だけは ChatGPT で作った画像。2026-11-27、岩渕さん作成）、書体は SIL OFL 1.1（全文は `public/iobyclock/fonts/LICENSE.txt`）。素材を差し替えるときは出所を確かめる

`CLAUDE.md` は Claude Code（AI エージェント）向けのメモです。中に出てくる `G:\マイドライブ\…` は岩渕さんの手元の資料なので、ほかの人は開けません。

## 連絡先

わからないことは岩渕さんへ。サイトの問い合わせ先は support@ioby.net です。
