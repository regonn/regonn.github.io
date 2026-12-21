import { getListedPosts } from '../../lib/posts';
import { feed } from '../../lib/feed';
import { SITE } from '../../lib/site';

// 旧サイト（Hugo）にあったフィードのURLを残す。中身はサイト全体のフィードと同じ
export const GET = async () => feed(SITE.title, await getListedPosts());
