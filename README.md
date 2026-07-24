# Code for SOKA Website

[Code for SOKA](https://codeforsoka.org/)（埼玉県草加市のシビックテック団体）の Web サイトのリポジトリです。

スローガンは **「ちょっといいミライをプロトタイプする」**。

## 現在のステータス

Web サイトのフルリニューアルに向けて、**対応方針の策定フェーズ**です。
技術選定・画面構成・デザインシステム・SEO・コンテンツ移行の方針を [`docs/`](docs/) にまとめています。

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

## 技術スタック（予定）

- **[Astro](https://astro.build/)** + **Tailwind CSS** + **TypeScript**
- ホスティング: **GitHub Pages**（独自ドメイン `codeforsoka.org`）

## 開発（実装フェーズで整備予定）

```bash
# 準備中（Phase 1 でプロジェクトを初期化します）
# pnpm install
# pnpm dev      # 開発サーバー
# pnpm build    # 本番ビルド
```

詳細は [実装ロードマップ](docs/08-roadmap.md) を参照してください。
