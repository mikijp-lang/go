# mikifabbri.com

Miki Fabbri（ファブリ美来）のポートフォリオサイトです。HTML / CSS / JavaScript だけで動きます（ビルド不要）。

## フォルダ構成

```
index.html            … ページ本体（文章・作品はここを編集）
404.html              … 存在しないURLのときのページ
assets/
  css/style.css       … デザイン
  js/main.js          … 横スクロール・拡大表示などの動き（編集不要）
  img/works/          … 作品画像（work-01.jpg 〜）
  img/icons/          … ファビコン・ホーム画面用アイコン
  img/ogp.jpg         … SNSでシェアされたときの画像（1200×630）
favicon.ico           … ブラウザのタブのアイコン
site.webmanifest      … スマホのホーム画面に追加したときの設定
robots.txt / sitemap.xml … 検索エンジン向け
llms.txt              … AI（ChatGPT など）向けのプロフィール要約
CNAME                 … 独自ドメイン（mikifabbri.com）の設定。消さないでください
```

## 作品を追加する

1. 画像を `assets/img/works/work-14.jpg` のように連番で入れる（長辺 1600px 前後・JPEG がおすすめ）
2. `index.html` の `<ol class="works__list">` の **一番上** に 1 行コピーして書き換える

```html
<li class="work">
  <a href="assets/img/works/work-14.jpg"><img src="assets/img/works/work-14.jpg" width="1600" height="1200" alt="作品の説明" loading="lazy" decoding="async"></a>
</li>
```

- `width` / `height` は画像の実際のピクセル数（縦横比が合っていれば大丈夫）
- `alt` は作品の説明。Google 画像検索や読み上げに使われます
- 番号（01, 02…）と作品数は自動で更新されます
- `sitemap.xml` にも画像の行を足し、`<lastmod>` の日付を更新するとより親切です

タイトルや技法を表示したいときは `<img>` の行のあとに次を追加します。

```html
<p class="work__cap">タイトル <span>Oil on canvas / F10 / 2026</span></p>
```

## 公開（GitHub Pages）

このフォルダの中身をそのままリポジトリのルートに置いて push すれば公開されます。
