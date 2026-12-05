import app from '../server.js';

export default function handler(req, res) {
  const requestUrl = new URL(req.url, 'http://localhost');
  const rewrittenPath = requestUrl.searchParams.get('__brentra_path');
  requestUrl.searchParams.delete('__brentra_path');

  if (requestUrl.pathname === '/api' || requestUrl.pathname === '/api/index') {
    requestUrl.pathname = rewrittenPath ? `/api/${rewrittenPath}` : '/api';
  }

  req.url = requestUrl.pathname + requestUrl.search;
  return app(req, res);
}
