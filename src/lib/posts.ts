import { getCollection, type CollectionEntry } from 'astro:content';
import { AUTHORS, SITE } from '@/config';

export type Post = CollectionEntry<'posts'>;

export interface Tag {
  label: string;
  value: string;
  slug: string;
  count: number;
}

export interface Author {
  name: string;
  picture: string;
  slug: string;
  bio?: string;
  url?: string;
}

/** Lowercase, ASCII, hyphen-separated: "Sam Rivera" -> "sam-rivera". */
export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Every published post, newest first. Drafts (`status: "draft"`) never leave this
 * function, so they are excluded from all pages, the RSS feed and the sitemap.
 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => data.status === 'published');
  return posts.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export const postUrl = (post: Post) => `/blog/${post.id}/`;
export const tagUrl = (tag: { value: string }) => `/tags/${slugify(tag.value)}/`;
export const authorUrl = (author: { name: string }) => `/authors/${slugify(author.name)}/`;

/** The title used for <title> and social cards: the optional seoTitle wins. */
export const seoTitle = (post: Post) => post.data.seoTitle?.trim() || post.data.title;

/** Cover image path or URL, or undefined when the post has none. */
export const coverImage = (post: Post) => post.data.coverImage?.trim() || undefined;

export function getAuthor(post: Post): Author {
  const name = post.data.author?.name?.trim() || SITE.author.name;
  const picture =
    post.data.author?.picture?.trim() ||
    (name === SITE.author.name ? SITE.author.picture : '/images/avatar-default.svg');
  return { name, picture, slug: slugify(name), ...AUTHORS[name] };
}

/** All authors with at least one published post, most prolific first. */
export function getAuthors(posts: Post[]): (Author & { count: number })[] {
  const authors = new Map<string, Author & { count: number }>();
  for (const post of posts) {
    const author = getAuthor(post);
    const existing = authors.get(author.slug);
    if (existing) existing.count += 1;
    else authors.set(author.slug, { ...author, count: 1 });
  }
  return [...authors.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** All tags used by the given posts with their post counts, most used first. */
export function getTags(posts: Post[]): Tag[] {
  const tags = new Map<string, Tag>();
  for (const post of posts) {
    for (const { label, value } of post.data.tags) {
      const slug = slugify(value);
      const existing = tags.get(slug);
      if (existing) existing.count += 1;
      else tags.set(slug, { label, value, slug, count: 1 });
    }
  }
  return [...tags.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/** Posts that share the most tags with `post`, newest first on ties. */
export function getRelatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const tags = new Set(post.data.tags.map((tag) => slugify(tag.value)));
  return posts
    .filter((other) => other.id !== post.id)
    .map((other) => ({
      other,
      score: other.data.tags.filter((tag) => tags.has(slugify(tag.value))).length,
    }))
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || b.other.data.publishedAt.valueOf() - a.other.data.publishedAt.valueOf(),
    )
    .slice(0, limit)
    .map(({ other }) => other);
}

/** Estimated reading time in minutes, ignoring MDX imports, JSX tags and code blocks. */
export function readingTime(body = ''): number {
  const text = body
    .replace(/^(import|export)\s.*$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[#>*_`|[\]()!-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** Absolute URL for a path or URL, resolved against the configured site. */
export function absoluteUrl(pathOrUrl: string, site: URL | undefined): string {
  return new URL(pathOrUrl, site ?? SITE.url).href;
}
