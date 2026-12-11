export const STORE_INFO = {
  name: 'Móveis Santa Catarina',
  instagramHandle: '@moveis.santacatarinanh',
  instagramUrl: 'https://www.instagram.com/moveis.santacatarinanh/',
  address: 'R. Dom Pedro II, 409 - Parque Vila Real, Novo Horizonte - SP, 14962-378',
  street: 'R. Dom Pedro II, 409',
  neighborhood: 'Parque Vila Real',
  cityState: 'Novo Horizonte - SP',
  cep: '14962-378',
  phoneDisplay: '(17) 99777-7060',
  phoneHref: 'tel:+5517997777060',
  whatsappUrl:
    'https://wa.me/5517997777060?partnertoken=eyJ0eXAiOiJKV1QiLCJhbGciOiJFUzI1NiJ9.eyJleHAiOjE3OTcwMDk3MDcsInVybCI6Imh0dHBzOi8vd2EubWUvNTUxNzk5Nzc3NzA2MCIsImlzcyI6Ikdvb2dsZSIsInBsYWNlaWQiOiJDaElKZnlPYWdhT1B2cFFSellIT2l0al93TjQiLCJpYXQiOjE3OTcwMDk0MDd9.gIskxlWnwNP8n30T042Hdv_ZRbp3KzxkcF-hpOTPCvgSwc0OAEAv2NOEWJg5G-TOUE4NAa1HXF1XHXjl7EF_2w',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Dom+Pedro+II,+409+-+Parque+Vila+Real,+Novo+Horizonte+-+SP,+14962-378',
};

export const STORE_ASSETS = {
  logoBlack: '/assets/moveis-logo-black.png',
  logoWhite: '/assets/moveis-logo-white.png',
  diningShowroom: '/assets/aistudio/Screenshot_20261211-141957.Instagram_a9befabe.png',
  outdoorDining: '/assets/aistudio/Screenshot_20261211-141754.Instagram_d87b741a.png',
  tvPanel: '/assets/aistudio/Screenshot_20261211-141820.Instagram_fca03487.png',
  kitchenIslandStools: '/assets/aistudio/Screenshot_20261211-141913.Instagram_ed3a8598.png',
  daymontWardrobe: '/assets/guarda-roupa-daymont.png',
  showroomFloor: '/assets/aistudio/IMG_68544771-4565-4f22-859f-08dcb2138b57_12fcc96e.jpg',
  anthuriumDining: '/assets/aistudio/IMG_78b3d244-6abf-49b2-bd7c-fdf47c4d9758_8d077719.jpg',
  storefrontTrucks: '/assets/aistudio/IMG_1a62df12-cc4f-4b53-88f3-abb63e83d6fe_4ae4b808.jpg',
};

export interface ScheduleDay {
  dayIndex: number; // 0 = Sunday ... 6 = Saturday
  dayName: string;
  hours: string;
  closed?: boolean;
}

export const OPENING_HOURS: ScheduleDay[] = [
  {dayIndex: 1, dayName: 'Segunda-feira', hours: '08:00 – 18:00'},
  {dayIndex: 2, dayName: 'Terça-feira', hours: '08:00 – 18:00'},
  {dayIndex: 3, dayName: 'Quarta-feira', hours: '08:00 – 18:00'},
  {dayIndex: 4, dayName: 'Quinta-feira', hours: '08:00 – 18:00'},
  {dayIndex: 5, dayName: 'Sexta-feira', hours: '08:00 – 18:00'},
  {dayIndex: 6, dayName: 'Sábado', hours: '08:00 – 13:00'},
  {dayIndex: 0, dayName: 'Domingo', hours: 'Fechado', closed: true},
];

export type CatalogCategory = 'todos' | 'jantar' | 'estar' | 'dormitorio' | 'cozinha';

export interface CatalogItem {
  id: string;
  title: string;
  category: Exclude<CatalogCategory, 'todos'>;
  categoryLabel: string;
  summary: string;
  specs: string;
  image: string;
  imageOrientation: 'square' | 'portrait' | 'landscape';
  availabilityNote: string;
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'mesa-couro-caramelo',
    title: 'Conjunto Sala de Jantar Madeira & Couro Caramelo',
    category: 'jantar',
    categoryLabel: 'Sala de Jantar',
    summary:
      'Mesa retangular em lâmina amadeirada com base central estruturada e 8 cadeiras estofadas em tom caramelo.',
    specs: '8 lugares · Base central · Pronta para visita em loja',
    image: STORE_ASSETS.diningShowroom,
    imageOrientation: 'square',
    availabilityNote: 'No showroom',
  },
  {
    id: 'mesa-externa-corda',
    title: 'Conjunto Mesa Externa em Madeira & Corda Náutica',
    category: 'cozinha',
    categoryLabel: 'Área Gourmet & Externa',
    summary:
      'Tampo em madeira ripada com pés metálicos geométricos e cadeiras de encosto trançado em corda náutica.',
    specs: 'Uso interno ou varanda · Resistência e conforto',
    image: STORE_ASSETS.outdoorDining,
    imageOrientation: 'square',
    availabilityNote: 'Sob encomenda',
  },
  {
    id: 'painel-tv-amadeirado',
    title: 'Painel Ripado & Estante para TV',
    category: 'estar',
    categoryLabel: 'Sala de Estar',
    summary:
      'Painel amadeirado escuro com prateleira superior, nichos inferiores abertos e prateleira central em vidro.',
    specs: 'Acabamento amadeirado · Nichos para eletrônicos',
    image: STORE_ASSETS.tvPanel,
    imageOrientation: 'square',
    availabilityNote: 'Consultar medidas',
  },
  {
    id: 'banquetas-ilha',
    title: 'Banquetas Altas Madeira & Assento Preto',
    category: 'cozinha',
    categoryLabel: 'Cozinha & Ilha',
    summary:
      'Estrutura em madeira maciça com encosto anatômico curvo e assento estofado preto para bancadas e ilhas.',
    specs: 'Altura bistrô/ilha · Encosto anatômico',
    image: STORE_ASSETS.kitchenIslandStools,
    imageOrientation: 'portrait',
    availabilityNote: 'Pronta entrega / Encomenda',
  },
  {
    id: 'guarda-roupa-daymont',
    title: 'Guarda-Roupa Daymont 6 Portas',
    category: 'dormitorio',
    categoryLabel: 'Dormitório',
    summary:
      'Guarda-roupa amplo disponível em 3 opções de cores, 3 configurações internas de montagem e puxadores longos.',
    specs: 'L 275 cm · A 250 cm · P 57 cm',
    image: STORE_ASSETS.daymontWardrobe,
    imageOrientation: 'portrait',
    availabilityNote: '3 opções de cores',
  },
];

export interface ShowroomSnapshot {
  id: string;
  src: string;
  title: string;
  caption: string;
}

export const SHOWROOM_SNAPSHOTS: ShowroomSnapshot[] = [
  {
    id: 'fachada-frota',
    src: STORE_ASSETS.storefrontTrucks,
    title: 'Loja & Frota Própria em Novo Horizonte',
    caption: 'Fachada da Móveis Santa Catarina com caminhões próprios para entrega e montagem na região.',
  },
  {
    id: 'salao-interno',
    src: STORE_ASSETS.showroomFloor,
    title: 'Showroom Completo na R. Dom Pedro II',
    caption: 'Exposição presencial de mesas, cadeiras, cristaleiras e estofados para conferir acabamentos de perto.',
  },
  {
    id: 'sala-anthurium',
    src: STORE_ASSETS.anthuriumDining,
    title: 'Linha Sala Anthurium',
    caption: 'Mesa com base oval escultórica em madeira acompanhada por cadeiras estofadas de linhas contemporâneas.',
  },
];

export function buildWhatsappUrl(customMessage?: string): string {
  if (!customMessage) return STORE_INFO.whatsappUrl;
  const separator = STORE_INFO.whatsappUrl.includes('?') ? '&' : '?';
  return `${STORE_INFO.whatsappUrl}${separator}text=${encodeURIComponent(customMessage)}`;
}
