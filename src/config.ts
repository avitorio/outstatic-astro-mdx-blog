/**
 * Site-wide settings. Edit the values below to make the blog your own.
 *
 * The public URL is not set here: it comes from `site` in astro.config.mjs,
 * which reads the SITE_URL environment variable (see .env.example).
 */
const name = 'Margin Notes';

export const SITE = {
  /** Shown in the header, footer, feeds and structured data. */
  name,
  /** `%s` is replaced with the page title. The home page uses `name` on its own. */
  titleTemplate: `%s | ${name}`,
  /** Short headline for the home page hero. */
  tagline: 'Ideas worth writing down.',
  /** Default meta description, also used for the RSS feed. */
  description:
    'A fast, accessible blog built with Astro and MDX. Posts live as Markdown in this repository and are edited with Outstatic.',
  /** Absolute site URL, from `site` in astro.config.mjs. */
  url: import.meta.env.SITE,
  /** Used for <html lang> and date formatting. */
  lang: 'en',
  /** Used for the og:locale tag. */
  locale: 'en_US',
  /** Fallback author for posts without one, and the author of the site itself. */
  author: {
    name: 'Alex Morgan',
    picture: '/images/avatar-alex-morgan.svg',
  },
  /** Social card image for pages without a cover image (1200×630). */
  defaultOgImage: '/images/og-default.png',
  /** Your X/Twitter handle including the @, or an empty string. */
  twitterHandle: '',
  /** Number of posts per page on /blog/. */
  postsPerPage: 9,
};

export const NAV_LINKS = [
  { href: '/blog/', label: 'Blog' },
  { href: '/tags/', label: 'Tags' },
  { href: '/about/', label: 'About' },
];

/** Shown in the footer. Icons: github, x, rss, or link for anything else. */
export const SOCIAL_LINKS: { href: string; label: string; icon: SocialIcon }[] = [
  { href: 'https://github.com/your-username', label: 'GitHub', icon: 'github' },
];

export type SocialIcon = 'github' | 'x' | 'rss' | 'link';

/**
 * Optional details for author pages, keyed by the author name used in post frontmatter.
 * Authors that are not listed here still get a page, just without a bio.
 */
export const AUTHORS: Record<string, { bio?: string; url?: string }> = {
  'Alex Morgan': {
    bio: 'Alex writes about publishing workflows and keeping a blog easy to maintain.',
  },
  'Sam Rivera': {
    bio: 'Sam covers MDX, front-end details and the parts of SEO that actually matter.',
  },
};
