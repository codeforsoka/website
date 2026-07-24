# 02. 技術スタックとアーキテクチャ

## 採用スタック

| レイヤ | 採用技術 | 理由 |
|---|---|---|
| フレームワーク | **Astro** | 静的生成(SSG)で HTML を先出し。デフォルトで JS ゼロ→SEO・表示速度に最適 |
| スタイリング | **Tailwind CSS** | デザイントークンと相性が良く、一貫した UI を高速に構築 |
| 言語 | **TypeScript** | 型安全で保守性が高い |
| パッケージ管理 | **pnpm** | 高速・省ディスク（npm でも可） |
| Lint / Format | **Prettier + ESLint**（または Biome） | コード品質の統一 |
| ホスティング | **GitHub Pages** | 完全無料。詳細は [03](03-hosting-and-deployment.md) |
| CI/CD | **GitHub Actions** | ビルド〜デプロイを自動化 |

## なぜ Astro か（技術比較）

| 候補 | 長所 | 短所 | 判定 |
|---|---|---|---|
| **Astro** | 静的HTML先出しでSEO/速度が最強。Islands で必要な箇所だけ JS。学習コスト低。Markdown/コンテンツコレクションが標準 | 大規模SPA的な用途には不向き | ✅ **採用** |
| Next.js | React 資産・動的機能に強い | 本サイト（ほぼ静的）には過剰。ビルド/運用が重くバンドルも大きい | ❌ 過剰 |
| プレーン HTML/CSS | 最軽量・依存ゼロ | コンポーネント再利用・多ページ保守がしづらく拡張性が低い | ❌ 拡張性不足 |

コンテンツ主体で「速く・軽く・SEO に強い」ことが最重要のため、静的サイトジェネレータの中でも
パフォーマンス優位な **Astro** を採用します。

## ディレクトリ構成（想定）

```
.
├── docs/                     # 本方針ドキュメント（このPR）
├── public/                   # 静的アセット（favicon, OGP画像, CNAME 等）
│   ├── favicon.svg
│   ├── og-image.png
│   └── CNAME                 # 独自ドメイン（GitHub Pages 用）
├── src/
│   ├── assets/               # 最適化対象の画像・ロゴ（astro:assets）
│   ├── components/           # UIコンポーネント（Header, Footer, Section, Card...）
│   ├── layouts/              # 共通レイアウト（BaseLayout: <head>/meta/JSON-LD）
│   ├── pages/                # ルーティング（index.astro が トップ）
│   ├── content/              # コンテンツコレクション（将来: 議事録/プロトタイプ）
│   ├── styles/               # グローバルCSS / Tailwind エントリ
│   └── data/                 # サイト設定・リンク集などの定数
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
└── .github/workflows/deploy.yml
```

## アーキテクチャ方針

- **単一ページ（LP）+ アンカーリンク**を基本構成とし、セクション（About/Policy/Activity/…）を
  コンポーネント化。現行サイトの体験を踏襲しつつ刷新する。
- 繰り返し要素（プロトタイプカード・受賞歴・SNS リンク等）は `src/data/` の定数や
  コンテンツコレクションから流し込み、追加を容易にする。
- 共通の `<head>`（title / meta / OGP / JSON-LD）は `BaseLayout` に集約。SEO 詳細は [06](06-seo-and-performance.md)。
- クライアント JS は最小限（ハンバーガーメニュー等のみ）。Astro Islands で必要時だけ読み込む。

## CI/CD（GitHub Actions）

- `main` への push をトリガーに、Astro をビルドして GitHub Pages へ自動デプロイ
  （公式アクション `withastro/action` + `actions/deploy-pages` を利用）。
- Pull Request では**ビルドチェック**（`astro build`）とリンク切れ・型チェックを実行し、壊れた状態のマージを防ぐ。
- 詳細なデプロイ設定は [03](03-hosting-and-deployment.md) を参照。
