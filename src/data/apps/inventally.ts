import type { App } from '../types.ts';

export default {
  slug: "inventally",
  name: "InvenTally",
  key: "inv",
  icon: "icon-inv",
  storeId: "6753646847",
  description: "InvenTally keeps count of your stock. Scan a barcode, change the number, and hear about it before you run out.",
  themeColor: "#121110",
  logo: "dark",
  theme: {
    "--hs": "#121110",
    "--hb": "#121110",
    "--hf": "#F3F1EC",
    "--hm": "#CFCABF",
    "--ab": "#121110",
    "--ag": "#1C1B19",
    "--af": "#F3F1EC",
    "--am": "#CFCABF",
    "--bb": "#F2F0EB",
    "--bf": "#151515",
    "--bm": "#5C5953",
    "--bc": "#FFFFFF",
    "--cs": "#121110",
    "--cb": "#121110",
    "--cf": "#F3F1EC",
    "--cm": "#CFCABF",
    "--k": "#F3F1EC",
    "--kf": "#151515",
    "--bk": "#151515",
    "--bkf": "#FFFFFF",
    "--hl": "#8DA2FF",
    "--br": "99px",
    "--sh": "#00000080"
  },
  devices: [
    "iPhone"
  ],
  hero: {
    title: "<span>Inven<b>Tally</b></span>",
    heading: "Know what <b>you have.</b>",
    lead: "Scan it, count it, and hear about it before it runs out. For homes and small businesses.",
    requirement: "Free for up to 50 products. For iPhone with iOS 18 or later.",
    image: "inv-light",
    alt: "The InvenTally home screen under an arc of lights: stock health is 68 out of 100",
    fireflies: false
  },
  tryIt: {
    kind: "quiz",
    first: true,
    heading: "How many cups <b>are on this shelf?</b>",
    prompt: "Each light is one cup. Take a guess, no counting.",
    image: "inv-s-scan",
    alt: "Scanning a barcode in InvenTally",
    after: "",
    right: "39. Good eye.",
    wrong: "It is 39.",
    then: "One light is out. Now scan the shelf once, and never count it again.",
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
    heading: "Know what <b>you have.</b>",
    image: "inv-light",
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
    screen: {
      image: "inv-s-home",
      alt: "The InvenTally home screen: stock health at 68 out of 100, with two products out of stock"
    },
    background: "radial-gradient(70% 90% at 68% 100%,#26231f,#151413 78%)",
    color: "#F3F1EC",
    muted: "#CFCABF",
    button: "#F3F1EC",
    buttonText: "#151515"
  },
  card: {
    image: "inv-light",
    background: "#121110",
    color: "#F6F4EF",
    text: "For anyone who has to know what is on the shelf."
  }
} satisfies App;
