import type { App } from '../types.ts';

export default {
  slug: "wrenstitch",
  name: "Wrenstitch",
  key: "wre",
  icon: "icon-wren",
  storeId: "6843690488",
  description: "Wrenstitch makes cross-stitch patterns on iPhone and iPad. Draw one, or start from a photo, then stitch it color by color.",
  themeColor: "#E9E5DC",
  logo: "light",
  theme: {
    "--hs": "#E9E5DC",
    "--hb": "radial-gradient(60vw 52vw at 70% 46%,#F6F3EC,#E9E5DC 60%,#E0DBD0 100%)",
    "--hf": "#161616",
    "--hm": "#55524C",
    "--ab": "#E9E5DC",
    "--ag": "#F8F6F0",
    "--af": "#161616",
    "--am": "#55524C",
    "--bb": "#FBFAF8",
    "--bf": "#161616",
    "--bm": "#5C5953",
    "--bc": "#EFEDE8",
    "--cb": "#161616",
    "--cs": "#161616",
    "--ck": "#F2F0EB",
    "--ckf": "#161616",
    "--cf": "#F2F0EB",
    "--cm": "#B9B5AD",
    "--k": "#161616",
    "--kf": "#F2F0EB",
    "--bk": "#161616",
    "--bkf": "#F2F0EB",
    "--hl": "#C3203E",
    "--br": "99px",
    "--sh": "#4a3a2255"
  },
  devices: [
    "iPhone",
    "iPad"
  ],
  hero: {
    title: "Wrenstitch",
    heading: "Make your own <span style=\"white-space:nowrap\">cross-stitch</span> patterns.",
    lead: "From a drawing, a photo or a few pixels. Then follow it, stitch by stitch.",
    requirement: "Free up to 100 × 100. For iPhone and iPad, iOS and iPadOS 18 or later.",
    image: "wre-hero",
    alt: "A wren on a branch, cross-stitched in a wooden hoop, with skeins of thread around it",
    fireflies: false
  },
  story: {
    heading: "Follow one wren.",
    steps: [
      {
        image: "wre-1",
        heading: "It starts as a drawing.",
        text: "Or as a photo of your cat.",
        crop: "wre-s1",
        cropAlt: "Three levels of detail for a photo of a cat"
      },
      {
        image: "wre-4",
        heading: "Then, one color at a time.",
        text: "Its stitches stand out. The rest can wait.",
        crop: "wre-s4",
        cropAlt: "Thread 3853 done, with a button for the next color"
      },
      {
        image: "wre-5",
        heading: "Until it is finished.",
        text: "And it moves to a shelf of its own.",
        crop: "wre-s5",
        cropAlt: "Two finished pieces, one in a hoop and one in a frame"
      }
    ]
  },
  tryIt: {
    kind: "stitch",
    first: false,
    heading: "This branch is missing its berries.",
    prompt: "Drag over the red marks to stitch them.",
    image: "wre-t0",
    alt: "A close-up of a cross-stitched branch with a leaf and an empty space",
    after: "wre-t1",
    right: "There. Berries.",
    wrong: "",
    then: "You just did 36 stitches. What will the next ones become?",
    cells: [
      [5, 6],
      [6, 6],
      [4, 7],
      [5, 7],
      [6, 7],
      [7, 7],
      [4, 8],
      [5, 8],
      [6, 8],
      [7, 8],
      [9, 8],
      [10, 8],
      [5, 9],
      [6, 9],
      [8, 9],
      [9, 9],
      [10, 9],
      [11, 9],
      [5, 10],
      [6, 10],
      [8, 10],
      [9, 10],
      [10, 10],
      [11, 10],
      [4, 11],
      [5, 11],
      [6, 11],
      [7, 11],
      [9, 11],
      [10, 11],
      [4, 12],
      [5, 12],
      [6, 12],
      [7, 12],
      [5, 13],
      [6, 13]
    ]
  },
  ways: {
    heading: "Start with whatever you have.",
    items: [
      {
        image: "wre-g1",
        label: "An idea",
        alt: "A blue tit drawn on the grid"
      },
      {
        image: "wre-g2",
        label: "A photo",
        alt: "A photo of a cat turned into stitches"
      },
      {
        image: "wre-g3",
        label: "Pixel art",
        alt: "A pixel-art mushroom turned into stitches"
      },
      {
        image: "wre-g4",
        label: "A thread box",
        alt: "The thread list of a pattern"
      }
    ]
  },
  free: [
    "Every tool, view and export",
    "Patterns up to 100 × 100",
    "Stitch mode and iCloud"
  ],
  pro: [
    "Larger patterns",
    "A cover page and your name on PDFs",
    "Yearly, or pay once and keep it"
  ],
  trial: "The yearly plan starts with 14 days free.",
  faq: [
    {
      q: "What happens to my patterns if Pro ends?",
      a: "They stay yours. Patterns up to 100 × 100 work as before. Larger ones still open, show and export; changing them needs Pro again."
    },
    {
      q: "Do my photos leave my device?",
      a: "No. The photo becomes a pattern on your iPhone or iPad. It is not uploaded, and Wrenstitch does not keep it. There is no account, no ads and no tracking either."
    },
    {
      q: "Does it work on both iPhone and iPad?",
      a: "Yes, and one purchase covers both when they use the same Apple Account. Patterns move between them through iCloud Drive."
    }
  ],
  closing: {
    heading: "What will you stitch first?",
    image: "wre-row",
    note: "Free up to 100 × 100. No account."
  },
  support: {
    email: "support@appgeode.com",
    help: "/wrenstitch/support/",
    privacy: "/wrenstitch/privacy/",
    terms: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
  },
  trademark: "DMC is a trademark of its owner. Wrenstitch is not affiliated with or endorsed by DMC.",
  home: {
    text: "Draw a cross-stitch pattern, or start from a photo or pixel art, and print it as a chart.",
    big: {
      image: "wre-a",
      alt: "A sleeping ginger cat, half stitched"
    },
    small: {
      image: "wre-b",
      alt: "Pixel art of a mushroom turned into stitches"
    }
  },
  card: {
    image: "wre-5",
    background: "radial-gradient(circle at 50% 40%,#FFFFFF,#F3EFE6 95%)",
    color: "#161616",
    text: "For anyone with a needle and an idea."
  }
} satisfies App;
