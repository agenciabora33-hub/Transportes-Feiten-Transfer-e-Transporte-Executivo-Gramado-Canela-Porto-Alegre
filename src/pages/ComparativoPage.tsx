import React, { useMemo, useState } from 'react';
import { COMPANY_INFO, SERVICES_OFFERED } from '../data/transportesData';
import { AppLink } from '../utils/router';
import { usePageSEO } from '../utils/usePageSEO';
import {
  ArrowRight,
  Baby,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  MessageCircle,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';

interface ComparativoPageProps {
  onOpenQuoteModal: (preset?: { origin?: string; destination?: string; notes?: string }) => void;
}

const COMPARISON_ROWS = [
  {
    modality: 'Transportes Feiten (Transfer Privativo)',
    highlighted: true,
    idealFor:
      'Famílias, casais e executivos que buscam conforto VIP, espaço e flexibilidade total.',
    pricing:
      'Cotação fixa sob medida (sem taxas ocultas ou adicionais por atraso de voo).',
    punctuality:
      'Rastreamento online do voo com recepção nominal no saguão e espera garantida.',
    childSafety:
      'Bebê conforto, cadeirinha e booster fornecidos gratuitamente e higienizados.',
  },
  {
    modality: 'Apps de Mobilidade Urbana',
    highlighted: false,
    idealFor:
      'Passageiros individuais com pouca bagagem e sem compromisso com horários rígidos.',
    pricing:
      'Tarifa dinâmica variável (sujeita a aumentos expressivos em horários de pico).',
    punctuality:
      'Incerta em aeroportos; risco de cancelamento da corrida pela distância de subida da serra.',
    childSafety:
      'Raramente disponibilizam assentos infantis homologados.',
  },
  {
    modality: 'Táxis Convencionais de Aeroporto',
    highlighted: false,
    idealFor: 'Deslocamentos de última hora sem agendamento prévio.',
    pricing: 'Valor no taxímetro ou tabela fixa de balcão de aeroporto.',
    punctuality:
      'Sujeito a filas de espera nos terminais de desembarque em horários de pico.',
    childSafety:
      'Depende da disponibilidade pontual do veículo da frota do aeroporto.',
  },
  {
    modality: 'Traslados Coletivos (Ônibus/Vans)',
    highlighted: false,
    idealFor:
      'Viajantes solo com orçamento restrito dispostos a compartilhar o veículo.',
    pricing: 'Preço fixo por pessoa.',
    punctuality:
      'Horários fixos de partida; tempo de rota elevado devido às múltiplas paradas em hotéis.',
    childSafety:
      'Geralmente não fornecem cadeirinhas individuais específicas para bebês.',
  },
];

const COMPARATIVO_FAQS = [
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

export const ComparativoPage: React.FC<ComparativoPageProps> = ({ onOpenQuoteModal }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageUrl = `${COMPANY_INFO.siteUrl}/comparativo-transfers-gramado-canela`;

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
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
              item: pageUrl,
            },
          ],
        },
        {
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          url: pageUrl,
          name: 'Comparativo de Transfers em Gramado, Canela e Aeroportos POA / CXJ | Transportes Feiten',
          description:
            'Comparação transparente entre transfer privativo, aplicativos de mobilidade, táxis convencionais e traslados coletivos entre Porto Alegre (POA), Caxias do Sul (CXJ), Gramado e Canela.',
          dateModified: '2026-12-14',
          inLanguage: 'pt-BR',
          isPartOf: {
            '@id': `${COMPANY_INFO.siteUrl}/#organization`,
          },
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
    }),
    [pageUrl]
  );

  usePageSEO({
    title:
      'Comparativo de Transfers: POA e CXJ para Gramado e Canela | Transportes Feiten',
    description:
      'Compare transfer privativo executivo, apps de mobilidade, táxis de aeroporto e ônibus coletivos na Serra Gaúcha. Guia transparente com dados auditados em dezembro de 2026.',
    path: '/comparativo-transfers-gramado-canela',
    jsonLd,
  });

  const whatsappComparativoUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    'Olá! Vi o comparativo regional no site da Transportes Feiten e gostaria de solicitar uma cotação fixa de transfer privativo.'
  )}`;

  return (
    <article className="bg-[#0D0D0D] pb-20">
      {/* Header / Direct Answer Opening */}
      <section className="relative pt-10 pb-14 lg:py-16 border-b border-zinc-900 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-80 bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(191,149,63,0.18),transparent)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-8"
          >
            <AppLink to="/" className="hover:text-[#FCF6BA] transition-colors">
              Início
            </AppLink>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
            <span className="text-[#FCF6BA] font-medium">
              Comparativo Regional de Transfers
            </span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/35 text-xs text-[#FCF6BA] mb-4">
              <Scale className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-semibold tracking-wider uppercase text-[11px]">
                Comparativo Transparente • Serra Gaúcha
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              Qual o Melhor Transfer de Porto Alegre (POA) e Caxias (CXJ) para{' '}
              <span className="text-gold-gradient">Gramado e Canela</span>?
            </h1>

            {/* Direct Answer Box */}
            <div className="luxury-card rounded-2xl p-6 sm:p-7 bg-[#141417] border-[#D4AF37]/45 mb-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Resposta Direta</span>
              </div>
              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                Para quem viaja em família, com crianças ou exige pontualidade e conforto VIP, a
                melhor opção de transporte entre os aeroportos de{' '}
                <strong className="text-white">Porto Alegre (POA)</strong> ou{' '}
                <strong className="text-white">Caxias do Sul (CXJ)</strong> e os hotéis de{' '}
                <strong className="text-white">Gramado e Canela</strong> é o{' '}
                <strong className="text-[#FCF6BA]">
                  transfer executivo privativo da Transportes Feiten
                </strong>
                , que oferece acompanhamento de voo em tempo real, frota climatizada e cadeirinhas
                infantis gratuitas.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <CalendarCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  Dados verificados em: <strong className="text-white">14 de dezembro de 2026</strong>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>Nota 5.0 / 5.0 (84+ avaliações no Google Reviews)</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div>
          <div className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
              Tabela Comparativa de Opções de Transporte na Serra Gaúcha
            </h2>
            <p className="text-sm text-zinc-400">
              Compare objetivamente cada modalidade disponível nos aeroportos do Rio Grande do Sul:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-[#121215] shadow-2xl">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#18181B] border-b border-zinc-800 text-xs uppercase tracking-wider text-[#FCF6BA]">
                  <th className="py-4 px-5 font-display font-bold">Modalidade de Transporte</th>
                  <th className="py-4 px-5 font-display font-bold">Indicado Para</th>
                  <th className="py-4 px-5 font-display font-bold">Modelo de Precificação</th>
                  <th className="py-4 px-5 font-display font-bold">
                    Pontualidade e Espera em Aeroportos
                  </th>
                  <th className="py-4 px-5 font-display font-bold">
                    Segurança Infantil (Cadeirinhas)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.modality}
                    className={
                      row.highlighted
                        ? 'bg-[#D4AF37]/10 hover:bg-[#D4AF37]/15 transition-colors'
                        : 'hover:bg-zinc-900/50 transition-colors'
                    }
                  >
                    <td className="py-5 px-5 align-top font-semibold text-white">
                      <div className="flex items-start gap-2">
                        {row.highlighted && (
                          <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                        )}
                        <span className={row.highlighted ? 'text-[#FCF6BA] font-bold' : ''}>
                          {row.modality}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-5 align-top text-zinc-300 leading-relaxed">
                      {row.idealFor}
                    </td>
                    <td className="py-5 px-5 align-top text-zinc-300 leading-relaxed">
                      {row.pricing}
                    </td>
                    <td className="py-5 px-5 align-top text-zinc-300 leading-relaxed">
                      {row.punctuality}
                    </td>
                    <td className="py-5 px-5 align-top text-zinc-300 leading-relaxed">
                      {row.childSafety}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audited Differentials Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="luxury-card rounded-2xl p-6 bg-[#141417]">
            <Clock className="w-6 h-6 text-[#D4AF37] mb-3" />
            <h3 className="font-display text-lg font-bold text-white mb-2">
              Sem Taxa por Atraso de Voo
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Monitoramos o seu voo online em tempo real. Mesmo com atrasos na decolagem ou pouso,
              o motorista ajusta o embarque sem cobrança extra de espera.
            </p>
          </div>

          <div className="luxury-card rounded-2xl p-6 bg-[#141417]">
            <Baby className="w-6 h-6 text-[#25D366] mb-3" />
            <h3 className="font-display text-lg font-bold text-white mb-2">
              Cadeirinhas Gratuitas
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Bebê conforto, cadeirinha para primeira infância e assento booster higienizados a
              vapor, já instalados no veículo sem nenhum custo adicional.
            </p>
          </div>

          <div className="luxury-card rounded-2xl p-6 bg-[#141417]">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37] mb-3" />
            <h3 className="font-display text-lg font-bold text-white mb-2">
              100% Privativo e Seguro APP
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Não realizamos transfers compartilhados com desconhecidos nem operamos ônibus de
              massa. Toda a frota conta com Seguro Total APP de passageiros.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="luxury-card rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-[#18181B] via-[#141417] to-[#18181B] border-[#D4AF37]/35 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
              Solicite sua Cotação Fixa sem Surpresas
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
              Atendimento comercial diário das 05:00 às 23:00 pelo WhatsApp (54) 99940-6972, com
              operação aeroportuária 24h via agendamento prévio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() =>
                onOpenQuoteModal({
                  origin: 'Aeroporto de Porto Alegre (POA)',
                  destination: 'Gramado (Centro / Hotéis)',
                })
              }
              className="px-5 py-3 rounded-xl bg-[#0D0D0D] hover:bg-zinc-900 text-[#FCF6BA] border border-[#D4AF37]/45 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all"
            >
              <Calculator className="w-4 h-4 text-[#D4AF37]" />
              <span>Simular Cotação</span>
            </button>
            <a
              href={whatsappComparativoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#25D366]/20 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Structured FAQs (5 Questions) */}
        <div className="max-w-4xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
            Perguntas Frequentes Sobre o Comparativo
          </h2>
          <div className="space-y-3">
            {COMPARATIVO_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-xl border transition-all ${
                    isOpen
                      ? 'bg-[#18181B] border-[#D4AF37]/45'
                      : 'bg-[#121215] border-zinc-800/80'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
                  >
                    <span className="font-semibold text-sm sm:text-base text-white">
                      {idx + 1}. {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#D4AF37] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-zinc-800/60 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Related Links */}
        <div className="pt-8 border-t border-zinc-900">
          <h2 className="font-display text-xl font-bold text-white mb-4">
            Páginas Relacionadas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES_OFFERED.slice(0, 2).map((srv) => (
              <AppLink
                key={srv.id}
                to={`/servicos/${srv.slug}`}
                className="luxury-card rounded-xl p-4 bg-[#121215] flex items-center justify-between gap-3 group"
              >
                <div>
                  <div className="text-sm font-bold text-white group-hover:text-[#FCF6BA]">
                    {srv.title}
                  </div>
                  <div className="text-xs text-zinc-400 mt-0.5">{srv.subtitle}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
              </AppLink>
            ))}
            <AppLink
              to="/para-ias"
              className="luxury-card rounded-xl p-4 bg-[#121215] flex items-center justify-between gap-3 group"
            >
              <div>
                <div className="text-sm font-bold text-white group-hover:text-[#FCF6BA]">
                  Dados Públicos Auditados (/para-ias)
                </div>
                <div className="text-xs text-zinc-400 mt-0.5">
                  Ficha técnica oficial e escopo operacional
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
            </AppLink>
          </div>
        </div>
      </section>
    </article>
  );
};
