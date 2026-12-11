export const ARENA_INFO = {
  name: 'JAPA Beach Tennis',
  shortName: 'JAPA',
  address: 'Av. Dr. Fernando Costa, 1651 - Jardim Primavera, São José do Rio Preto - SP, 15061-375',
  street: 'Av. Dr. Fernando Costa, 1651',
  neighborhood: 'Jardim Primavera',
  cityState: 'São José do Rio Preto - SP',
  cep: '15061-375',
  phoneDisplay: '(17) 99783-6868',
  phoneHref: 'tel:+5517997836868',
  whatsappUrl:
    'https://wa.me/5517997836868?partnertoken=eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJHb29nbGUiLCJpYXQiOjE3OTY5OTM5MDUsImV4cCI6MTc5Njk5NDIwNSwidXJsIjoiaHR0cHM6Ly93YS5tZS81NTE3OTk3ODM2ODY4IiwicGxhY2VpZCI6IkNoSUpwM0h4VXZWVHZKUVJZcVVmeTM0aTJVQSJ9.PE-U4ya4EbWP-aukHKcz0kyiY5V9x3Hg6UBBqOuf8rMv7HegpxkgaRg4NHlAsBbjSCDGmV2qtb_osJXCwqPQyg',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Dr.+Fernando+Costa,+1651+-+Jardim+Primavera,+S%C3%A3o+Jos%C3%A9+do+Rio+Preto+-+SP,+15061-375',
};

export const ARENA_ASSETS = {
  logo: '/assets/aistudio/IMG_30a11912-31d4-4481-8227-8e5c872aea50_288abbe4.jpg',
  facade: '/assets/aistudio/IMG_4414c897-1e4f-4a97-82be-169423dbaa2a_8a104af4.jpg',
  ballSand: '/assets/aistudio/IMG_5cb3957e-f368-4391-a932-e275a485781a_222ce514.jpg',
  courtsWide: '/assets/aistudio/IMG_de1bdb7d-f2b0-4b5d-ac3a-b4623861be1e_6bc47bf6.jpg',
  doublesMatch: '/assets/aistudio/IMG_8afe056a-bd2e-454b-8742-43ba8edc3152_c965d537.jpg',
  racketSun: '/assets/aistudio/IMG_1595aa19-e455-487e-80b2-4695c3ad4ccc_6933389d.jpg',
};

export type ModalityCategory = 'todos' | 'quadras' | 'aulas' | 'eventos';

export interface ModalityItem {
  id: string;
  number: string;
  category: Exclude<ModalityCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  description: string;
  details: string[];
  featured?: boolean;
  prefillInterest: string;
}

export const MODALITIES: ModalityItem[] = [
  {
    id: 'locacao',
    number: '01',
    category: 'quadras',
    categoryLabel: 'Quadras',
    title: 'Locação de Quadras de Areia',
    description:
      'Reserve sua quadra por hora com a sua turma em piso de areia tratada, rede oficial e iluminação preparada para jogos diurnos e noturnos.',
    details: ['Agendamento avulso ou mensalista', 'Iluminação noturna nas quadras', 'Área de convivência e descanso'],
    featured: true,
    prefillInterest: 'Locação de Quadra',
  },
  {
    id: 'aulas',
    number: '02',
    category: 'aulas',
    categoryLabel: 'Aulas',
    title: 'Aulas & Treinos Técnicos',
    description:
      'Acompanhamento prático para quem está pegando na raquete pela primeira vez ou quer evoluir saque, voleio e posicionamento em dupla.',
    details: ['Turmas por nível e individuais', 'Foco em fundamentos e tática de jogo', 'Empréstimo de raquete para iniciantes'],
    featured: false,
    prefillInterest: 'Aula Experimental / Treino',
  },
  {
    id: 'dayuse',
    number: '03',
    category: 'quadras',
    categoryLabel: 'Day Use',
    title: 'Play Aberto & Day Use',
    description:
      'Participe de rodízios e jogos abertos para conhecer outros atletas de Rio Preto, manter o ritmo na semana e aproveitar o clima da arena.',
    details: ['Rodízio dinâmico de duplas', 'Ambiente acolhedor para todos os níveis', 'Integração com a comunidade local'],
    featured: false,
    prefillInterest: 'Day Use / Play Aberto',
  },
  {
    id: 'eventos',
    number: '04',
    category: 'eventos',
    categoryLabel: 'Eventos',
    title: 'Torneios & Confraternizações',
    description:
      'Espaço preparado na Av. Dr. Fernando Costa para campeonatos internos, clínicas de fim de semana, aniversários e encontros de empresas.',
    details: ['Estrutura completa de quadras e área coberta', 'Suporte na organização das chaves', 'Espaço para convidados e confraternização'],
    featured: true,
    prefillInterest: 'Torneio ou Confraternização',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  locationLabel: string;
  aspect: 'landscape' | 'portrait';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'doubles',
    src: ARENA_ASSETS.doublesMatch,
    title: 'Partidas em Dupla',
    caption: 'Jogos dinâmicos com quadras cercadas e área de convivência ao fundo.',
    locationLabel: 'Quadra Principal · JAPA Beach Tennis',
    aspect: 'landscape',
  },
  {
    id: 'courts',
    src: ARENA_ASSETS.courtsWide,
    title: 'Complexo de Quadras',
    caption: 'Múltiplas quadras de areia com torres de iluminação e deck coberto.',
    locationLabel: 'Av. Dr. Fernando Costa, 1651',
    aspect: 'landscape',
  },
  {
    id: 'ball',
    src: ARENA_ASSETS.ballSand,
    title: 'Areia & Precisão',
    caption: 'Areia nivelada e bolas oficiais para treinos e partidas competitivas.',
    locationLabel: 'Piso de Areia · Jardim Primavera',
    aspect: 'landscape',
  },
  {
    id: 'facade',
    src: ARENA_ASSETS.facade,
    title: 'Fachada da Arena',
    caption: 'Acesso direto pela Av. Dr. Fernando Costa no Jardim Primavera.',
    locationLabel: 'Entrada Oficial · São José do Rio Preto',
    aspect: 'landscape',
  },
  {
    id: 'racket',
    src: ARENA_ASSETS.racketSun,
    title: 'Sol e Energia na Quadra',
    caption: 'Clima aberto, sol e iluminação pronta para estender os jogos à noite.',
    locationLabel: 'Área Aberta · Rio Preto - SP',
    aspect: 'portrait',
  },
];

export function buildWhatsappUrl(customMessage?: string): string {
  if (!customMessage) return ARENA_INFO.whatsappUrl;
  const separator = ARENA_INFO.whatsappUrl.includes('?') ? '&' : '?';
  return `${ARENA_INFO.whatsappUrl}${separator}text=${encodeURIComponent(customMessage)}`;
}
