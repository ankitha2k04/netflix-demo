/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // This must match the new package name
    autoprefixer: {},
  },
};

export default config;