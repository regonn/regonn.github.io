// 「作ったもの」に載せるもの。アプリなどはここに足していく
export const ASSOCIATE_DISCLOSURE = 'Amazonのアソシエイトとして、適格販売により収入を得ています。';

export const OPENUSD_BOOK = {
  title: 'OpenUSD実践入門',
  subtitle: 'NVIDIA認定資格への最短ルート',
  path: '/works/openusd-jissen-nyumon/',
  sampleCode: 'https://github.com/regonn/open_usd_regonn',
  // Amazon（アソシエイトリンク）。空にすると「準備中」と表示する
  amazonUrl: 'https://link.amazon/B00LmDQMD',
  // 英語版
  english: {
    title: 'Hands-On OpenUSD',
    amazonUrl: 'https://link.amazon/B06HnHo4x',
  },
};

export const DAILIA = {
  name: 'Dailia',
  tagline: '日常の記録を、あなたの AI エージェントと。',
  path: '/works/dailia/',
  site: 'https://dailia.dev/',
  appStore: 'https://apps.apple.com/jp/app/id6836611365',
  googlePlay: 'https://play.google.com/store/apps/details?id=llc.tisch.dailia',
};

export type Work = {
  kind: string;
  title: string;
  summary: string;
  href: string;
  links?: { label: string; url: string }[];
};

export const WORKS: Work[] = [
  {
    kind: '書籍',
    title: `『${OPENUSD_BOOK.title} ― ${OPENUSD_BOOK.subtitle}』`,
    summary: 'OpenUSD を序章から第24章まで、手を動かしながら学ぶ本です。章ごとの実習ファイルを GitHub で公開しています。',
    href: OPENUSD_BOOK.path,
    links: [
      { label: 'Amazon（日本語版）', url: OPENUSD_BOOK.amazonUrl },
      { label: `Amazon（英語版『${OPENUSD_BOOK.english.title}』）`, url: OPENUSD_BOOK.english.amazonUrl },
    ],
  },
  {
    kind: 'アプリ',
    title: 'Dailia（デイリア）',
    summary: '行った場所や一言メモなどの日常の記録をためて、自分の AI エージェントと共有するためのデータベースアプリです。iOS と Android で公開しています。',
    href: DAILIA.path,
    links: [
      { label: 'App Store', url: DAILIA.appStore },
      { label: 'Google Play', url: DAILIA.googlePlay },
      { label: '公式サイト', url: DAILIA.site },
    ],
  },
];

/** Amazon へのリンクがあるか（開示文を出すかどうか） */
export const hasAmazonLink = (urls: (string | undefined)[]) => urls.some((u) => u && /amazon/.test(u));
