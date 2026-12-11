/**
 * MDX components for posts.
 *
 * They are passed to every post through `<Content components={mdxComponents} />`,
 * so they work without an import. You can also import them explicitly at the top
 * of a post, which keeps the file self-describing in Outstatic's MDX block:
 *
 *   import { Callout, Steps, Step } from '@/components/mdx';
 */
import Badge from './Badge.astro';
import Callout from './Callout.astro';
import Figure from './Figure.astro';
import LinkCard from './LinkCard.astro';
import PullQuote from './PullQuote.astro';
import Step from './Step.astro';
import Steps from './Steps.astro';
import Tab from './Tab.astro';
import Tabs from './Tabs.astro';

export { Badge, Callout, Figure, LinkCard, PullQuote, Step, Steps, Tab, Tabs };

export const mdxComponents = { Badge, Callout, Figure, LinkCard, PullQuote, Step, Steps, Tab, Tabs };
