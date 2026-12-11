import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {GALLERY_PHOTOS} from '../data/arenaData';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section id="galeria" className="py-16 lg:py-24 bg-[#0B1B3B] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/15">
          <div>
            <p className="text-sm font-semibold text-yellow-400">Galeria da Arena</p>
            <h2
              className="mt-2 font-display font-extrabold tracking-tight text-white"
              style={{fontSize: 'clamp(2rem, 3.5vw, 3rem)', textWrap: 'balance'}}
            >
              Clima real das quadras da JAPA Beach Tennis.
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            Clique em qualquer fotografia para ampliar os detalhes das partidas, da areia e da estrutura no Jardim
            Primavera.
          </p>
        </div>

        {/* Balanced gallery grid sized cleanly to keep attached Google Business photos crisp */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group text-left rounded-xl overflow-hidden bg-[#132954] border border-white/15 hover:border-yellow-400/70 transition-colors flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-yellow-400 ${
                photo.aspect === 'portrait' ? 'sm:row-span-1' : ''
              }`}
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#071226]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071226]/70 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#071226]/80 text-white border border-white/20 opacity-90 group-hover:bg-orange-600 transition-colors">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-yellow-300 font-medium">{photo.locationLabel}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">{photo.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">{photo.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#071226]/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#132954] border border-white/20 rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/15">
              <div>
                <p className="text-xs text-yellow-300">{activePhoto.locationLabel}</p>
                <h3 className="font-display text-xl font-bold text-white">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fechar visualização"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#071226] flex items-center justify-center p-6 min-h-[300px] max-h-[65vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[55vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-white/15">
              <p className="text-sm text-slate-200">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Foto anterior"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#0B1B3B] hover:bg-orange-600 text-white border border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)}
                  aria-label="Próxima foto"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#0B1B3B] hover:bg-orange-600 text-white border border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
