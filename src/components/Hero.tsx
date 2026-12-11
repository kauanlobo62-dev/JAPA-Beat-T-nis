import {ArrowUpRight, Instagram, MapPin, Phone} from 'lucide-react';
import {STORE_ASSETS, STORE_INFO} from '../data/storeData';

interface HeroProps {
  onExploreCatalog: () => void;
}

export function Hero({onExploreCatalog}: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-zinc-950 text-white border-b border-white/10"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Storefront Proposition & Primary CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-blue-400 tracking-wide mb-4">
                {STORE_INFO.neighborhood} · {STORE_INFO.cityState} · {STORE_INFO.instagramHandle}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.06] max-w-2xl"
                style={{fontSize: 'clamp(2.45rem, 4.4vw, 3.9rem)', textWrap: 'balance'}}
              >
                Móveis com presença e acabamento para{' '}
                <span className="text-blue-400">cada ambiente da sua casa.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Conjuntos de jantar em madeira, painéis para TV, guarda-roupas, banquetas gourmet e linha
                externa com atendimento presencial na {STORE_INFO.street}.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Falar no WhatsApp
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-zinc-900 hover:bg-zinc-800 border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                Ver catálogo em destaque
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-zinc-300">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>{STORE_INFO.street} · {STORE_INFO.neighborhood}</span>
              </a>
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 tabular-nums hover:text-blue-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>{STORE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <Instagram className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>{STORE_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Large Transparent Official Logo (no box) + Showroom Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-center lg:justify-start">
              <img
                src={STORE_ASSETS.logoWhite}
                alt="Logotipo oficial Móveis Santa Catarina"
                referrerPolicy="no-referrer"
                className="w-56 sm:w-64 h-auto object-contain"
              />
            </div>

            <div className="rounded-xl overflow-hidden border border-white/15 bg-zinc-900">
              <img
                src={STORE_ASSETS.diningShowroom}
                alt="Mesa de jantar em madeira com cadeiras em couro caramelo no showroom da Móveis Santa Catarina"
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-72 object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column info strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-white/15 rounded-xl bg-zinc-900/90 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          <div className="p-5">
            <p className="text-xs font-medium text-blue-400">Segunda a Sexta</p>
            <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">08:00 – 18:00</p>
            <p className="mt-0.5 text-xs text-zinc-400">Atendimento presencial em loja</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-blue-400">Sábado</p>
            <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">08:00 – 13:00</p>
            <p className="mt-0.5 text-xs text-zinc-400">Domingo fechado</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-blue-400">Logística Própria</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">Entrega na Região</p>
            <p className="mt-0.5 text-xs text-zinc-400">Frota própria em Novo Horizonte</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-blue-400">WhatsApp Direto</p>
            <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">{STORE_INFO.phoneDisplay}</p>
            <p className="mt-0.5 text-xs text-zinc-400">Orçamentos e fotos reais</p>
          </div>
        </div>
      </div>
    </section>
  );
}
