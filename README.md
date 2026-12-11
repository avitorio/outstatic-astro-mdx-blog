# Outstatic Astro MDX Blog

A clean, fast blog starter built with [Astro](https://astro.build) and MDX, with content managed by [Outstatic](https://outstatic.com).

Outstatic is a Git-based CMS: posts are Markdown/MDX files saved in your GitHub repository, with no database. The hosted dashboard at [outstatic.com](https://outstatic.com) edits Markdown and MDX in any GitHub repository, and this Astro starter is ready to connect to it.

## Features

- **Astro 7, static output.** Every page is prebuilt HTML. There is no client-side framework, only a few small vanilla scripts.
- **Outstatic-ready content.** Posts, collections, custom fields and media settings live in `outstatic/`, in the layout the dashboard expects.
- **Typed content collection.** `src/content.config.ts` validates every post's frontmatter at build time.
- **Drafts stay private.** Posts with `status: "draft"` are excluded from every page, the RSS feed and the sitemap.
- **MDX components.** Callout, Steps, Tabs, Figure, PullQuote, LinkCard and Badge, plus code blocks with file names and copy buttons.
- **Pages.** Home (hero, featured post, recent posts, tags), paginated blog index, post pages (table of contents, reading time, previous/next, related posts), tag pages, author pages, about page and a 404 page.
- **SEO.** Title template, meta descriptions, canonical URLs, Open Graph and Twitter cards, JSON-LD (`BlogPosting`, `WebSite`, `Blog`), RSS feed, sitemap and robots.txt.
- **Design.** Editorial typography with self-hosted fonts, light and dark mode (follows the system, with a saved toggle and no flash), Tailwind CSS v4 and the typography plugin.
- **Accessible.** Skip link, landmarks, visible focus states, keyboard-friendly tabs, `prefers-reduced-motion` support, and features that still work without JavaScript.

## Use this template

Click **Use this template** at the top of the [GitHub repository](https://github.com/avitorio/outstatic-astro-mdx-blog) to create your own copy.

Or clone it and start a fresh history:

```bash
git clone https://github.com/avitorio/outstatic-astro-mdx-blog.git my-blog
cd my-blog
rm -rf .git
git init
```

Then push it to a new GitHub repository. Outstatic edits content in a GitHub repository, so your copy needs to be on GitHub to connect it.

## Connect to Outstatic

1. Sign in at [outstatic.com](https://outstatic.com) and select a workspace.
2. Click **New Project** and choose **Connect a repository**.
3. Select the GitHub account and the repository you created. The project initially uses the repository's default branch.
4. If the blog lives in a subfolder of a monorepo, set that folder (optional).
5. Create the project, then open it to manage your content.

See the [Outstatic documentation](https://outstatic.com/docs) for more.

The repository already contains everything the dashboard reads:

| File | Purpose |
| --- | --- |
| `outstatic/config.json` | Media settings: uploads go to `public/images/` and are referenced as `/images/...`. `mdExtension` is set to `mdx`. |
| `outstatic/content/collections.json` | The collections. This starter has one, **Posts**, stored in `outstatic/content/posts`. |
| `outstatic/content/posts/schema.json` | Custom fields for posts: `description`, `seoTitle`, `tags` (with the list of available tags) and `coverImage`. |
| `outstatic/content/posts/*.mdx` | The posts. Frontmatter holds the title, status, date, tags, author, slug and custom fields. |
| `outstatic/content/metadata.json` | An index of all documents and their frontmatter, maintained by Outstatic. The site itself doesn't read it. |

**Self-hosting the dashboard (optional).** You can also run the Outstatic dashboard yourself instead of using the hosted one. See [Other frameworks](https://outstatic.com/docs/using-outstatic-for-markdown-content) in the Outstatic docs.

## Run locally

You need Node.js 22.23.4 or newer, the minimum for Astro 7 (see `engines` in `package.json`). `.nvmrc` pins Node 24, so with nvm you can run `nvm use`.

```bash
npm install
npm run dev       # start the dev server at http://localhost:4321
npm run build     # build the static site into dist/
npm run preview   # serve the built site locally
```

When you edit posts in the Outstatic dashboard, the changes are committed to your GitHub repository. Run `git pull` to get them locally.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run check` | Type-check `.astro` and `.ts` files with `astro check` |
| `npm run metadata` | Regenerate `outstatic/content/metadata.json` (optional, see below) |
| `npm run images` | Re-render the sample SVG artwork to JPG/PNG (only needed if you edit those SVGs) |

## Configure

### Site settings

Edit `src/config.ts`:

- `SITE`: name, title template, tagline, description, language, default author, default social image and posts per page.
- `NAV_LINKS`: header and footer navigation.
- `SOCIAL_LINKS`: footer links. The GitHub link is a placeholder to replace.
- `AUTHORS`: optional bios and website links for author pages, keyed by the author name used in post frontmatter.

Colors and fonts live in `src/styles/global.css`. Change `--accent` there to re-theme the whole site.

### Site URL

Canonical URLs, Open Graph images, the RSS feed, the sitemap and robots.txt need your public URL. Set the `SITE_URL` environment variable, without a trailing slash:

- **Locally:** copy `.env.example` to `.env` and edit it.
- **In production:** set `SITE_URL` in your host's environment variable settings.

If it isn't set, the site falls back to `https://example.com`.

### Media

Images go in `public/images/` and are served from `/images/...`, the same paths `outstatic/config.json` gives Outstatic for uploads. Cover images work best at 1200×630 in JPG or PNG, because they double as social preview images, and many networks don't show SVG previews.

The sample covers are hand-made SVGs in `public/images/` with JPG versions generated by `npm run images`. `og-default.png` is the fallback social image for pages without a cover.

### Fields and tags

Custom fields for posts are defined in `outstatic/content/posts/schema.json`. You can manage fields and tags from the Outstatic dashboard, or edit the file directly. Available field types are String, Text, Rich Text, Number, Select, Tags, Boolean, Date, Image, Object and Array. A field's id is camelCase and becomes a frontmatter key.

To add a tag by hand, add an entry to `properties.tags.values`:

```json
{ "value": "design", "label": "Design" }
```

The `value` is used in URLs (`/tags/design/`), so keep it lowercase with hyphens. The `label` is what readers see.

When you add a new field, also add it to the schema in `src/content.config.ts` if you want to use it in the site. Fields that aren't in that schema are ignored by the site.

### Drafts and URLs

- `status: "published"` posts are built; `status: "draft"` posts are not. The filter lives in `getPublishedPosts()` in `src/lib/posts.ts`.
- A post's URL comes from its `slug` frontmatter field: `/blog/<slug>/`.
- Author pages use a slug made from the author's name: `/authors/alex-morgan/`.

## Writing MDX

Posts are MDX, so they can use components from `src/components/mdx/`. They are passed to every post, so they work without an import. You can also import them explicitly at the top of a post:

```mdx
import { Callout, Steps, Step } from '@/components/mdx';

<Callout type="tip" title="Optional title">
Markdown content.
</Callout>
```

Outstatic's [MDX block](https://outstatic.com/docs/editing-modeling/mdx-block) keeps raw `import` lines and JSX exactly as written, so posts that use components can be edited in the dashboard.

| Component | Usage |
| --- | --- |
| `Callout` | `<Callout type="info \| tip \| warning \| danger" title="…">…</Callout>` |
| `Steps` / `Step` | `<Steps><Step title="…">…</Step></Steps>` |
| `Tabs` / `Tab` | `<Tabs label="…"><Tab label="…">…</Tab></Tabs>` (keyboard accessible; without JavaScript every panel is shown) |
| `Figure` | `<Figure src="/images/…" alt="…" caption="…" />` |
| `PullQuote` | `<PullQuote cite="…">…</PullQuote>` |
| `LinkCard` | `<LinkCard href="…" title="…" description="…" />` |
| `Badge` | `<Badge variant="neutral \| accent \| success \| warning \| danger">…</Badge>` |

Leave a blank line after an opening tag and before its closing tag when the content is Markdown, such as paragraphs, lists or code fences.

Code fences are highlighted with Shiki in light and dark themes, and every block gets a copy button. Add a file name with `title`:

````md
```ts title="src/config.ts"
export const SITE = { name: 'My Blog' };
```
````

The sample post [Writing rich posts with MDX components](outstatic/content/posts/writing-rich-posts-with-mdx-components.mdx) uses all of them.

## Metadata (optional)

`outstatic/content/metadata.json` is an index Outstatic maintains when you save in the dashboard. If you add or edit posts outside the dashboard, you can bring it up to date with the dashboard's **Rebuild metadata**, or locally:

```bash
npm run metadata             # regenerate metadata.json
npm run metadata -- --check  # exit with an error if it is out of date
```

`scripts/rebuild-metadata.mjs` has no dependencies and writes the same format as a full rebuild in the dashboard. Running it twice changes nothing. The site doesn't read this file, so the step is optional.

## Deploy

The site builds to static files, so it can be hosted anywhere that serves HTML:

```bash
npm run build   # output in dist/
```

Wherever you deploy, set the `SITE_URL` environment variable to your public URL, and make sure the build uses Node.js 22.23.4 or newer.

- **Vercel:** import the repository. Build command `npm run build`, output directory `dist`. Add `SITE_URL` under environment variables.
- **Netlify:** import the repository. Build command `npm run build`, publish directory `dist`. Add `SITE_URL` under environment variables.
- **Cloudflare Pages:** connect the repository. Build command `npm run build`, build output directory `dist`. Add `SITE_URL` as an environment variable.

If your host builds from the repository, each save in Outstatic is a new commit, which starts a new deploy.

A GitHub Actions workflow (`.github/workflows/build.yml`) runs `npm ci` and `npm run build` on pushes to `main` and on pull requests.

## Project structure

```text
.
├── .github/workflows/build.yml   # CI: install and build
├── outstatic/
│   ├── config.json               # Outstatic media settings
│   └── content/
│       ├── collections.json      # collections (Posts)
│       ├── metadata.json         # document index maintained by Outstatic
│       └── posts/
│           ├── schema.json       # custom fields and tag list
│           └── *.mdx             # posts
├── public/
│   ├── favicon.svg
│   └── images/                   # covers, avatars, uploads (served at /images/)
├── scripts/
│   ├── rebuild-metadata.mjs      # optional: regenerate metadata.json
│   └── render-images.mjs         # optional: SVG artwork -> JPG/PNG
├── src/
│   ├── components/
│   │   ├── mdx/                  # MDX components + index.ts
│   │   ├── BaseHead.astro        # <head>: SEO, social cards, JSON-LD, theme script
│   │   └── …                     # header, footer, cards, table of contents…
│   ├── layouts/BaseLayout.astro
│   ├── lib/
│   │   ├── posts.ts              # published posts, tags, authors, related posts
│   │   └── shiki-code-block.ts   # code block titles and copy buttons
│   ├── pages/
│   │   ├── index.astro           # home
│   │   ├── about.astro
│   │   ├── 404.astro
│   │   ├── blog/[...page].astro  # /blog/, /blog/2/, …
│   │   ├── blog/[slug].astro     # /blog/<slug>/
│   │   ├── tags/                 # /tags/ and /tags/<tag>/
│   │   ├── authors/[author].astro
│   │   ├── rss.xml.ts
│   │   └── robots.txt.ts
│   ├── styles/global.css         # Tailwind, design tokens, component styles
│   ├── config.ts                 # site settings
│   └── content.config.ts         # posts collection and frontmatter schema
├── astro.config.mjs
├── .env.example
└── package.json
```

## License

[MIT](LICENSE)
