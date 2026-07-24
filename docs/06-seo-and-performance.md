# 06. SEO とパフォーマンス

「SEO に強いサイト」を実現するための技術方針です。Astro の静的生成（HTML 先出し・JS 最小）は
SEO と Core Web Vitals の両面で有利であり、その利点を最大化します。

## 技術 SEO（各ページ共通）

`BaseLayout` の `<head>` に以下を集約し、ページごとに props で上書きできる設計にします。

- `<title>`：ページ固有 + サイト名。40 字以内目安
- `<meta name="description">`：120〜160 字程度の要約
- `<link rel="canonical">`：正規 URL（`site` 設定から生成）
- `lang="ja"`、適切な `<meta charset>` / `viewport`
- **セマンティック HTML**：`header` / `nav` / `main` / `section` / `article` / `footer`、見出しは `h1` を 1 つ、階層を崩さない
- **OGP / Twitter Card**：`og:title` `og:description` `og:image`（1200×630）`og:url` `og:type`、`twitter:card=summary_large_image`

## 構造化データ（JSON-LD）

`BaseLayout` に組織情報の JSON-LD を埋め込み、検索エンジンに団体情報を明示します。

- **`Organization`**（+ 地域団体として `LocalBusiness` / `NGO` 系の適切な type を検討）
  - `name`: Code for SOKA、`url`、`logo`、`slogan`、`areaServed`: 埼玉県草加市、`sameAs`: SNS/connpass URL 群
- **プロトタイプ**：各成果物に `CreativeWork`（`SoftwareApplication` も検討）
- **受賞歴**：`Organization.award` に受賞情報（戸田市 ChatGPT ハッカソン市長賞）
- **パンくず**：将来ページを分割した際に `BreadcrumbList`

## サイトマップ・クロール制御

- **`@astrojs/sitemap`** で `sitemap-index.xml` / `sitemap.xml` を自動生成。
- **`robots.txt`**（`public/robots.txt`）でクロール許可 + サイトマップの場所を明示。
- **Google Search Console** にサイト登録し、サイトマップを送信・インデックス状況を監視。

## パフォーマンス（Core Web Vitals）

| 指標 | 目標 |
|---|---|
| LCP | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |
| Lighthouse Performance | 90+ |

施策:
- **画像最適化**：`astro:assets`（`<Image />`）で WebP/AVIF・適切サイズ・`srcset` 配信。明示的な `width`/`height` で CLS を防止。
- **フォント最適化**：日本語 Web フォントはサブセット化 / `font-display: swap` / `preconnect`。可能なら self-host。
- **JS 最小化**：Astro Islands で必要な箇所のみ hydration（`client:visible` 等）。
- **HTML/CSS の軽量化**：未使用 CSS を Tailwind の purge で削減。
- **キャッシュ**：GitHub Pages の静的配信 + フィンガープリント付きアセットで長期キャッシュ。

## アクセシビリティ（a11y）

- **ランドマーク**（`header`/`nav`/`main`/`footer`）と見出し階層を正しく。
- 画像に **代替テキスト**（装飾は `alt=""`）。
- **キーボード操作**：全インタラクティブ要素にフォーカス可能・可視なフォーカスリング。ハンバーガーメニューの開閉・Esc 対応。
- **コントラスト** WCAG 2.1 AA。
- リンクは色以外の手がかりも付与。`prefers-reduced-motion` を尊重。
- 目標: Lighthouse Accessibility 95+。

## 計測・分析

- **Google Search Console**：検索パフォーマンス・インデックス監視（無料）。
- **アクセス解析**：必要に応じて **Cloudflare Web Analytics** 等の Cookie レス・軽量ツールを検討（プライバシー配慮）。GA4 を使う場合も同意管理に留意。

## 検証（実装フェーズのチェックリスト）

- [ ] Lighthouse：Performance 90+ / SEO 100 / Accessibility 95+ / Best Practices 高スコア
- [ ] リッチリザルトテスト / スキーマ検証で JSON-LD がエラーなし
- [ ] `sitemap.xml` / `robots.txt` が生成・到達可能
- [ ] OGP を SNS シェアデバッガでプレビュー確認
- [ ] モバイル/デスクトップ双方で CLS・横スクロールなし
