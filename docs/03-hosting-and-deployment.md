# 03. ホスティングとデプロイ

## ホスティング: GitHub Pages

**GitHub Pages** を採用します。

- **完全無料**（追加費用なし。独自ドメインの維持費のみ既存）
- リポジトリと同居し運用がシンプル
- 独自ドメイン `codeforsoka.org` に対応、HTTPS も無料で自動付与

## Astro 側の設定

`astro.config.mjs` に本番 URL を設定します（独自ドメイン運用のため `base` は不要）。

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://codeforsoka.org',
  integrations: [tailwind(), sitemap()],
});
```

## デプロイフロー（GitHub Actions）

`main` ブランチへの push で自動ビルド＆デプロイ。`.github/workflows/deploy.yml` の骨子:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v3      # pnpm/Node セットアップ + astro build
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- リポジトリの **Settings → Pages → Build and deployment → Source** を「**GitHub Actions**」に設定。
- Pull Request では別ワークフローで `astro build` を実行し、ビルドが通ることを必須チェックにする。

## 独自ドメイン `codeforsoka.org` の移行

現行は STUDIO でホスティングされているため、DNS の向き先を GitHub Pages へ切り替えます。

### 手順概要
1. `public/CNAME` に `codeforsoka.org` を記述（ビルド成果物のルートに配置される）。
2. GitHub リポジトリの **Settings → Pages → Custom domain** に `codeforsoka.org` を設定。
3. ドメインの DNS（レジストラ / DNS 事業者）で以下を設定:
   - Apex ドメイン（`codeforsoka.org`）: GitHub Pages の **A / AAAA レコード**（GitHub 公式の IP）を設定
   - `www` を使う場合: `www.codeforsoka.org` を GitHub Pages ホストへ **CNAME**
4. DNS 伝播後、GitHub Pages 側で **Enforce HTTPS** を有効化。

### 切替時の注意（ダウンタイム最小化）
- 新サイトを GitHub Pages 上（`*.github.io`）で完成・検証してから DNS を切り替える。
- DNS の **TTL を事前に短縮**しておくと切替が速い。
- 切替直後は旧 STUDIO サイトへ戻せるよう、旧設定を記録しておく。
- 切替後、旧 STUDIO 側の公開を停止（重複コンテンツ・混乱防止）。

> 具体的な GitHub Pages の IP アドレス・ホスト名は、移行実施時に GitHub 公式ドキュメントの最新値を参照して設定します。

## お問い合わせフォームについて

**お問い合わせフォームは廃止**します。GitHub Pages は静的ホスティングでサーバーを持たないため、
フォームには外部サービス連携が必要になりますが、運用簡素化と方針決定により導線を集約します。

- 問い合わせ・参加の主導線 → **connpass**（https://codeforsoka.connpass.com/）への参加誘導
- **SNS** リンク
- 補助的に **mailto** リンクを併記することは可（実装時に判断）

## コスト

| 項目 | 費用 |
|---|---|
| ホスティング（GitHub Pages） | 0 円 |
| CI/CD（GitHub Actions / Public リポジトリ） | 0 円 |
| 独自ドメイン | 既存の年額のみ |
