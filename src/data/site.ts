// サイト全体の設定・コンテンツ定数。
// テキストやリンクの追加・変更はこのファイルを編集するだけで反映されます。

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
  minutes: 'https://drive.google.com/drive/folders/1uac8rqjdqKNE6MF5S5xU1Kdr1TJLjEBt',
} as const;

// SNS リンク
export const socials: { label: string; href: string }[] = [
  { label: 'X (Twitter)', href: 'https://x.com/codeforsoka' },
  { label: 'Facebook', href: 'https://www.facebook.com/groups/1214411326130513' },
  { label: 'Instagram', href: 'https://www.instagram.com/codeforsoka/' },
];

// About セクション本文
export const about = {
  body: 'Code for SOKA は埼玉県草加市を主な活動範囲とするシビックテック団体です。「ちょっといいミライをプロトタイプする」をスローガンに、地域の課題を解決し、より住みやすい地域となるよう活動します。',
  civictechNote: 'シビックテックとは（Code for Japan 公式サイト）',
} as const;

// Policy（活動方針）— RESEARCH と PROTOTYPE を往復する循環モデル
export const policyCycle = {
  intro: '調査（RESEARCH）と試作（PROTOTYPE）を往復しながら、地域の課題解決に取り組みます。',
  nodes: [
    {
      label: 'RESEARCH',
      title: '調べて、課題を定める',
      body: '地域課題について調査し、意見を出し合い、解決する課題を定める。',
    },
    {
      label: 'PROTOTYPE',
      title: '試作して、確かめる',
      body: '課題解決のための手段をともに考え、小さく作って試す。',
    },
  ],
  transitions: [
    { from: 'RESEARCH', to: 'PROTOTYPE', text: '課題を元に、解決手段を模索する' },
    { from: 'PROTOTYPE', to: 'RESEARCH', text: '解決手段を試して、課題の解像度を上げる' },
  ],
} as const;

// Activity（もくもく会議）
export const activity = {
  title: 'もくもく会議',
  body: '毎月どこかの土曜日の午前10時〜11時に定例会議を行なっています。定例では活動方針の策定や、取り組んでいるプロトタイプのもくもく時間などを行なっています。どなたでも参加できるよう connpass でイベントを立てていますので、興味がある方は下記からぜひご参加ください。',
} as const;

// Prototype（プロトタイプ）
export const prototypes: {
  name: string;
  tagline: string;
  description: string;
  award?: string;
  note?: string;
  links: { label: string; href: string }[];
}[] = [
  {
    name: 'VoxPersona',
    tagline: '〜わかって、ChatGPT〜',
    description:
      '音声で質問すると、背景知識やエージェントの性格をふまえて ChatGPT が応答する「音声による人格」。同じ質問でも状況によって欲しい答えは変わる——シチュエーションに応じた前提を加えることで、たとえば市役所受付の案内のように、その人に合った回答を返します。',
    award: '戸田市 ChatGPT ハッカソン 市長賞',
    links: [{ label: '紹介動画', href: 'https://www.youtube.com/watch?v=dt-Z0eo_q5s' }],
  },
  {
    name: 'SOSend',
    tagline: '救難信号アプリ',
    description:
      '赤ちゃん連れや車いすでも安心して外出できるように。周辺のバリアフリー情報や赤ちゃん休憩スポット（オープンデータ）を地図で確認でき、施設の中では「SOSend」で近くの人に助けを求められます。都知事杯オープンデータ・ハッカソン2023 応募作。',
    note: '※デモは現状 PC の Safari のみ対応',
    links: [
      {
        label: 'デモ（地図）',
        href: 'https://codeforsoka.github.io/odhackathon2023/map/odhackathon-map/build/',
      },
      { label: 'デモ動画', href: 'https://youtu.be/_R7eU4iqWI8' },
    ],
  },
];

// Award（活動実績）
export const awards: { title: string; org: string; date?: string; href?: string }[] = [
  {
    title: '市長賞 受賞',
    org: '戸田市主催「ChatGPT を活用したハッカソン」',
    date: '2023年7月',
    href: 'https://www.facebook.com/fumihitosugawara/posts/pfbid0uhY3D66uY8if4C9GVNAKqDcqXPWULZPte9xxEnEaknB9GEqxC5ZGhWUVSUWGmpqml',
  },
];
