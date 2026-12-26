import type { App } from '../types.ts';

export default {
  slug: "wrenstitch",
  name: "Wrenstitch",
  key: "wre",
  icon: "icon-wren",
  storeId: "6843690488",
  description: "Wrenstitch makes cross-stitch patterns on iPhone and iPad. Draw one, or start from a photo, then stitch it color by color.",
  themeColor: "#D9CFBF",
  logo: "light",
  theme: {
    "--hs": "#D9CFBF",
    "--hb": "#D9CFBF",
    "--hf": "#161616",
    "--hm": "#2F2B24",
    "--ab": "#E9E5DC",
    "--ag": "#F8F6F0",
    "--af": "#161616",
    "--am": "#55524C",
    "--bb": "#FBFAF8",
    "--bf": "#161616",
    "--bm": "#5C5953",
    "--bc": "#EFE8DB",
    "--cb": "#AE1C38",
    "--cs": "#7E1229",
    "--ck": "#FFF6EC",
    "--ckf": "#8E1530",
    "--cf": "#FFF6EC",
    "--cm": "#F8DAD6",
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
    image: "wre-table",
    sizes: "max(100vw,160vh)",
    width: 4200,
    alt: "A wren on a branch, cross-stitched in a wooden hoop, on sunlit linen with skeins of thread around it",
    fireflies: false
  },
  story: {
    heading: "Follow one wren.",
    steps: [
      {
        image: "wre-1",
        heading: "It starts as a drawing.",
        text: "Or as a photo of your cat.",
        crop: "wre-p1",
        cropAlt: "The wren in the editor, drawn on a grid of 67 by 64 squares"
      },
      {
        image: "wre-4",
        heading: "Then, one color at a time.",
        text: "Its stitches stand out. The rest can wait.",
        crop: "wre-p2",
        cropAlt: "The same wren in stitch mode, 84 percent stitched, with the next color ready"
      },
      {
        image: "wre-5",
        heading: "Until it is finished.",
        text: "And it moves to a shelf of its own.",
        crop: "wre-p3",
        cropAlt: "The shelf of finished pieces, with the wren waiting for its finish"
      }
    ]
  },
  tryIt: {
    kind: "stitch",
    first: false,
    heading: "This branch is missing its berries.",
    prompt: "Drag over the red marks to stitch them.",
    image: "wre-d0",
    alt: "A close-up of a cross-stitched branch with leaves and two empty spaces between them",
    after: "wre-d1",
    right: "There. Berries.",
    wrong: "",
    then: "You just did 42 stitches. What will the next ones become?",
    grid: [32, 18],
    cells: [
      [25, 5], [26, 5], [27, 5], [24, 6], [25, 6], [26, 6], [27, 6], [28, 6],
      [24, 7], [25, 7], [26, 7], [27, 7], [28, 7], [24, 8], [25, 8], [26, 8],
      [27, 8], [28, 8], [25, 9], [26, 9], [27, 9], [13, 11], [14, 11], [15, 11],
      [12, 12], [13, 12], [14, 12], [15, 12], [16, 12], [12, 13], [13, 13], [14, 13],
      [15, 13], [16, 13], [12, 14], [13, 14], [14, 14], [15, 14], [16, 14], [13, 15],
      [14, 15], [15, 15]
    ]
  },
  ways: {
    heading: "Start with whatever you have.",
    items: [
      {
        image: "wre-b-blank",
        label: "An idea",
        alt: "An empty hoop, a needle and eight colors of thread"
      },
      {
        image: "wre-b-photo",
        label: "A photo",
        alt: "A photo of a sleeping cat next to the same cat in cross-stitch"
      },
      {
        image: "wre-b-pixel",
        label: "Pixel art",
        alt: "A mushroom colored on grid paper next to the same mushroom in cross-stitch"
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
  planArt: { pro: "wre-pro" },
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
    image: "wre-first",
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
    art: {
      image: "wre-table",
      width: 4200,
      sizes: "(max-width:860px) 180vw, max(112vw,150vh)",
      alt: "The same wren, cross-stitched in a wooden hoop on sunlit linen",
      wide: true
    },
    screen: {
      image: "wre-p1",
      alt: "A wren drawn on a grid of squares in the Wrenstitch editor"
    },
    background: "#D9CFBF",
    color: "#161616",
    muted: "#231F19",
    button: "#161616",
    buttonText: "#F2F0EB"
  },
  card: {
    image: "wre-5",
    background: "radial-gradient(circle at 50% 40%,#FFFFFF,#F3EFE6 95%)",
    color: "#161616",
    text: "For anyone with a needle and an idea."
  }
} satisfies App;
