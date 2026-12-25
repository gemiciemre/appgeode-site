import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://appgeode.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: { '/privacy/': '/support/#privacy' },
  devToolbar: { enabled: false },
});
