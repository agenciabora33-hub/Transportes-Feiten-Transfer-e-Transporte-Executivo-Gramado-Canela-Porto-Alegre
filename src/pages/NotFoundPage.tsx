import React from 'react';
import { AppLink } from '../utils/router';
import { usePageSEO } from '../utils/usePageSEO';
import { NOT_FOUND_ROUTE_SEO } from '../seo/routeMetadata';
import { COVERAGE_CITIES, SERVICES_OFFERED } from '../data/transportesData';
import { ArrowLeft, ArrowRight, Compass, MapPin } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  usePageSEO(NOT_FOUND_ROUTE_SEO);

  return (
    <section
      id="not-found-page"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181B] border border-[#D4AF37]/35 text-xs text-[#FCF6BA] mb-5">
        <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span className="font-semibold uppercase tracking-wider text-[11px]">
          Erro 404 • Endereço Não Encontrado
        </span>
      </div>

      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
        Página não encontrada
      </h1>

      <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto mb-8 leading-relaxed">
        O endereço acessado não existe ou foi movido. Navegue abaixo pelas páginas oficiais da
        Transportes Feiten para transfer privativo executivo na Serra Gaúcha.
      </p>

      <div className="mb-12">
        <AppLink
          to="/"
          id="not-found-home-btn"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#c49f2e] text-black font-bold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ir para a Página Inicial</span>
        </AppLink>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div className="luxury-card rounded-2xl p-6 bg-[#141417]">
          <h2 className="font-display text-lg font-bold text-white mb-4">
            Serviços de Transfer Executivo
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            {SERVICES_OFFERED.map((srv) => (
              <li key={srv.id}>
                <AppLink
                  to={`/servicos/${srv.slug}`}
                  className="flex items-center justify-between text-zinc-300 hover:text-[#FCF6BA] py-1"
                >
                  <span>{srv.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </AppLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="luxury-card rounded-2xl p-6 bg-[#141417]">
          <h2 className="font-display text-lg font-bold text-white mb-4">
            Cidades e Aeroportos Atendidos
          </h2>
          <div className="flex flex-wrap gap-2">
            {COVERAGE_CITIES.map((city) => (
              <AppLink
                key={city.id}
                to={`/cidades/${city.slug}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D0D0D] border border-zinc-800 hover:border-[#D4AF37]/60 text-xs text-zinc-300 hover:text-[#FCF6BA]"
              >
                <MapPin className="w-3 h-3 text-[#D4AF37]" />
                <span>{city.name}</span>
              </AppLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
