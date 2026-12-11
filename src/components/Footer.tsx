import {ARENA_INFO} from '../data/arenaData';

export function Footer() {
  return (
    <footer className="bg-[#071226] text-slate-300 border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-2xl font-extrabold text-white">{ARENA_INFO.name}</p>
          <p className="mt-1.5 text-sm text-slate-400">{ARENA_INFO.address}</p>
          <p className="mt-1 text-sm text-slate-400 tabular-nums">Telefone: {ARENA_INFO.phoneDisplay}</p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <a href="#modalidades" className="hover:text-yellow-300 transition-colors">
            Modalidades
          </a>
          <a href="#estrutura" className="hover:text-yellow-300 transition-colors">
            Estrutura
          </a>
          <a href="#galeria" className="hover:text-yellow-300 transition-colors">
            Galeria
          </a>
          <a href="#localizacao" className="hover:text-yellow-300 transition-colors">
            Localização
          </a>
          <a
            href={ARENA_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-orange-400 hover:text-orange-300 transition-colors"
          >
            WhatsApp
          </a>
        </nav>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-white/10 text-xs text-slate-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} {ARENA_INFO.name}. Todos os direitos reservados.</span>
        <span>São José do Rio Preto · SP</span>
      </div>
    </footer>
  );
}
