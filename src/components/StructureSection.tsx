import {ArrowUpRight} from 'lucide-react';
import {ARENA_ASSETS, ARENA_INFO} from '../data/arenaData';

const STRUCTURE_POINTS = [
  {
    index: '01',
    title: 'Quadras de Areia Niveladas',
    description:
      'Areia selecionada para conforto articular, boa drenagem e consistência durante treinos e jogos intensos.',
  },
  {
    index: '02',
    title: 'Iluminação em Torres de LED',
    description:
      'Iluminação direcionada sem ofuscamento para manter a visibilidade da bola nos jogos do fim de tarde e noite.',
  },
  {
    index: '03',
    title: 'Área Coberta & Convivência',
    description:
      'Espaço sombreado junto às quadras para descansar entre os sets, reunir amigos e acompanhar as partidas.',
  },
  {
    index: '04',
    title: 'Fácil Acesso no Jardim Primavera',
    description:
      'Localizada na Av. Dr. Fernando Costa, 1651, uma das vias mais práticas de São José do Rio Preto.',
  },
];

export function StructureSection() {
  return (
    <section id="estrutura" className="py-16 lg:py-24 bg-white text-slate-900 border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Real Facade + Brand Presence */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0B1B3B] text-white rounded-xl p-6 sm:p-8">
            <div>
              <p className="text-sm font-semibold text-yellow-400">Estrutura da Arena</p>
              <h2
                className="mt-2 font-display font-extrabold tracking-tight text-white"
                style={{fontSize: 'clamp(1.85rem, 3vw, 2.65rem)', textWrap: 'balance'}}
              >
                Espaço pensado para quem vive o beach tennis em Rio Preto.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                Da fachada na Av. Dr. Fernando Costa às quadras iluminadas, cada área foi preparada para receber
                jogadores iniciantes, duplas frequentes e eventos esportivos.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3.5 items-stretch">
              <div className="rounded-lg overflow-hidden border border-white/15 bg-[#132954] aspect-[4/3]">
                <img
                  src={ARENA_ASSETS.facade}
                  alt="Fachada oficial da JAPA Beach Tennis em laranja e azul escuro"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-white/15 bg-[#132954] aspect-[4/3]">
                <img
                  src={ARENA_ASSETS.courtsWide}
                  alt="Vista ampla das quadras de areia e iluminação da JAPA Beach Tennis"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between gap-4">
              <span className="text-xs sm:text-sm text-slate-300">{ARENA_INFO.street}</span>
              <a
                href={ARENA_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-yellow-300 hover:text-yellow-200 transition-colors whitespace-nowrap shrink-0"
              >
                Ver no mapa
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: 2x2 Clean Hairline Grid of Facility Specs */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 content-center">
            {STRUCTURE_POINTS.map((point) => (
              <div
                key={point.index}
                className="p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-2xl font-extrabold text-orange-600 tabular-nums">
                    {point.index}.
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1B3B]">{point.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
