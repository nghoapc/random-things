import rss from '@astrojs/rss';
import { SITE } from '../consts';
import { getPosts, postUrl } from '../utils';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    customData: '<language>vi</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: postUrl(post),
      categories: post.data.tags,
    })),
  });
}
