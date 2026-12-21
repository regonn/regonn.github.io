import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 記事。ファイルの場所がそのままURLになる（posts/<フォルダ>/<名前>.md → /<フォルダ>/<名前>/）
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lastmod: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    description: z.string().default(''),
    image: z.string().optional(),
    youtube: z.string().optional(),
    // 一覧・フィード・サイトマップに出さない（URLは残す）
    unlisted: z.boolean().default(false),
    draft: z.boolean().default(false),
    // 旧URL。ビルド時にリダイレクト用のHTMLを書き出す
    aliases: z.array(z.string()).default([]),
  }),
});

// 固定ページ（About・読んだ本）
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
  }),
});

export const collections = { posts, pages };
