import { createHandler } from '@atssr/cli';

let handlerPromise;

export default async function atlsVercelHandler(req, res) {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const originalPath = url.searchParams.get('__atls_path');

    if (originalPath === null || !originalPath.startsWith('/')) {
      res.statusCode = 400;
      res.end('Invalid ATLS request path');
      return;
    }

    url.searchParams.delete('__atls_path');
    req.url = originalPath + (url.search ? url.search : '');

    handlerPromise ??= createHandler(process.cwd());

    const handler = await handlerPromise;
    await handler.handle(req, res);
  } catch (error) {
    console.error('[ATLS Vercel]', error);

    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    }

    if (!res.writableEnded) {
      res.end('Internal Server Error');
    }
  }
}
