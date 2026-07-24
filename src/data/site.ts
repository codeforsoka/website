// サイト全体の設定・コンテンツ定数。
// テキストやリンクの追加・変更はこのファイルを編集するだけで反映されます。
// TODO(Phase 3): 現行サイトから未確定の情報（各リンクURL・説明文）を確定する。

export const site = {
  name: 'Code for SOKA',
  shortName: 'Code for SOKA',
  slogan: 'ちょっといいミライをプロトタイプする',
  description:
    'Code for SOKA（コードフォー草加）は埼玉県草加市を主な活動範囲とするシビックテック団体です。「ちょっといいミライをプロトタイプする」をスローガンに、地域の課題を解決し、より住みやすい地域を目指して活動しています。',
  url: 'https://codeforsoka.org',
  locale: 'ja_JP',
  lang: 'ja',
  ogImage: '/og-image.png',
  area: '埼玉県草加市',
} as const;

// グローバルナビゲーション（トップページ内アンカー）
export const nav: { label: string; href: string }[] = [
  { label: 'About', href: '#about' },
  { label: 'Policy', href: '#policy' },
  { label: 'Activity', href: '#activity' },
  { label: 'Prototype', href: '#prototype' },
  { label: 'Award', href: '#award' },
];

// 主要な外部リンク
export const links = {
  connpass: 'https://codeforsoka.connpass.com/',
  code4japan: 'https://www.code4japan.org/',
  // TODO(Phase 3): 議事録の実際のURLに差し替え
  minutes: 'https://codeforsoka.connpass.com/',
} as const;

// SNS リンク（TODO(Phase 3): 実アカウントURLを設定。未設定のものは表示しない運用も可）
export const socials: { label: string; href: string; icon: string }[] = [
  { label: 'connpass', href: links.connpass, icon: 'connpass' },
  // { label: 'X', href: 'https://x.com/...', icon: 'x' },
  // { label: 'GitHub', href: 'https://github.com/codeforsoka', icon: 'github' },
];

// About セクション本文
export const about = {
  body: 'Code for SOKA は埼玉県草加市を主な活動範囲とするシビックテック団体です。「ちょっといいミライをプロトタイプする」をスローガンに、地域の課題を解決し、より住みやすい地域となるよう活動します。',
  civictechNote: 'シビックテックとは（Code for Japan 公式サイト）',
} as const;

// Policy（活動方針）
// TODO(Phase 3): 現行サイトの正確な活動方針テキストに差し替え。
export const policies: { title: string; body: string }[] = [
  {
    title: '地域の課題からはじめる',
    body: '草加市の暮らしにある「ちょっと困った」を起点に、当事者の声を聞きながらテーマを選びます。',
  },
  {
    title: 'まず手を動かす',
    body: '完璧な計画より、小さくつくって試すことを大切に。プロトタイプで可能性を確かめます。',
  },
  {
    title: '誰でも参加できる',
    body: 'エンジニアもそうでない人も歓迎。フラットに集まり、一緒にミライを試作します。',
  },
];

// Activity（もくもく会議）
export const activity = {
  title: 'もくもく会議',
  body: '毎月どこかの土曜日の午前10時〜11時に定例会議を行なっています。定例では活動方針の策定や、取り組んでいるプロトタイプのもくもく時間などを行なっています。どなたでも参加できるよう connpass でイベントを立てていますので、興味がある方は下記からぜひご参加ください。',
} as const;

// Prototype（プロトタイプ）
// TODO(Phase 3): 各プロトタイプの説明文・リンク先URLを確定。
export const prototypes: { name: string; description: string; href?: string }[] = [
  {
    name: 'Vox Persona',
    description: '市民の声を届けるためのプロトタイプ。',
  },
  {
    name: 'SOSend',
    description: '地域の助け合いを支えるプロトタイプ。',
  },
];

// Award（活動実績）
export const awards: { title: string; org: string }[] = [
  {
    title: '市長賞 受賞',
    org: '戸田市主催「ChatGPT を活用したハッカソン」',
  },
];
