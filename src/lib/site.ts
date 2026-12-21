// サイト全体の設定
export const SITE = {
  url: 'https://blog.regonn.tokyo',
  title: 'そこのけそこのけゆとりが通る',
  description: 'regonn（れごん）のブログ。データサイエンス、プログラミング、OpenUSD、作ったものの紹介。',
  author: 'regonn',
  publisher: 'Haizine Lab.',
  avatar: '/img/avatar.png',
  twitter: 'regonn_haizine',
  github: 'regonn',
  // Google AdSense の自動広告。空文字にすると広告コードを出さない
  adsenseClient: 'ca-pub-2988052208509124',
  // Pinterest のドメイン確認（旧サイトから引き継ぎ）
  pinterestVerify: '3d4df98d17f43ed0d9aa678f0709f162',
  pageSize: 6,
};

export const absUrl = (path: string) => new URL(path, SITE.url).toString();
