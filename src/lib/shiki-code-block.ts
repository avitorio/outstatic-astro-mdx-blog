import type { ShikiConfig } from 'astro';

type ShikiTransformer = NonNullable<ShikiConfig['transformers']>[number];
type HastRoot = Parameters<NonNullable<ShikiTransformer['root']>>[0];
type HastElement = Extract<HastRoot['children'][number], { type: 'element' }>;
type HastChild = HastElement['children'][number];

const LANGUAGE_LABELS: Record<string, string> = {
  astro: 'Astro',
  bash: 'Terminal',
  css: 'CSS',
  html: 'HTML',
  js: 'JavaScript',
  javascript: 'JavaScript',
  json: 'JSON',
  jsx: 'JSX',
  md: 'Markdown',
  mdx: 'MDX',
  plaintext: 'Text',
  sh: 'Terminal',
  shell: 'Terminal',
  text: 'Text',
  ts: 'TypeScript',
  tsx: 'TSX',
  typescript: 'TypeScript',
  yaml: 'YAML',
  yml: 'YAML',
};

/** Reads `title="src/config.ts"` (or `file=`/`filename=`) from a code fence's meta string. */
export function titleFromMeta(meta = ''): string | undefined {
  const match = meta.match(/(?:^|\s)(?:title|file|filename)=(?:"([^"]*)"|'([^']*)'|(\S+))/);
  return match?.[1] ?? match?.[2] ?? match?.[3];
}

function el(tagName: string, properties: HastElement['properties'], children: HastChild[] = []): HastElement {
  return { type: 'element', tagName, properties, children };
}

const text = (value: string): HastChild => ({ type: 'text', value });

/**
 * Wraps every highlighted code fence in a small frame with a header that shows the
 * file name (from ```ts title="file.ts") or the language, plus a copy button.
 * The button stays hidden until `CodeBlockScript.astro` enables it, so nothing breaks without JavaScript.
 */
export function codeBlock(): ShikiTransformer {
  return {
    name: 'blog:code-block',
    root(root) {
      const pre = root.children.find(
        (node): node is HastElement => node.type === 'element' && node.tagName === 'pre',
      );
      if (!pre) return;

      const meta = this.options.meta?.__raw;
      const title = titleFromMeta(typeof meta === 'string' ? meta : undefined);
      const lang = this.options.lang ?? 'plaintext';
      const label = title ?? LANGUAGE_LABELS[lang] ?? lang.toUpperCase();

      const header = el('div', { className: ['code-block__header'] }, [
        el('span', { className: [title ? 'code-block__title' : 'code-block__lang'] }, [text(label)]),
        el(
          'button',
          {
            type: 'button',
            className: ['code-block__copy'],
            dataCopyCode: '',
            ariaLabel: title ? `Copy ${title}` : 'Copy code',
            hidden: true,
          },
          [text('Copy')],
        ),
      ]);

      root.children = [
        el('div', { className: ['code-block', 'not-prose'], dataLanguage: lang }, [header, pre]),
      ];
    },
  };
}
