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
  // TODO: アプリの紹介をここに追加する（例: { kind: 'アプリ', title: '...', summary: '...', href: '...' }）
];

/** Amazon へのリンクがあるか（開示文を出すかどうか） */
export const hasAmazonLink = (urls: (string | undefined)[]) => urls.some((u) => u && /amazon/.test(u));
