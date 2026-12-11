import {STORE_ASSETS, STORE_INFO} from '../data/storeData';

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <img
            src={STORE_ASSETS.logoWhite}
            alt="Móveis Santa Catarina"
            referrerPolicy="no-referrer"
            className="w-36 h-auto object-contain mb-3"
          />
          <p className="text-sm text-zinc-400">{STORE_INFO.address}</p>
          <p className="mt-1 text-sm text-zinc-400 tabular-nums">
            Seg a Sex 08:00–18:00 · Sáb 08:00–13:00 · Dom Fechado · {STORE_INFO.phoneDisplay}
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <a href="#catalogo" className="hover:text-blue-400 transition-colors">
            Catálogo
          </a>
          <a href="#showroom" className="hover:text-blue-400 transition-colors">
            Showroom
          </a>
          <a href="#horarios" className="hover:text-blue-400 transition-colors">
            Horários
          </a>
          <a href="#localizacao" className="hover:text-blue-400 transition-colors">
            Localização
          </a>
          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            {STORE_INFO.instagramHandle}
          </a>
          <a
            href={STORE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            WhatsApp
          </a>
        </nav>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-white/10 text-xs text-zinc-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} {STORE_INFO.name}. Todos os direitos reservados.</span>
        <span>Novo Horizonte · São Paulo</span>
      </div>
    </footer>
  );
}
