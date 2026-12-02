const apiBaseUrl = new URL(
  process.env.FINTRACK_API_BASE_URL ?? 'http://localhost:3000/api/v1',
);
const apiBasePath = apiBaseUrl.pathname.replace(/\/+$/, '');

if (!['http:', 'https:'].includes(apiBaseUrl.protocol) || apiBasePath !== '/api/v1') {
  throw new Error('FINTRACK_API_BASE_URL must be an HTTP(S) URL ending in /api/v1');
}

module.exports = {
  '/api': {
    target: apiBaseUrl.origin,
    secure: apiBaseUrl.protocol === 'https:',
    changeOrigin: true,
  },
};
