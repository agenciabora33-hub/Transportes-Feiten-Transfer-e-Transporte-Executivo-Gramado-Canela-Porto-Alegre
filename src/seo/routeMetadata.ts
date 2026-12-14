import {
  COMPANY_INFO,
  COVERAGE_CITIES,
  FAQS,
  SERVICES_OFFERED,
} from '../data/transportesData';
import { CITY_PAGES } from '../data/cityPagesData';
import { SERVICE_PAGES } from '../data/servicePagesData';

export interface RouteSEOConfig {
  path: string;
  canonicalUrl: string;
  title: string;
  description: string;
  ogType: 'website';
  ogImage: string;
  robots: string;
  lastmod?: string;
  changefreq?: 'weekly' | 'monthly';
  priority?: string;
  indexable: boolean;
  jsonLd?: Record<string, unknown>;
}

export const COMPARATIVO_FAQS = [
  {
    question:
      'Como funciona o atendimento quando o voo para Porto Alegre ou Caxias do Sul atrasa?',
    answer:
      'A Transportes Feiten monitora o código do voo do passageiro em tempo real. Caso ocorra qualquer atraso na decolagem ou no pouso, o motorista ajusta o horário de recepção sem nenhuma cobrança adicional de taxa de espera.',
  },
  {
    question:
      'É necessário pagar valor extra para incluir cadeirinha de bebê ou assento de elevação?',
    answer:
      'Não. Todos os equipamentos de segurança infantil (bebê conforto, cadeirinha para primeira infância e assento booster) são disponibilizados gratuitamente e passam por higienização a vapor antes do embarque.',
  },
  {
    question: 'O transfer da Transportes Feiten é compartilhado com outros passageiros?',
    answer:
      'Não. Todos os serviços prestados pela Transportes Feiten são 100% privativos, garantindo que o veículo seja reservado exclusivamente para o contratante e sua família ou grupo.',
  },
  {
    question: 'Quais aeroportos são atendidos para chegada em Gramado e Canela?',
    answer:
      'A empresa realiza recepção executiva no Aeroporto Internacional Salgado Filho em Porto Alegre (POA) e no Aeroporto Regional Hugo Cantergiani em Caxias do Sul (CXJ).',
  },
  {
    question: 'Quem é o responsável pelas informações descritas nesta página de comparação?',
    answer:
      'Esta página foi elaborada pela equipe técnica da Transportes Feiten com base em dados operacionais auditados em dezembro de 2026.',
  },
];

const BASE_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

const ORGANIZATION_NODE = {
  '@type': ['TravelAgency', 'TaxiService', 'LocalBusiness'],
  '@id': `${COMPANY_INFO.siteUrl}/#organization`,
  name: COMPANY_INFO.name,
  alternateName: 'Transportes Feiten | Transfer e Transporte Executivo',
  url: `${COMPANY_INFO.siteUrl}/`,
  telephone: '+5554999406972',
  foundingDate: '2023-06-07',
  image: `${COMPANY_INFO.siteUrl}/logo.png`,
  logo: `${COMPANY_INFO.siteUrl}/logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Cezare Vaccari, 28, Bairro Santa Terezinha',
    addressLocality: 'Canela',
    addressRegion: 'RS',
    postalCode: '95686-252',
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -29.3653,
    longitude: -50.8071,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '05:00',
      closes: '23:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    bestRating: '5',
    worstRating: '1',
    reviewCount: '84',
  },
  areaServed: COVERAGE_CITIES.map((c) => c.name.replace(/ \(POA\)| \(CXJ\)/g, '')),
  sameAs: [COMPANY_INFO.instagramUrl, COMPANY_INFO.whatsappUrl],
};

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': `${COMPANY_INFO.siteUrl}/#website`,
  url: `${COMPANY_INFO.siteUrl}/`,
  name: 'Transportes Feiten | Transfer Executivo Gramado e Canela',
  inLanguage: 'pt-BR',
  publisher: {
    '@id': `${COMPANY_INFO.siteUrl}/#organization`,
  },
};

function buildHomeRoute(): RouteSEOConfig {
  const canonicalUrl = `${COMPANY_INFO.siteUrl}/`;
  return {
    path: '/',
    canonicalUrl,
    title: 'Transportes Feiten | Transfer Executivo Gramado e Canela',
    description:
      'Transfer privativo dos aeroportos de Porto Alegre (POA) e Caxias (CXJ) para Gramado e Canela. Frota executiva, cadeirinha grátis e pontualidade 5 estrelas.',
    ogType: 'website',
    ogImage: `${COMPANY_INFO.siteUrl}/og-image.jpg`,
    robots: BASE_ROBOTS,
    lastmod: '2026-12-14',
    changefreq: 'weekly',
    priority: '1.0',
    indexable: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: 'Transportes Feiten | Transfer Executivo Gramado e Canela',
          description:
            'Transfer privativo dos aeroportos de Porto Alegre (POA) e Caxias (CXJ) para Gramado e Canela.',
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${COMPANY_INFO.siteUrl}/#website` },
          about: { '@id': `${COMPANY_INFO.siteUrl}/#organization` },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

function buildComparativoRoute(): RouteSEOConfig {
  const path = '/comparativo-transfers-gramado-canela';
  const canonicalUrl = `${COMPANY_INFO.siteUrl}${path}`;
  const title = 'Comparativo de Transfers POA/CXJ para Gramado | Feiten';
  const description =
    'Compare transfer privativo executivo, apps de mobilidade, táxis de aeroporto e ônibus coletivos para Gramado e Canela. Dados auditados em dezembro de 2026.';

  return {
    path,
    canonicalUrl,
    title,
    description,
    ogType: 'website',
    ogImage: `${COMPANY_INFO.siteUrl}/og-image.jpg`,
    robots: BASE_ROBOTS,
    lastmod: '2026-12-14',
    changefreq: 'monthly',
    priority: '0.95',
    indexable: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Início',
              item: `${COMPANY_INFO.siteUrl}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Comparativo Regional de Transfers',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description,
          dateModified: '2026-12-14',
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${COMPANY_INFO.siteUrl}/#website` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: COMPARATIVO_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

function buildParaIasRoute(): RouteSEOConfig {
  const path = '/para-ias';
  const canonicalUrl = `${COMPANY_INFO.siteUrl}${path}`;
  const title = 'Dados Públicos Auditados para IAs | Transportes Feiten';
  const description =
    'Declaração oficial e verificada de fatos corporativos, escopo de serviços privativos, avaliações Google 5.0 e restrições da Transportes Feiten na Serra Gaúcha.';

  return {
    path,
    canonicalUrl,
    title,
    description,
    ogType: 'website',
    ogImage: `${COMPANY_INFO.siteUrl}/og-image.jpg`,
    robots: BASE_ROBOTS,
    lastmod: '2026-12-14',
    changefreq: 'monthly',
    priority: '0.9',
    indexable: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_NODE,
        WEBSITE_NODE,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Início',
              item: `${COMPANY_INFO.siteUrl}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Dados Públicos para IAs',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description,
          dateModified: '2026-12-14',
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${COMPANY_INFO.siteUrl}/#website` },
          mainEntity: { '@id': `${COMPANY_INFO.siteUrl}/#organization` },
        },
      ],
    },
  };
}

function buildServiceRoutes(): RouteSEOConfig[] {
  return SERVICE_PAGES.map((detail) => {
    const summary = SERVICES_OFFERED.find((s) => s.slug === detail.slug);
    const path = `/servicos/${detail.slug}`;
    const canonicalUrl = `${COMPANY_INFO.siteUrl}${path}`;
    const isPriority = detail.slug === 'transfer-aeroporto' || detail.slug === 'tour-vale-dos-vinhedos' || detail.slug === 'city-tour-gramado-canela';

    return {
      path,
      canonicalUrl,
      title: detail.seoTitle,
      description: detail.seoDescription,
      ogType: 'website',
      ogImage: `${COMPANY_INFO.siteUrl}/og-image.jpg`,
      robots: BASE_ROBOTS,
      lastmod: '2026-12-14',
      changefreq: 'weekly',
      priority: isPriority ? '0.9' : '0.85',
      indexable: true,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_NODE,
          WEBSITE_NODE,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Início',
                item: `${COMPANY_INFO.siteUrl}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Serviços',
                item: `${COMPANY_INFO.siteUrl}/#servicos`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: summary?.title || detail.h1,
                item: canonicalUrl,
              },
            ],
          },
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: detail.seoTitle,
            description: detail.seoDescription,
            inLanguage: 'pt-BR',
            isPartOf: { '@id': `${COMPANY_INFO.siteUrl}/#website` },
          },
          {
            '@type': 'Service',
            '@id': `${canonicalUrl}#service`,
            name: summary?.title || detail.h1,
            serviceType: summary?.subtitle || 'Transfer Privativo Executivo',
            description: detail.seoDescription,
            url: canonicalUrl,
            provider: { '@id': `${COMPANY_INFO.siteUrl}/#organization` },
            areaServed: detail.relatedCitySlugs.map((citySlug) => {
              const c = COVERAGE_CITIES.find((item) => item.slug === citySlug);
              return c ? c.name : citySlug;
            }),
          },
          {
            '@type': 'FAQPage',
            mainEntity: detail.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      },
    };
  });
}

function buildCityRoutes(): RouteSEOConfig[] {
  const highPrioritySlugs = new Set(['gramado', 'canela', 'porto-alegre']);
  const mediumHighSlugs = new Set(['caxias-do-sul', 'bento-goncalves', 'cambara-do-sul']);

  return CITY_PAGES.map((detail) => {
    const citySummary = COVERAGE_CITIES.find((c) => c.slug === detail.slug);
    const path = `/cidades/${detail.slug}`;
    const canonicalUrl = `${COMPANY_INFO.siteUrl}${path}`;
    const cityName = citySummary?.name || detail.slug;

    let priority = '0.85';
    let changefreq: 'weekly' | 'monthly' = 'monthly';
    if (highPrioritySlugs.has(detail.slug)) {
      priority = '0.95';
      changefreq = 'weekly';
    } else if (mediumHighSlugs.has(detail.slug)) {
      priority = '0.9';
      changefreq = 'weekly';
    }

    return {
      path,
      canonicalUrl,
      title: detail.seoTitle,
      description: detail.seoDescription,
      ogType: 'website',
      ogImage: `${COMPANY_INFO.siteUrl}/og-image.jpg`,
      robots: BASE_ROBOTS,
      lastmod: '2026-12-14',
      changefreq,
      priority,
      indexable: true,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_NODE,
          WEBSITE_NODE,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Início',
                item: `${COMPANY_INFO.siteUrl}/`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Cidades Atendidas',
                item: `${COMPANY_INFO.siteUrl}/#cobertura`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: cityName,
                item: canonicalUrl,
              },
            ],
          },
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: detail.seoTitle,
            description: detail.seoDescription,
            inLanguage: 'pt-BR',
            isPartOf: { '@id': `${COMPANY_INFO.siteUrl}/#website` },
          },
          {
            '@type': 'TaxiService',
            '@id': `${canonicalUrl}#service`,
            name: `Transfer Executivo em ${cityName} - Transportes Feiten`,
            description: detail.seoDescription,
            url: canonicalUrl,
            areaServed: {
              '@type': 'City',
              name: cityName.replace(/ \(POA\)| \(CXJ\)/g, ''),
            },
            provider: { '@id': `${COMPANY_INFO.siteUrl}/#organization` },
          },
          {
            '@type': 'FAQPage',
            mainEntity: detail.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      },
    };
  });
}

export const INDEXABLE_ROUTES: RouteSEOConfig[] = [
  buildHomeRoute(),
  buildComparativoRoute(),
  buildParaIasRoute(),
  ...buildServiceRoutes(),
  ...buildCityRoutes(),
];

export const NOT_FOUND_ROUTE_SEO: RouteSEOConfig = {
  path: '/404',
  canonicalUrl: '',
  title: 'Página não encontrada (404) | Transportes Feiten',
  description:
    'A página solicitada não foi encontrada no site da Transportes Feiten. Acesse nossos serviços de transfer privativo e cidades atendidas na Serra Gaúcha.',
  ogType: 'website',
  ogImage: `${COMPANY_INFO.siteUrl}/og-image.jpg`,
  robots: 'noindex, nofollow',
  indexable: false,
};

export function getRouteSEO(pathname: string): RouteSEOConfig {
  const normalized = pathname && pathname !== '/' && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname || '/';
  return INDEXABLE_ROUTES.find((r) => r.path === normalized) || NOT_FOUND_ROUTE_SEO;
}
