import {SHOWROOM_SNAPSHOTS} from '../data/storeData';

export function ShowroomSection() {
  return (
    <section id="showroom" className="py-16 lg:py-24 bg-zinc-50 text-zinc-950 border-y border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-zinc-200">
          <div>
            <p className="text-sm font-semibold text-blue-600">Showroom & Entrega Própria</p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-zinc-950"
              style={{fontSize: 'clamp(1.9rem, 3.3vw, 2.75rem)', textWrap: 'balance'}}
            >
              Atendimento presencial na R. Dom Pedro II e frota própria na região.
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md">
            Visite nossa loja física em Novo Horizonte para conhecer tecidos, madeiras e medidas ao vivo.
          </p>
        </div>

        {/* Clean 3-column framed showcase matching native 4:3 showroom thumbnails */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SHOWROOM_SNAPSHOTS.map((photo) => (
            <figure
              key={photo.id}
              className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-zinc-100 overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="p-5 flex-1">
                <h3 className="text-base font-bold text-zinc-950">{photo.title}</h3>
                <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
