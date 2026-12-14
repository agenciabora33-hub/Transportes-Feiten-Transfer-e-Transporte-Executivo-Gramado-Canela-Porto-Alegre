import { INDEXABLE_ROUTES } from '../src/seo/routeMetadata';

const HOST = 'www.transportesfeiten.com.br';
const INDEXNOW_KEY = '9f4c2a8e71b54d06a3e91f8c4d27b50a';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

async function submitIndexNow() {
  const urlList = INDEXABLE_ROUTES.filter((r) => r.indexable).map((r) => r.canonicalUrl);

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`IndexNow HTTP ${response.status}: ${body}`);
  }

  console.log(`IndexNow: ${urlList.length} URLs enviadas com sucesso (HTTP ${response.status}).`);
}

submitIndexNow().catch((err) => {
  console.error('Erro ao enviar URLs ao IndexNow:', err);
  process.exit(1);
});
