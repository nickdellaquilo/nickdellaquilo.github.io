import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: undefined,
      precompress: false,
      strict: true
    }),
    paths: {
      // Leave empty if using custom domain
      // If using username.github.io/repo-name, set to '/repo-name'
      base: process.env.NODE_ENV === 'production' ? '' : ''
    }
  }
};

export default config;