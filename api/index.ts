import app from '../marine_site-main/server';

export default function handler(req: any, res: any) {
  try {
    const parsed = new URL(req.url || '/', 'http://localhost');
    const vpath = parsed.searchParams.get('__vpath');
    if (vpath) {
      parsed.searchParams.delete('__vpath');
      const qs = parsed.searchParams.toString();
      req.url = vpath + (qs ? `?${qs}` : '');
    }
  } catch (_) {
    // Keep original req.url
  }

  if (req.body !== undefined && !req._body) {
    req._body = true;
  }

  return app(req, res);
}
