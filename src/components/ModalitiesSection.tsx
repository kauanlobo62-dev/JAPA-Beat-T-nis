import {ArrowUpRight, Check} from 'lucide-react';
import {useState} from 'react';
import {MODALITIES, ModalityCategory, buildWhatsappUrl} from '../data/arenaData';

interface ModalitiesSectionProps {
  onSelectInterest: (interest: string) => void;
}

const FILTER_OPTIONS: {id: ModalityCategory; label: string}[] = [
  {id: 'todos', label: 'Todos'},
  {id: 'quadras', label: 'Quadras'},
  {id: 'aulas', label: 'Aulas'},
  {id: 'eventos', label: 'Eventos'},
];

export function ModalitiesSection({onSelectInterest}: ModalitiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ModalityCategory>('todos');

  const visibleItems =
    activeFilter === 'todos' ? MODALITIES : MODALITIES.filter((item) => item.category === activeFilter);

  return (
    <section id="modalidades" className="py-16 lg:py-24 bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-sm font-semibold text-orange-600">Modalidades & Serviços</p>
            <h2
              className="mt-2 font-display font-extrabold tracking-tight text-[#0B1B3B]"
              style={{fontSize: 'clamp(2rem, 3.5vw, 3rem)', textWrap: 'balance'}}
            >
              Do primeiro contato com a raquete ao jogo noturno com a turma.
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filtrar modalidades"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start md:self-auto shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 ${
                    isActive
                      ? 'bg-[#0B1B3B] text-white'
                      : 'text-slate-700 hover:text-[#0B1B3B] hover:bg-white/60'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => {
            const spanClass =
              activeFilter === 'todos' && item.featured ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <article
                key={item.id}
                className={`${spanClass} bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-orange-300`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-sm text-slate-500">
                    <span>
                      <strong className="font-display text-lg text-orange-600 tabular-nums mr-2">
                        {item.number}.
                      </strong>
                      {item.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0B1B3B]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectInterest(item.prefillInterest)}
                    className="text-sm font-semibold text-[#0B1B3B] hover:text-orange-600 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Preencher pedido rápido
                  </button>

                  <a
                    href={buildWhatsappUrl(`Olá! Gostaria de informações sobre ${item.title} na JAPA Beach Tennis.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-orange-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Consultar no WhatsApp
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
