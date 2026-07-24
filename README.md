# Code for SOKA Website

[Code for SOKA](https://codeforsoka.org/)（埼玉県草加市のシビックテック団体）の Web サイトのリポジトリです。

スローガンは **「ちょっといいミライをプロトタイプする」**。

## 現在のステータス

Web サイトのフルリニューアルを進行中です（**Phase 1: 雛形＋トップページ**）。
Astro によるトップページを実装済みで、配色は方針ドキュメントの推奨案 A（新緑）を既定にしています。
方針の全体像は [`docs/`](docs/) を参照してください。

## 方針ドキュメント

まずは [`docs/README.md`](docs/README.md)（目次）からご覧ください。

| # | ドキュメント |
|---|---|
| 01 | [概要と要件](docs/01-overview-and-requirements.md) |
| 02 | [技術スタックとアーキテクチャ](docs/02-tech-stack-and-architecture.md) |
| 03 | [ホスティングとデプロイ](docs/03-hosting-and-deployment.md) |
| 04 | [情報設計（IA）](docs/04-information-architecture.md) |
| 05 | [デザインシステム](docs/05-design-system.md) |
| 06 | [SEO とパフォーマンス](docs/06-seo-and-performance.md) |
| 07 | [コンテンツ移行](docs/07-content-migration.md) |
| 08 | [実装ロードマップ](docs/08-roadmap.md) |

## 技術スタック

- **[Astro](https://astro.build/)** + **Tailwind CSS** + **TypeScript**
- ホスティング: **GitHub Pages**（独自ドメイン `codeforsoka.org`）

## 開発

```bash
pnpm install    # 依存インストール
pnpm dev        # 開発サーバー（http://localhost:4321）
pnpm build      # 本番ビルド（dist/ に出力）
pnpm preview    # ビルド成果物のプレビュー
pnpm check      # 型・診断チェック
```

## ディレクトリ

- `src/pages/` … ページ（`index.astro` がトップ）
- `src/components/` … UI コンポーネント（Header / Footer / Section / Logo）
- `src/layouts/BaseLayout.astro` … 共通レイアウト（meta / OGP / JSON-LD）
- `src/data/site.ts` … サイト設定・掲載コンテンツ（テキストやリンクはここを編集）
- `src/styles/global.css` … デザイントークン（**配色案の切り替えはこの1ファイル**）
- `docs/` … リニューアルの方針ドキュメント

## デプロイ

`main` への push で GitHub Actions が自動ビルドし、GitHub Pages へデプロイします
（[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)）。
Pull Request では [`ci.yml`](.github/workflows/ci.yml) がビルド・型チェックを実行します。

詳細は [実装ロードマップ](docs/08-roadmap.md) を参照してください。
