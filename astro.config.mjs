// @ts-check
import { defineConfig } from 'astro/config';
import redirectStubs from './integrations/redirect-stubs.mjs';

export default defineConfig({
  site: 'https://blog.regonn.tokyo',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // クライアント側のJavaScriptは出さない（コードの色付けもビルド時に済ませる）
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      // 旧記事のコードブロックで使われている言語名を、Shiki が知っている名前に寄せる
      langAlias: { postgresql: 'sql', irb: 'ruby', 'shell-session': 'console', config: 'ini', train: 'text', jbuilder: 'ruby' },
    },
  },
  integrations: [redirectStubs()],
});
