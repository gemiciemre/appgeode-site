type Picture = { image: string; alt: string };

type Quiz = { kind: 'quiz'; options: string[]; answer: number };
/** Stitch cells are [column, row] on a fabric of `grid` [columns, rows]. */
type Stitch = { kind: 'stitch'; grid: [number, number]; cells: [number, number][] };

/** Text fields named `heading` and `title` may contain <b> and <span>. */
export type App = {
  slug: string;
  name: string;
  /** Short class name that app-specific styles hang on. */
  key: string;
  icon: string;
  storeId: string;
  description: string;
  themeColor: string;
  logo: 'dark' | 'light';
  theme: Record<`--${string}`, string>;
  devices: ('iPhone' | 'iPad')[];
  hero: Picture & { title: string; heading: string; lead: string; requirement: string; /** With AVIF versions of the picture: how wide it is shown, and the width of the largest file. */
  hero: Picture & { title: string; heading: string; lead: string; requirement: string; sizes?: string;
  hero: Picture & { title: string; heading: string; lead: string; requirement: string; width?: number;
  hero: Picture & { title: string; heading: string; lead: string; requirement: string; fireflies: boolean };
  /** Left out when the app has its own interactive section instead. */
  story?: { heading: string; steps: { image: string; heading: string; text: string; crop: string; cropAlt: string }[] };
  tryIt: Picture & (Quiz | Stitch) & {
    /** true puts it above the story. */
    first: boolean;
    heading: string;
    prompt: string;
    after: string;
    right: string;
    wrong: string;
    then: string;
  };
  ways?: { heading: string; items: (Picture & { label: string })[] };
  free: string[];
  pro: string[];
  trial: string;
  /** Pictures on the Free and Pro cards. */
  planArt?: { free?: string; pro: string };
  faq: { q: string; a: string }[];
  closing: { heading: string; image: string; note: string };
  support: { email: string; help: string; privacy: string; terms: string };
  /** Extra trademark line, if the app mentions another company. */
  trademark: string;
  /** The panel on the home page: the app's own world, with its real screen in front. Without art it is the light gauge. */
  home: { text: string; art?: { image: string; width: number; sizes: string; alt: string; fireflies?: boolean; wide?: boolean }; screen: Picture; background: string; color: string; muted: string; button: string; buttonText: string };
  card: { image: string; background: string; color: string; text: string };
};
