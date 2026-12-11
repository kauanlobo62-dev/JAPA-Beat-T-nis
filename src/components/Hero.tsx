import {ArrowUpRight, MapPin, Phone} from 'lucide-react';
import {ARENA_ASSETS, ARENA_INFO} from '../data/arenaData';

interface HeroProps {
  onNavigateContact: () => void;
}

export function Hero({onNavigateContact}: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0B1B3B] text-white border-b border-white/10"
    >
      {/* Subtle architectural sand-court SVG linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect x="120" y="70" width="1200" height="580" stroke="#FACC15" strokeWidth="2" />
        <line x1="720" y1="70" x2="720" y2="650" stroke="#EA580C" strokeWidth="3" strokeDasharray="10 10" />
        <line x1="120" y1="360" x2="1320" y2="360" stroke="#FACC15" strokeWidth="1.5" />
        <circle cx="720" cy="360" r="140" stroke="#FACC15" strokeWidth="1.5" />
      </svg>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Brand proposition & Primary CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-300 tracking-wide mb-4">
                {ARENA_INFO.neighborhood} · {ARENA_INFO.cityState}
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.02] max-w-2xl"
                style={{fontSize: 'clamp(2.65rem, 5vw, 4.4rem)', textWrap: 'balance'}}
              >
                Areia, energia e{' '}
                <span className="text-yellow-400">beach tennis</span> no coração de Rio Preto.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Quadras de areia com iluminação noturna, aulas para iniciantes e avançados e um ponto de encontro
                para jogar com a sua turma na {ARENA_INFO.street}.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={ARENA_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                Agendar pelo WhatsApp
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-yellow-300 bg-[#132954] hover:bg-[#1A356B] border border-yellow-400/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                Solicitar horário
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
              <a
                href={ARENA_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-yellow-300 transition-colors"
              >
                <MapPin className="w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
                <span>{ARENA_INFO.street} · {ARENA_INFO.neighborhood}</span>
              </a>
              <a
                href={ARENA_INFO.phoneHref}
                className="inline-flex items-center gap-2 tabular-nums hover:text-yellow-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-yellow-400 shrink-0" aria-hidden="true" />
                <span>{ARENA_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Official Emblem + Real Arena Photos framed at crisp native scale */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-3.5">
              {/* Official Logo Frame */}
              <div className="col-span-1 bg-white rounded-xl p-4 flex items-center justify-center border border-white/20">
                <img
                  src={ARENA_ASSETS.logo}
                  alt="Logotipo oficial JAPA Beach Tennis"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[165px] h-auto object-contain"
                />
              </div>

              {/* Action Photo 1: Ball on sand */}
              <div className="col-span-1 rounded-xl overflow-hidden bg-[#132954] border border-white/15 aspect-[4/3]">
                <img
                  src={ARENA_ASSETS.ballSand}
                  alt="Bola oficial de beach tennis na areia da JAPA Beach Tennis"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Action Photo 2: Doubles match wide */}
              <div className="col-span-2 relative rounded-xl overflow-hidden bg-[#132954] border border-white/15 h-48 sm:h-52">
                <img
                  src={ARENA_ASSETS.doublesMatch}
                  alt="Partida em dupla nas quadras de areia da JAPA Beach Tennis"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071226]/90 via-[#071226]/25 to-transparent flex items-end p-4">
                  <p className="text-xs sm:text-sm font-medium text-white">
                    Partidas reais nas quadras do Jardim Primavera · São José do Rio Preto
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column info strip directly below the hero split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-white/15 rounded-xl bg-[#132954]/80 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          <div className="p-5">
            <p className="text-xs font-medium text-yellow-300">Estrutura</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">Quadras de Areia</p>
            <p className="mt-0.5 text-xs text-slate-300">Piso tratado e redes oficiais</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-orange-400">Turnos</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">Jogos Diurnos e Noturnos</p>
            <p className="mt-0.5 text-xs text-slate-300">Torres com iluminação em LED</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-yellow-300">Atendimento</p>
            <p className="mt-1 font-display text-2xl font-bold text-white tabular-nums">{ARENA_INFO.phoneDisplay}</p>
            <p className="mt-0.5 text-xs text-slate-300">Reserva rápida via WhatsApp</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-orange-400">Endereço</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">Fernando Costa, 1651</p>
            <p className="mt-0.5 text-xs text-slate-300">Jardim Primavera · CEP 15061-375</p>
          </div>
        </div>
      </div>
    </section>
  );
}
