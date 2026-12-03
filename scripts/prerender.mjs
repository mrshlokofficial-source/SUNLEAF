import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const serverEntryPath = path.join(distDir, 'server', 'entry-server.js');
const templatePath = path.join(distDir, 'index.html');

async function prerender() {
  if (!fs.existsSync(serverEntryPath) || !fs.existsSync(templatePath)) {
    console.warn('Skipping prerender: build output not found.');
    return;
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  const publicRoutes = ['/'];
  // Discover additional routes from catalog fallback / manifest when Phase 2+ is added
  const manifestPath = path.join(root, 'public', 'images', 'manifest.csv');
  const productSlugs = [];
  if (fs.existsSync(manifestPath)) {
    const lines = fs.readFileSync(manifestPath, 'utf-8').trim().split('\n').slice(1);
    for (const line of lines) {
      const cols = line.split(',');
      if (cols[2]) productSlugs.push(cols[2].trim());
    }
  }

  const staticPublicRoutes = [
    '/',
    '/products',
    '/bulk-order',
    '/about',
    '/quality',
    '/blog',
    '/contact',
    '/track-order',
    '/privacy',
    '/terms',
    '/shipping-returns',
    '/refund-policy',
    '/category/spices',
    '/category/spray-dried-powders',
    '/category/jams-spreads',
    '/category/honey',
    '/category/edible-oils',
    '/category/roasted-makhana',
    '/category/tea-coffee',
    ...productSlugs.map((slug) => `/products/${slug}`),
  ];

  // Filter routes only if App handles them (never render 404 for routes in sitemap before phase adds them)
  const routesToRender = fs.existsSync(path.join(root, 'src', 'pages', 'ProductsPage.tsx'))
    ? staticPublicRoutes
    : publicRoutes;

  for (const route of routesToRender) {
    try {
      const { html, head } = render(route);
      let page = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
      if (head) {
        page = page.replace(/<title>.*?<\/title>/s, '');
        page = page.replace('</head>', `${head}</head>`);
      }

      if (route === '/') {
        fs.writeFileSync(path.join(distDir, 'index.html'), page);
      } else {
        const outDir = path.join(distDir, route.slice(1));
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, 'index.html'), page);
      }
    } catch (err) {
      console.warn(`Prerender warning for ${route}:`, err instanceof Error ? err.message : err);
    }
  }

  // Generate sitemap.xml
  const siteUrl = process.env.VITE_SITE_URL || 'https://sunleaffood.com';
  const urls = routesToRender.map(
    (route) => `  <url>\n    <loc>${siteUrl.replace(/\/$/, '')}${route}</loc>\n    <changefreq>${route === '/' ? 'daily' : 'weekly'}</changefreq>\n    <priority>${route === '/' ? '1.0' : route.startsWith('/products/') ? '0.8' : '0.7'}</priority>\n  </url>`
  );
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

  // Clean server bundle from dist so only static files remain
  fs.rmSync(path.join(distDir, 'server'), { recursive: true, force: true });
  console.log(`Prerendered ${routesToRender.length} route(s) and wrote dist/sitemap.xml.`);
}

prerender();
