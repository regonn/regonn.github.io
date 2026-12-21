import { getListedPosts } from '../../lib/posts';
import { feed } from '../../lib/feed';
import { SITE } from '../../lib/site';

export const GET = async () => feed(SITE.title, await getListedPosts());
