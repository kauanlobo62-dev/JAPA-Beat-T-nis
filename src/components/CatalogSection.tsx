import {ArrowUpRight, Expand, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {CATALOG_ITEMS, CatalogCategory, CatalogItem, buildWhatsappUrl} from '../data/storeData';

interface CatalogSectionProps {
  onRequestQuote: (itemTitle: string) => void;
}

const CATEGORY_TABS: {id: CatalogCategory; label: string}[] = [
  {id: 'todos', label: 'Todos'},
  {id: 'jantar', label: 'Salas de Jantar'},
  {id: 'estar', label: 'Estar & TV'},
  {id: 'dormitorio', label: 'Dormitórios'},
  {id: 'cozinha', label: 'Cozinha & Externa'},
];

export function CatalogSection({onRequestQuote}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('todos');
  const [previewItem, setPreviewItem] = useState<CatalogItem | null>(null);

  const visibleItems =
    activeCategory === 'todos'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!previewItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewItem]);

  return (
    <section id="catalogo" className="py-16 lg:py-24 bg-white text-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200">
          <div>
            <p className="text-sm font-semibold text-blue-600">Catálogo em Destaque</p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-zinc-950"
              style={{fontSize: 'clamp(2rem, 3.5vw, 2.9rem)', textWrap: 'balance'}}
            >
              Peças selecionadas para sala, dormitório e área gourmet.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar móveis por ambiente"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg border border-zinc-200 self-start md:self-auto shrink-0"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-zinc-950 text-white'
                      : 'text-zinc-700 hover:text-zinc-950 hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform Retail Product Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-blue-500/60"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  aria-label={`Ampliar foto de ${item.title}`}
                  className="relative w-full aspect-[4/3] bg-zinc-100 overflow-hidden block cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center rounded-lg bg-zinc-950/80 text-white border border-white/20 group-hover:bg-blue-600 transition-colors">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                    <span className="text-blue-600 font-semibold">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.availabilityNote}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-zinc-950 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{item.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-zinc-100 space-y-4">
                <p className="text-xs font-medium text-zinc-500 tabular-nums">{item.specs}</p>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(item.title)}
                    className="text-sm font-semibold text-zinc-950 hover:text-blue-600 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Pedir orçamento
                  </button>

                  <a
                    href={buildWhatsappUrl(`Olá, Móveis Santa Catarina! Gostaria de consultar valores e disponibilidade de: ${item.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-zinc-950 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Consultar no WhatsApp
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Product Detail Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-2xl bg-white text-zinc-950 border border-zinc-200 rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200">
              <div>
                <p className="text-xs font-semibold text-blue-600">{previewItem.categoryLabel}</p>
                <h3 className="text-lg font-bold text-zinc-950">{previewItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Fechar visualização"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-zinc-700 hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-zinc-100 flex items-center justify-center p-4 max-h-[65vh]">
              <img
                src={previewItem.image}
                alt={previewItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[58vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="px-5 py-4 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-zinc-700">{previewItem.summary}</p>
                <p className="mt-1 text-xs font-medium text-zinc-500 tabular-nums">{previewItem.specs}</p>
              </div>
              <a
                href={buildWhatsappUrl(`Olá! Tenho interesse em: ${previewItem.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Consultar preço
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
