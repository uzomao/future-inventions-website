// The latest Instagram posts, through Behold (behold.so). Manage the connection in the Behold account.
// The feed address is not a secret. If the feed cannot be read, the home page shows its placeholder boxes.
import { perRequest } from './request.js';

const FEED = 'https://feeds.behold.so/i1wLzB6qitGaex9RJag4';

async function load() {
  try {
    const response = await fetch(FEED, { signal: AbortSignal.timeout(3000) });
    if (!response.ok) return [];
    const { posts = [] } = await response.json();
    return posts.flatMap((post) => {
      const image = post.sizes?.medium?.mediaUrl;
      if (!image || !/^https:\/\/(www\.)?instagram\.com\//.test(post.permalink || '')) return [];
      const caption = (post.prunedCaption || post.caption || '').split('\n')[0].trim();
      return [{ image, link: post.permalink, alt: 'Instagram post' + (caption ? ': ' + caption.slice(0, 120) : '') }];
    }).slice(0, 6);
  } catch {
    return [];
  }
}

export const getInstagram = perRequest(load);
