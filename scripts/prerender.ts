import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { RouteSEOConfig } from '../src/seo/routeMetadata';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DIST_SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/<\//g, '<\\/');
}

function injectPageMetadata(
  template: string,
  appHtml: string,
  seo: RouteSEOConfig
): string {
  let html = template;

  const escapedTitle = escapeHtmlText(seo.title);
  const escapedTitleAttr = escapeHtmlAttr(seo.title);
  const escapedDescAttr = escapeHtmlAttr(seo.description);
  const escapedRobots = escapeHtmlAttr(seo.robots);
  const escapedUrl = escapeHtmlAttr(
    seo.canonicalUrl || 'https://www.transportesfeiten.com.br/404'
  );

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapedDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapedRobots}" />`
  );
  html = html.replace(
    /<meta\s+name="Bingbot"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="Bingbot" content="${escapedRobots}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapedUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapedTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapedDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+itemprop="name"\s+content="[^"]*"\s*\/?>/i,
    `<meta itemprop="name" content="${escapedTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+itemprop="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta itemprop="description" content="${escapedDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapedTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapedDescAttr}" />`
  );

  if (seo.canonicalUrl) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`
    );
  } else {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, '');
  }

  const schemaTag = seo.jsonLd
    ? `<script id="page-schema" type="application/ld+json">${safeJsonLd(seo.jsonLd)}</script>`
    : '';
  html = html.replace('<!--ssr-head-schema-->', schemaTag);
  html = html.replace('<!--ssr-outlet-->', appHtml);

  return html;
}

function getOutputFilePath(routePath: string): string {
  if (routePath === '/') {
    return path.join(DIST_DIR, 'index.html');
  }
  const clean = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  return path.join(DIST_DIR, `${clean}.html`);
}

function buildSitemapXml(routes: RouteSEOConfig[]): string {
  const urlBlocks = routes
    .filter((r) => r.indexable)
    .map((r) => {
      const lines = [
        '  <url>',
        `    <loc>${r.canonicalUrl}</loc>`,
      ];
      if (r.lastmod) {
        lines.push(`    <lastmod>${r.lastmod}</lastmod>`);
      }
      if (r.changefreq) {
        lines.push(`    <changefreq>${r.changefreq}</changefreq>`);
      }
      if (r.priority) {
        lines.push(`    <priority>${r.priority}</priority>`);
      }
      lines.push('  </url>');
      return lines.join('\n');
    });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlBlocks.join('\n')}\n</urlset>\n`;
}

function stripTagsToText(html: string): string {
  const bodyMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const target = bodyMatch ? bodyMatch[1] : html;
  return target
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

interface AuditResult {
  criticalErrors: string[];
  warnings: string[];
}

function auditGeneratedSite(
  routes: RouteSEOConfig[],
  renderedFiles: Map<string, string>,
  sitemapXml: string
): AuditResult {
  const criticalErrors: string[] = [];
  const warnings: string[] = [];

  const seenTitles = new Map<string, string>();
  const seenDescriptions = new Map<string, string>();
  const validRouteSet = new Set(routes.map((r) => r.path));

  for (const route of routes) {
    const filePath = getOutputFilePath(route.path);
    const html = renderedFiles.get(route.path);

    if (!html || !fs.existsSync(filePath)) {
      criticalErrors.push(`[${route.path}] Arquivo HTML não foi gerado em ${filePath}`);
      continue;
    }

    if (html.includes('<!--ssr-outlet-->') || html.includes('<!--ssr-head-schema-->')) {
      criticalErrors.push(`[${route.path}] Marcadores SSR não foram substituídos.`);
    }

    if (html.includes('profile.google.com/@example')) {
      criticalErrors.push(`[${route.path}] Link placeholder @example ainda presente no HTML.`);
    }

    // 2. Title único
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    if (!title) {
      criticalErrors.push(`[${route.path}] <title> ausente ou vazio.`);
    } else {
      if (seenTitles.has(title)) {
        criticalErrors.push(
          `[${route.path}] <title> duplicado com ${seenTitles.get(title)}: "${title}"`
        );
      }
      seenTitles.set(title, route.path);
      if (title.length > 68) {
        warnings.push(`[${route.path}] <title> longo (${title.length} chars): "${title}"`);
      }
    }

    // 3. Meta description única
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const desc = descMatch ? descMatch[1].trim() : '';
    if (!desc) {
      criticalErrors.push(`[${route.path}] Meta description ausente ou vazia.`);
    } else {
      if (seenDescriptions.has(desc)) {
        criticalErrors.push(
          `[${route.path}] Meta description duplicada com ${seenDescriptions.get(desc)}`
        );
      }
      seenDescriptions.set(desc, route.path);
      if (desc.length < 110 || desc.length > 165) {
        warnings.push(
          `[${route.path}] Meta description fora da faixa ideal (${desc.length} chars)`
        );
      }
    }

    // 4. H1 único no <main>
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    const mainHtml = mainMatch ? mainMatch[1] : html;
    const h1Matches = mainHtml.match(/<h1[\s>]/gi) || [];
    if (h1Matches.length === 0) {
      criticalErrors.push(`[${route.path}] Nenhum <h1> encontrado no conteúdo principal.`);
    } else if (h1Matches.length > 1) {
      criticalErrors.push(
        `[${route.path}] Múltiplos <h1> encontrados (${h1Matches.length}).`
      );
    }

    // 5. Canonical autorreferente válida
    const canonicalMatches = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/gi) || [];
    if (canonicalMatches.length !== 1) {
      criticalErrors.push(
        `[${route.path}] Quantidade inválida de tags canonical: ${canonicalMatches.length}`
      );
    } else {
      const hrefMatch = canonicalMatches[0].match(/href="([^"]*)"/i);
      const href = hrefMatch ? hrefMatch[1] : '';
      if (href !== route.canonicalUrl) {
        criticalErrors.push(
          `[${route.path}] Canonical divergente: esperado "${route.canonicalUrl}", obtido "${href}"`
        );
      }
    }

    // 6. Meta robots adequada
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    const robotsVal = robotsMatch ? robotsMatch[1].toLowerCase() : '';
    if (!robotsVal.includes('index') || robotsVal.includes('noindex')) {
      criticalErrors.push(`[${route.path}] Meta robots inválida para página indexável: "${robotsVal}"`);
    }

    // 7. Conteúdo principal disponível no HTML inicial
    const mainText = stripTagsToText(html);
    if (mainText.length < 600) {
      criticalErrors.push(
        `[${route.path}] Conteúdo HTML pré-renderizado insuficiente (${mainText.length} chars).`
      );
    }

    // 8. Links internos funcionais
    const hrefRegex = /<a\s+[^>]*href="([^"]*)"/gi;
    let linkMatch: RegExpExecArray | null;
    let internalLinkCount = 0;
    while ((linkMatch = hrefRegex.exec(html)) !== null) {
      const href = linkMatch[1];
      if (href.startsWith('/')) {
        internalLinkCount++;
        const [pathPart] = href.split('#');
        const cleanTarget =
          pathPart && pathPart !== '/' && pathPart.endsWith('/')
            ? pathPart.slice(0, -1)
            : pathPart || '/';
        const isStaticAsset =
          cleanTarget === '/llms.txt' ||
          cleanTarget === '/sitemap.xml' ||
          cleanTarget === '/robots.txt' ||
          cleanTarget.startsWith('/assets/');
        if (!isStaticAsset && !validRouteSet.has(cleanTarget)) {
          criticalErrors.push(
            `[${route.path}] Link interno quebrado aponta para rota inexistente: "${href}"`
          );
        }
      }
    }
    if (internalLinkCount === 0) {
      criticalErrors.push(`[${route.path}] Nenhum link interno <a href="/"> encontrado.`);
    }

    // 10. Presença no sitemap
    if (!sitemapXml.includes(`<loc>${route.canonicalUrl}</loc>`)) {
      criticalErrors.push(
        `[${route.path}] URL ausente no sitemap.xml: ${route.canonicalUrl}`
      );
    }

    // 12. Dados estruturados válidos
    const schemaMatches = [
      ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    ];
    if (schemaMatches.length !== 1) {
      criticalErrors.push(
        `[${route.path}] Esperado 1 bloco JSON-LD por página, encontrados ${schemaMatches.length}.`
      );
    } else {
      try {
        const parsed = JSON.parse(schemaMatches[0][1].replace(/<\\\//g, '</'));
        const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        const faqNodes = graph.filter(
          (node: Record<string, unknown>) => node['@type'] === 'FAQPage'
        );
        if (faqNodes.length > 1) {
          criticalErrors.push(
            `[${route.path}] Múltiplos nós FAQPage no JSON-LD (${faqNodes.length}).`
          );
        }
      } catch (err) {
        criticalErrors.push(
          `[${route.path}] JSON-LD inválido: ${(err as Error).message}`
        );
      }
    }
  }

  // Validate 404.html
  const notFoundPath = path.join(DIST_DIR, '404.html');
  if (!fs.existsSync(notFoundPath)) {
    criticalErrors.push('[404] Arquivo dist/404.html não foi gerado.');
  } else {
    const notFoundHtml = fs.readFileSync(notFoundPath, 'utf-8');
    if (!/noindex,\s*nofollow/i.test(notFoundHtml)) {
      criticalErrors.push('[404] dist/404.html não possui meta robots "noindex, nofollow".');
    }
    if (/rel="canonical"/i.test(notFoundHtml)) {
      criticalErrors.push('[404] dist/404.html não deve possuir link canonical.');
    }
  }

  // Validate robots.txt
  const robotsTxtPath = path.join(DIST_DIR, 'robots.txt');
  if (!fs.existsSync(robotsTxtPath)) {
    criticalErrors.push('[robots.txt] dist/robots.txt não encontrado.');
  } else {
    const robotsTxt = fs.readFileSync(robotsTxtPath, 'utf-8');
    if (!robotsTxt.includes('Sitemap: https://www.transportesfeiten.com.br/sitemap.xml')) {
      criticalErrors.push('[robots.txt] Diretiva Sitemap oficial ausente.');
    }
    if (/Disallow:\s*\/(assets|\s*$)/im.test(robotsTxt)) {
      criticalErrors.push('[robots.txt] Disallow indevido bloqueando site ou assets.');
    }
  }

  return { criticalErrors, warnings };
}

async function main() {
  const ssrEntryPath = path.join(DIST_SSR_DIR, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`SSR bundle não encontrado em ${ssrEntryPath}`);
  }

  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template base não encontrado em ${templatePath}`);
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');

  const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
  const { render, INDEXABLE_ROUTES, NOT_FOUND_ROUTE_SEO } = ssrModule as {
    render: (url: string) => { html: string; seo: RouteSEOConfig };
    INDEXABLE_ROUTES: RouteSEOConfig[];
    NOT_FOUND_ROUTE_SEO: RouteSEOConfig;
  };

  const renderedFiles = new Map<string, string>();

  // 1. Prerender all indexable routes
  for (const route of INDEXABLE_ROUTES) {
    const { html, seo } = render(route.path);
    const fullHtml = injectPageMetadata(templateHtml, html, seo);
    const outPath = getOutputFilePath(route.path);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, 'utf-8');
    renderedFiles.set(route.path, fullHtml);
  }

  // 2. Prerender 404.html
  const notFoundRender = render('/__not_found__');
  const notFoundHtml = injectPageMetadata(
    templateHtml,
    notFoundRender.html,
    NOT_FOUND_ROUTE_SEO
  );
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

  // 3. Generate sitemap.xml from route metadata
  const sitemapXml = buildSitemapXml(INDEXABLE_ROUTES);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  // 4. Clean temporary dist-ssr build artifacts
  fs.rmSync(DIST_SSR_DIR, { recursive: true, force: true });

  // 5. Execute automated SEO audit
  const audit = auditGeneratedSite(INDEXABLE_ROUTES, renderedFiles, sitemapXml);

  console.log('\n=== RELATÓRIO DE AUDITORIA SEO & SSG (BUILD) ===');
  console.log(`Rotas indexáveis pré-renderizadas: ${INDEXABLE_ROUTES.length}`);
  console.log(`Página 404 gerada: dist/404.html (noindex, nofollow)`);
  console.log(`Sitemap gerado: dist/sitemap.xml (${INDEXABLE_ROUTES.length} URLs)`);

  if (audit.warnings.length > 0) {
    console.log(`\nAvisos não críticos (${audit.warnings.length}):`);
    for (const w of audit.warnings) {
      console.log(`  [AVISO] ${w}`);
    }
  }

  if (audit.criticalErrors.length > 0) {
    console.error(`\nERROS CRÍTICOS DE SEO DETECTADOS (${audit.criticalErrors.length}):`);
    for (const err of audit.criticalErrors) {
      console.error(`  [ERRO] ${err}`);
    }
    process.exit(1);
  }

  console.log('Auditoria SEO concluída: 0 erros críticos.\n');
}

main().catch((err) => {
  console.error('Falha no processo de pré-renderização/auditoria SEO:', err);
  process.exit(1);
});
