# 08. 実装ロードマップ

本方針の承認後、以下のフェーズに分けて実装を進めます。各フェーズは独立した Pull Request とし、
レビュー・検証を挟みながら段階的に公開まで到達します。

## フェーズ一覧

### Phase 0: 方針策定（本 PR）
- `docs/` の方針ドキュメント一式を整備・合意。**← 今回**

### Phase 1: プロジェクト雛形 + トップページ骨組み
- Astro + Tailwind + TypeScript の初期化、Lint/Format、`BaseLayout`
- 各セクション（About / Policy / Activity / Prototype / Award / Join）の HTML 構造とダミー/現行テキスト
- レスポンシブ・ナビ（PC 横並び / スマホ ハンバーガー）
- GitHub Actions（PR ビルドチェック + `main` デプロイ）と GitHub Pages 公開（`*.github.io` で先行公開）
- **成果物**: `*.github.io` で閲覧できる骨組みサイト

### Phase 2: ブランド確定 + デザイン適用
- **ロゴ複数案（A/B/C）を SVG で作成し比較・決定**（[05](05-design-system.md) の評価軸）
- カラー / タイポグラフィのトークン確定、favicon・OGP 画像作成
- デザインシステムを各コンポーネントに適用し、ビジュアルを刷新
- **成果物**: 新ブランドが反映されたサイト

### Phase 3: コンテンツ確定 + SEO 仕上げ
- 現行サイトから未採取コンテンツを確定（[07](07-content-migration.md) の TODO 消化）
- meta / OGP / JSON-LD / sitemap / robots の実装
- 画像・フォント最適化、Lighthouse チューニング、a11y 対応
- **成果物**: 本番相当の完成サイト（Lighthouse 目標達成）

### Phase 4: 独自ドメイン移行 + 公開・計測
- `codeforsoka.org` の DNS を GitHub Pages へ切替（[03](03-hosting-and-deployment.md)）、HTTPS 強制
- Search Console 登録・サイトマップ送信、（必要なら）アクセス解析導入
- 旧 STUDIO サイトの停止
- **成果物**: 独自ドメインで公開された新サイト

## マイルストーンと検証

| Phase | 完了の目安（Definition of Done） |
|---|---|
| 1 | `*.github.io` で全セクションが表示され、PC/スマホで崩れない。CI が緑 |
| 2 | ロゴ・配色が確定し全画面に適用。favicon/OGP 反映 |
| 3 | Lighthouse Perf 90+ / SEO 100 / A11y 95+。JSON-LD・sitemap 検証 OK |
| 4 | `https://codeforsoka.org` で新サイトが表示。Search Console 登録済み |

## 未確定事項（実装前に確認したい点）

- ロゴ最終案の選定（意思決定者・締切）
- 議事録・プロトタイプの正確なリンク先と説明文
- 掲載する SNS の種類とアカウント URL
- ダークモード対応の要否（初期スコープ外だが将来検討）
