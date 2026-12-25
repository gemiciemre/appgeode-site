type Picture = { image: string; alt: string };

type Quiz = { kind: 'quiz'; options: string[]; answer: number };
/** Stitch cells are [column, row] on an 18 × 14 fabric. */
type Stitch = { kind: 'stitch'; cells: [number, number][] };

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
  faq: { q: string; a: string }[];
  closing: { heading: string; image: string; note: string };
  support: { email: string; help: string; privacy: string; terms: string };
  /** Extra trademark line, if the app mentions another company. */
  trademark: string;
  home: { text: string; big: Picture; small: Picture };
  card: { image: string; background: string; color: string; text: string };
};
