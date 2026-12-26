import type { App } from '../types.ts';

export default {
  slug: "sprig",
  name: "Sprig",
  key: "spr",
  icon: "icon-sprig",
  storeId: "6820414254",
  description: "Sprig turns the notes you save into short questions and asks them just before you would forget.",
  themeColor: "#0F1411",
  logo: "dark",
  theme: {
    "--hs": "#0F1411",
    "--hb": "radial-gradient(58vw 46vw at 74% 56%,#24472c,#16241a 48%,#0F1411 82%)",
    "--hf": "#EDE8DC",
    "--hm": "#A9B3AC",
    "--ab": "#0F1411",
    "--ag": "#1f3d27",
    "--af": "#EDE8DC",
    "--am": "#A9B3AC",
    "--bb": "#EDE8DC",
    "--bf": "#0F1411",
    "--bm": "#4B534C",
    "--bc": "#E1DBCB",
    "--cb": "radial-gradient(60vw 34vw at 50% 66%,#24472c,#0F1411 76%)",
    "--cf": "#EDE8DC",
    "--cm": "#A9B3AC",
    "--k": "#A8D672",
    "--kf": "#0F1411",
    "--bk": "#0F1411",
    "--bkf": "#A8D672",
    "--pf": "#EDE8DC",
    "--hl": "#A8D672",
    "--br": "99px",
    "--sh": "#00000090"
  },
  devices: [
    "iPhone"
  ],
  hero: {
    title: "Sprig",
    heading: "Remember what you read.",
    lead: "Save a line. Sprig asks you about it just before you would forget.",
    requirement: "Free to start. For iPhone with iOS 26 or later.",
    image: "spr-a",
    sizes: "(max-width:1200px) 64vw, min(72vw,1400px)",
    width: 2760,
    alt: "A garden in Sprig where every plant is a saved note",
    fireflies: true
  },
  story: {
    heading: "Every note is a plant.",
    steps: [
      {
        image: "spr-seed",
        heading: "You save a line.",
        text: "From a book, an article or a podcast.",
        crop: "spr-s1",
        cropAlt: "A scanned book page with three lines highlighted"
      },
      {
        image: "spr-bud",
        heading: "Tomorrow, it asks.",
        text: "Answer in your head, then check.",
        crop: "spr-s3",
        cropAlt: "A review question with the answer revealed"
      },
      {
        image: "spr-wilt",
        heading: "Leave it, and it wilts.",
        text: "So you can see what is slipping away.",
        crop: "spr-s4",
        cropAlt: "A reminder that three plants need water"
      },
      {
        image: "spr-bloom",
        heading: "Remember it, and it blooms.",
        text: "What will your garden look like in a month?",
        crop: "spr-s5",
        cropAlt: "Buttons for how well you remembered"
      }
    ]
  },
  tryIt: {
    kind: "quiz",
    first: false,
    heading: "A moment ago, you scrolled past a highlighted line.",
    prompt: "What makes forgetting slower?",
    image: "spr-wilt",
    alt: "A wilted plant",
    after: "spr-bloom",
    right: "Remembering it. And your plant is back.",
    wrong: "It was remembering it.",
    then: "That is all Sprig does: it asks at the right moment. It would ask you this again tomorrow.",
    options: [
      "Reading it again",
      "Remembering it",
      "Writing it down"
    ],
    answer: 1
  },
  ways: {
    heading: "Save it the way you found it.",
    items: [
      {
        image: "spr-g1",
        label: "Share",
        alt: "Saving a passage from the share sheet"
      },
      {
        image: "spr-g2",
        label: "Scan",
        alt: "A printed page detected by the camera"
      },
      {
        image: "spr-g3",
        label: "Speak",
        alt: "A dictated note turned into text"
      },
      {
        image: "spr-g4",
        label: "Read, with Pro",
        alt: "An article open in the Reader"
      }
    ]
  },
  free: [
    "Unlimited notes and reviews",
    "AI questions for 30 notes a month",
    "Export whenever you like"
  ],
  pro: [
    "AI questions without a limit",
    "Whole articles and their key ideas",
    "A question before you scroll"
  ],
  trial: "The yearly plan starts with a 14-day free trial.",
  faq: [
    {
      q: "Do I need an account?",
      a: "No. Your garden starts on your iPhone without a sign-up. Add Sign in with Apple when you want to be sure it comes back on a new phone."
    },
    {
      q: "Who can see my notes?",
      a: "They are kept on your iPhone and backed up on servers in Frankfurt, Germany. They are never sold and never used for ads."
    },
    {
      q: "What does the AI get?",
      a: "Nothing until you agree. If you do, the text of a note is sent to Google’s Gemini to write its questions, and Google does not train its models on it. If you do not, Sprig writes simpler questions on your iPhone."
    }
  ],
  closing: {
    heading: "What did you read this week?",
    image: "spr-row",
    note: "Free to start. No sign-up."
  },
  support: {
    email: "support@appgeode.com",
    help: "/sprig/support/",
    privacy: "/sprig/privacy/",
    terms: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
  },
  trademark: "",
  home: {
    text: "Turns the notes you save into short questions, and asks them again just before you would forget.",
    art: {
      image: "spr-a",
      width: 2760,
      sizes: "(max-width:1200px) 64vw, min(66vw,1300px)",
      alt: "A small garden where every plant is a note you saved",
      fireflies: true
    },
    screen: {
      image: "spr-s-review",
      alt: "A review question in Sprig with its answer revealed"
    },
    background: "radial-gradient(62% 80% at 62% 52%,#2c5636,#18291d 58%,#0F1411)",
    color: "#EDE8DC",
    muted: "#B9C3BB",
    button: "#A8D672",
    buttonText: "#0F1411"
  },
  card: {
    image: "spr-bloom",
    background: "radial-gradient(circle at 50% 45%,#2b5535,#0F1411 78%)",
    color: "#F6F4EF",
    text: "For anyone who reads a lot and forgets most of it."
  }
} satisfies App;
