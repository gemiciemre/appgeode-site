import type { App } from '../types.ts';

export default {
  slug: "inventally",
  name: "InvenTally",
  key: "inv",
  icon: "icon-inv",
  storeId: "6753646847",
  description: "InvenTally keeps count of your stock. Scan a barcode, change the number, and hear about it before you run out.",
  themeColor: "#2B4FDB",
  logo: "dark",
  theme: {
    "--hs": "#2B4FDB",
    "--hb": "radial-gradient(70vw 60vw at 78% 34%,#3F62EA,#2F55E4 52%,#2546CC 100%)",
    "--hf": "#FFFFFF",
    "--hm": "#F2F4FF",
    "--ab": "#EFEDE8",
    "--ag": "#FFFFFF",
    "--af": "#151515",
    "--am": "#5C5953",
    "--bb": "#FFFFFF",
    "--bf": "#151515",
    "--bm": "#5C5953",
    "--bc": "#EFEDE8",
    "--cs": "#2546CC",
    "--cb": "radial-gradient(60vw 32vw at 50% 62%,#3B5FE8,#2F55E4 50%,#2546CC 100%)",
    "--cf": "#FFFFFF",
    "--cm": "#F2F4FF",
    "--k": "#FFFFFF",
    "--kf": "#1F3FBF",
    "--bk": "#151515",
    "--bkf": "#FFFFFF",
    "--pb": "linear-gradient(#3A3631,#1C1B19 45%,#121110)",
    "--pf": "#F3F1EC",
    "--hl": "#2F55E4",
    "--br": "99px",
    "--sh": "#4a3f2a3d"
  },
  devices: [
    "iPhone"
  ],
  hero: {
    title: "<span>Inven<b>Tally</b></span>",
    heading: "Know what <b>you have.</b>",
    lead: "Scan it, count it, and hear about it before it runs out. For homes and small businesses.",
    requirement: "Free for up to 50 products. For iPhone with iOS 18 or later.",
    image: "inv-hero",
    alt: "A storage shelf with boxes, paper cups, coffee, tea and clothes",
    fireflies: false
  },
  tryIt: {
    kind: "quiz",
    first: true,
    heading: "How many cups <b>are on this shelf?</b>",
    prompt: "Take a guess. No counting.",
    image: "inv-1",
    alt: "Four stacks of blue paper cups on a wooden shelf",
    after: "",
    right: "39. Good eye.",
    wrong: "It is 39.",
    then: "One stack is a cup short. Now imagine the whole stockroom.",
    options: [
      "29",
      "39",
      "49"
    ],
    answer: 1
  },
  free: [
    "Up to 50 products",
    "Scanning and stock alerts",
    "Import from Excel or CSV"
  ],
  pro: [
    "Unlimited products",
    "Your whole team on one count",
    "Reports and advanced analytics"
  ],
  trial: "Pro starts with a 7-day free trial.",
  faq: [
    {
      q: "Can I use it with my team?",
      a: "Yes, with Pro. The owner invites people by email and gives each a role: Admin, Editor, Stock Manager or Viewer."
    },
    {
      q: "How do I bring my list from Excel?",
      a: "In the app, open Activities, then Import Data, and pick an .xlsx, .csv or .tsv file. Column headers are matched automatically and you can change the matches."
    },
    {
      q: "Where is my data kept?",
      a: "In your account, on secure cloud servers, and it travels over an encrypted connection. You can delete your account and everything in it from the app at any time."
    }
  ],
  closing: {
    heading: "What is running <b>low today?</b>",
    image: "inv-row",
    note: "Free for up to 50 products."
  },
  support: {
    email: "support@inventally.app",
    help: "https://inventally.app/en/support",
    privacy: "https://inventally.app/en/privacy",
    terms: "https://inventally.app/en/terms"
  },
  trademark: "",
  home: {
    text: "Scan a barcode, update the count, and hear about it before you run out. For homes and small businesses.",
    big: {
      image: "inv-a",
      alt: "Stock health at 68 out of 100, with two products out of stock"
    },
    small: {
      image: "inv-b",
      alt: "Scanning a barcode with the camera"
    }
  },
  card: {
    image: "inv-hero",
    background: "radial-gradient(circle at 60% 30%,#5374F6,#2F55E4 50%,#2546CC)",
    color: "#F6F4EF",
    text: "For anyone who has to know what is on the shelf."
  }
} satisfies App;
