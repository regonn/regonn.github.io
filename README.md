# blog.regonn.tokyo

regonn のブログ「そこのけそこのけゆとりが通る」のソースです。[Astro](https://astro.build/) で静的な HTML を書き出し、GitHub Actions で GitHub Pages に公開します。

## 使い方

```sh
npm ci
npm run dev      # http://localhost:4321 で確認
npm run build    # dist/ に書き出す
```

Node.js 22.23.4 以上が必要です。

## 記事を書く

`src/content/posts/<カテゴリ>/<日付>-<名前>.md` を作ります。ファイルの場所がそのまま URL になります（例: `src/content/posts/data-science/2026-12-21-hello.md` → `/data-science/2026-12-21-hello/`）。

```md
---
title: "記事のタイトル"
date: 2026-12-21
category: "data-science"
tags: ["OpenUSD"]
description: "検索結果やSNSに出る説明文"
image: "/images/eyecatches/xxx.png"   # 省略可
---

本文
```

| 項目 | 意味 |
| --- | --- |
| `unlisted: true` | URL は残したまま、一覧・RSS・サイトマップに出さない |
| `draft: true` | ページを作らない |
| `aliases` | 旧URL。ビルド時に新URLへ移すページを書き出す |
| `youtube` | 冒頭に埋め込む YouTube 動画の ID |

画像は `public/images/` に置き、本文から `/images/...` で参照します。

## 作ったもの

`src/lib/works.ts` に本やアプリを足すと「作ったもの」(`/works/`) に載ります。本の紹介ページは `src/pages/works/openusd-jissen-nyumon.astro` です。Amazon のリンク（日本語版・英語版）は `src/lib/works.ts` にあり、そのページと「作ったもの」にはアソシエイトの開示文を出しています。

## 旧サイトからの移行について

- 2020年まで公開していた Hugo 製の HTML（`master` の `0434e22`）から、93本の記事と About・読んだ本のページを Markdown に戻しました。変換に使ったのは公開中の HTML なので、Hugo 移行後の修正も含まれています。Jekyll 時代の原稿は `f1c7733` より前の履歴に残っています。
- 旧サイトにあった URL（記事、カテゴリ、タグ、ページ送り、RSS、Jekyll 時代の `.html` の URL）は、すべて同じ場所にページか転送用のページがあります。`node scripts/check-urls.mjs <旧サイトのフォルダ>` で確かめられ、プルリクエストでも自動で確認します。
- 「新しい働き方ギルド」と「Kaggleにおける写経」の2記事は、2020-09-17 に一覧から外されていたので `unlisted: true` にしています（URL は残っています）。
- Google Search Console の確認ファイル（`public/googlef450d6f9b1aa29e9.html`）と AdSense の自動広告（`src/lib/site.ts` の `adsenseClient`）は引き継いでいます。データを集めなくなった Universal Analytics のタグは外しました。
- AMP はやめ、クライアント側の JavaScript は AdSense 以外出していません。gist の埋め込みは gist へのリンクに、ツイートの埋め込みはツイートへのリンクにしています。

## 公開の切り替え

順番が大事です。先に 2 をすると、GitHub Pages が Astro のソースをそのまま Jekyll でビルドしてしまいます。

1. リポジトリの Settings → Pages → Build and deployment の Source を「GitHub Actions」にする
2. 続けて、このソースを `master` に入れる。`.github/workflows/deploy.yml` が動き、ビルドしたサイトが公開されます
3. Settings → Pages のカスタムドメインが blog.regonn.tokyo のままか確かめる（`public/CNAME` も残しています）

戻したいときは、Source を「Deploy from a branch」に戻し、`master` を `0434e22` の内容に戻します。
