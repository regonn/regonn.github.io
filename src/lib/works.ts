// 「作ったもの」に載せるもの。アプリなどはここに足していく
export const OPENUSD_BOOK = {
  title: 'OpenUSD実践入門',
  subtitle: 'NVIDIA認定資格への最短ルート',
  path: '/works/openusd-jissen-nyumon/',
  sampleCode: 'https://github.com/regonn/open_usd_regonn',
  // TODO: Amazon の商品ページのURLを入れる（空のあいだは「準備中」と表示）
  amazonUrl: '',
};

export const WORKS = [
  {
    kind: '書籍',
    title: `『${OPENUSD_BOOK.title} ― ${OPENUSD_BOOK.subtitle}』`,
    summary: 'OpenUSD を序章から第24章まで、手を動かしながら学ぶ本です。章ごとの実習ファイルを GitHub で公開しています。',
    href: OPENUSD_BOOK.path,
  },
  // TODO: アプリの紹介をここに追加する（例: { kind: 'アプリ', title: '...', summary: '...', href: '...' }）
];
