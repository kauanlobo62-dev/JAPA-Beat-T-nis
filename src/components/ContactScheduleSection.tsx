import {ArrowUpRight, Check, Clock, Copy, Instagram, MapPin, Phone} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {OPENING_HOURS, STORE_INFO, buildWhatsappUrl} from '../data/storeData';

interface ContactScheduleSectionProps {
  selectedProduct: string;
}

const INTEREST_OPTIONS = [
  'Conjunto Sala de Jantar Madeira & Couro Caramelo',
  'Conjunto Mesa Externa em Madeira & Corda Náutica',
  'Painel Ripado & Estante para TV',
  'Banquetas Altas Madeira & Assento Preto',
  'Guarda-Roupa Daymont 6 Portas',
  'Outro móvel / Visita ao showroom',
];

function getSaoPauloDayIndex(): number {
  try {
    const weekday = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'short',
    }).format(new Date());
    const map: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    return map[weekday] ?? new Date().getDay();
  } catch {
    return new Date().getDay();
  }
}

export function ContactScheduleSection({selectedProduct}: ContactScheduleSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(selectedProduct || INTEREST_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'address' | null>(null);

  const todayIndex = getSaoPauloDayIndex();

  useEffect(() => {
    if (selectedProduct) {
      setInterest(selectedProduct);
      setSubmittedMessage(null);
    }
  }, [selectedProduct]);

  const handleCopy = async (value: string, field: 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Informe seu nome para preparar o atendimento.');
      return;
    }
    if (digits.length < 10) {
      setError('Informe um WhatsApp ou telefone válido com DDD.');
      return;
    }

    setError(null);
    const composed = [
      `Olá, Móveis Santa Catarina! Me chamo ${trimmedName}.`,
      `Interesse: ${interest}.`,
      `Meu telefone: ${phone.trim()}.`,
      notes.trim() ? `Observações: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    setSubmittedMessage(composed);
  };

  return (
    <section id="horarios" className="py-16 lg:py-24 bg-white text-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Part 1: Opening Hours + Quote Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Exact 7-Day Opening Hours */}
          <div className="lg:col-span-5 bg-zinc-50 border border-zinc-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-blue-600">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Horário de Atendimento</span>
              </div>
              <h2
                className="mt-2 font-display font-bold tracking-tight text-zinc-950"
                style={{fontSize: 'clamp(1.85rem, 3vw, 2.45rem)', textWrap: 'balance'}}
              >
                Showroom aberto de segunda a sábado.
              </h2>

              <dl className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
                {OPENING_HOURS.map((item) => {
                  const isToday = item.dayIndex === todayIndex;
                  return (
                    <div
                      key={item.dayName}
                      className={`py-3 px-2.5 flex items-center justify-between gap-4 rounded-md ${
                        isToday ? 'bg-blue-50' : ''
                      }`}
                    >
                      <dt className="text-sm font-semibold text-zinc-950 flex items-center gap-2">
                        <span>{item.dayName}</span>
                        {isToday && <span className="text-xs font-bold text-blue-700">· Hoje</span>}
                      </dt>
                      <dd
                        className={`text-sm font-semibold tabular-nums ${
                          item.closed ? 'text-zinc-500' : 'text-zinc-950'
                        }`}
                      >
                        {item.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-200 flex items-center justify-between gap-4 text-sm">
              <span className="text-zinc-600">Dúvidas sobre entregas?</span>
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Chamar no WhatsApp
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Validated WhatsApp Quote Builder Form */}
          <div className="lg:col-span-7 bg-zinc-50 border border-zinc-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-600">Orçamento Direto</p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-zinc-950">
                Solicitar orçamento ou visita pelo WhatsApp
              </h3>
              <p className="mt-1.5 text-sm text-zinc-600">
                Preencha os dados abaixo para gerar uma mensagem pronta para nossa equipe em Novo Horizonte.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-name" className="block text-sm font-semibold text-zinc-900 mb-1.5">
                      Seu nome
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: Fernanda Lima"
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className="block text-sm font-semibold text-zinc-900 mb-1.5">
                      WhatsApp com DDD
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(17) 99999-9999"
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-950 tabular-nums bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-interest" className="block text-sm font-semibold text-zinc-900 mb-1.5">
                    Móvel ou ambiente de interesse
                  </label>
                  <select
                    id="quote-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 focus:ring-2 focus:ring-blue-500/20"
                  >
                    {INTEREST_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="quote-notes" className="block text-sm font-semibold text-zinc-900 mb-1.5">
                    Medidas, cor desejada ou observações (opcional)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Gostaria de saber o valor à vista e prazo de entrega..."
                    className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
                >
                  Preparar atendimento no WhatsApp
                </button>
              </form>
            </div>

            {submittedMessage && (
              <div className="mt-6 p-4 rounded-xl bg-zinc-950 text-white space-y-3">
                <p className="text-sm font-semibold text-blue-400">Mensagem pronta para envio:</p>
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">{submittedMessage}</p>
                <a
                  href={buildWhatsappUrl(submittedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  Abrir conversa no WhatsApp agora
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Part 2: Black Architectural Location Block */}
        <div
          id="localizacao"
          className="bg-zinc-950 text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-sm font-semibold text-blue-400">Localização & Contato</p>
              <h2
                className="mt-1.5 font-display font-bold text-white"
                style={{fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', textWrap: 'balance'}}
              >
                R. Dom Pedro II, 409 — Parque Vila Real, Novo Horizonte.
              </h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Venha conferir nosso showroom presencialmente ou fale diretamente com nossa equipe pelo WhatsApp.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-blue-400">Endereço oficial</p>
                    <p className="mt-1 text-sm sm:text-base text-white leading-snug">{STORE_INFO.address}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(STORE_INFO.address, 'address')}
                  aria-label="Copiar endereço"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-950 hover:bg-zinc-800 text-zinc-200 border border-white/15 shrink-0 cursor-pointer transition-colors"
                >
                  {copiedField === 'address' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-blue-400">Telefone & WhatsApp</p>
                      <a
                        href={STORE_INFO.phoneHref}
                        className="mt-0.5 block text-sm sm:text-base font-bold text-white tabular-nums hover:text-blue-400 transition-colors"
                      >
                        {STORE_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(STORE_INFO.phoneDisplay, 'phone')}
                    aria-label="Copiar telefone"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-zinc-950 hover:bg-zinc-800 text-zinc-200 border border-white/15 shrink-0 cursor-pointer transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-zinc-900 border border-white/10 hover:border-blue-500/60 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Instagram className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-blue-400">Instagram</p>
                      <p className="mt-0.5 text-sm font-bold text-white truncate">
                        {STORE_INFO.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="rounded-xl overflow-hidden border border-white/15 bg-zinc-900 p-4 flex-1 flex items-center">
              <svg
                viewBox="0 0 560 220"
                role="img"
                aria-label="Mapa esquemático da R. Dom Pedro II, 409 no Parque Vila Real em Novo Horizonte"
                className="w-full h-auto"
              >
                <rect width="560" height="220" fill="#18181B" rx="8" />
                <g stroke="#27272A" strokeWidth="1">
                  <line x1="0" y1="55" x2="560" y2="55" />
                  <line x1="0" y1="165" x2="560" y2="165" />
                  <line x1="130" y1="0" x2="130" y2="220" />
                  <line x1="430" y1="0" x2="430" y2="220" />
                </g>
                <line x1="24" y1="112" x2="536" y2="112" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="10" strokeLinecap="round" />
                <line
                  x1="24"
                  y1="112"
                  x2="536"
                  y2="112"
                  stroke="#3B82F6"
                  strokeWidth="2"
                  strokeDasharray="10 8"
                />
                <line x1="275" y1="18" x2="275" y2="202" stroke="#3F3F46" strokeWidth="8" strokeLinecap="round" />
                <circle cx="275" cy="112" r="24" fill="#2563EB" fillOpacity="0.25" />
                <circle cx="275" cy="112" r="11" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="3" />
                <text x="34" y="94" fill="#E4E4E7" fontSize="11" fontWeight="600">
                  R. Dom Pedro II
                </text>
                <text x="298" y="90" fill="#FFFFFF" fontSize="13" fontWeight="700">
                  Móveis Santa Catarina · Nº 409
                </text>
                <text x="298" y="140" fill="#A1A1AA" fontSize="11">
                  Parque Vila Real · Novo Horizonte - SP · 14962-378
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap"
              >
                Abrir no Google Maps
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
              >
                Falar no WhatsApp
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
