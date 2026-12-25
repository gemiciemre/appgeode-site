export const studio = {
  name: 'AppGeode',
  email: 'hello@appgeode.com',
  year: 2026,
};

/**
 * The day the Sprig privacy policy and KVKK text took effect, as 'YYYY-MM-DD'.
 * Set it on the day the site goes live, and again whenever those texts change.
 * While it is empty, local builds show today and the build on GitHub stops.
 */
export const sprigLegalDate = '2026-12-26';

/** Help and legal pages. The text lives in src/legal/<app>-<page>.html. */
export const documents = [
  { app: 'sprig', page: 'support', label: 'Help', title: 'Sprig support', lang: 'en', description: 'Answers to common questions about Sprig, and how to reach support.' },
  { app: 'sprig', page: 'privacy', label: 'Privacy', title: 'Sprig privacy policy', lang: 'en', description: 'What Sprig keeps, where it is kept, who processes it and how to delete it.' },
  { app: 'sprig', page: 'kvkk', label: 'KVKK', title: 'Sprig KVKK aydınlatma metni', lang: 'tr', description: 'Sprig uygulamasının kişisel verileri nasıl işlediğine dair KVKK aydınlatma metni.' },
  { app: 'wrenstitch', page: 'support', label: 'Help', title: 'Wrenstitch support', lang: 'en', description: 'Answers to common questions about Wrenstitch, and how to reach support.' },
  { app: 'wrenstitch', page: 'privacy', label: 'Privacy', title: 'Wrenstitch privacy policy', lang: 'en', description: 'What Wrenstitch does and does not do with your patterns, photos and purchases.' },
];
