import {ArrowUpRight, Check, Copy, MapPin, Phone} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {ARENA_INFO, buildWhatsappUrl} from '../data/arenaData';

interface ContactLocationSectionProps {
  selectedInterest: string;
}

const INTEREST_OPTIONS = [
  'Locação de Quadra',
  'Aula Experimental / Treino',
  'Day Use / Play Aberto',
  'Torneio ou Confraternização',
];

const PERIOD_OPTIONS = ['Manhã', 'Tarde', 'Noite'];

export function ContactLocationSection({selectedInterest}: ContactLocationSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(selectedInterest || INTEREST_OPTIONS[0]);
  const [period, setPeriod] = useState(PERIOD_OPTIONS[2]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'address' | null>(null);

  useEffect(() => {
    if (selectedInterest) {
      setInterest(selectedInterest);
      setSubmittedMessage(null);
    }
  }, [selectedInterest]);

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
      setError('Informe um telefone ou WhatsApp válido com DDD.');
      return;
    }

    setError(null);
    const composed = [
      `Olá, JAPA Beach Tennis! Me chamo ${trimmedName}.`,
      `Interesse: ${interest}.`,
      `Preferência de turno: ${period}.`,
      `Meu telefone: ${phone.trim()}.`,
      notes.trim() ? `Observações: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    setSubmittedMessage(composed);
  };

  return (
    <section id="localizacao" className="py-16 lg:py-24 bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-8 border-b border-slate-200">
          <p className="text-sm font-semibold text-orange-600">Agendamento & Localização</p>
          <h2
            className="mt-2 font-display font-extrabold tracking-tight text-[#0B1B3B]"
            style={{fontSize: 'clamp(2rem, 3.5vw, 3rem)', textWrap: 'balance'}}
          >
            Reserve sua quadra ou agende uma aula experimental.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Validated WhatsApp Booking Builder Form */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#0B1B3B]">
                Solicitar horário pelo WhatsApp
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Preencha os dados abaixo para gerar a mensagem pronta para a equipe da arena.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="booking-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Seu nome
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex.: Lucas Ferreira"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B1B3B] focus:ring-2 focus:ring-orange-500/20"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    WhatsApp com DDD
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(17) 99999-9999"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B1B3B] focus:ring-2 focus:ring-orange-500/20"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-interest" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      O que você procura?
                    </label>
                    <select
                      id="booking-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B1B3B] focus:ring-2 focus:ring-orange-500/20"
                    >
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-slate-800 mb-1.5">Turno preferido</span>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                      {PERIOD_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPeriod(option)}
                          className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            period === option
                              ? 'bg-[#0B1B3B] text-white'
                              : 'text-slate-700 hover:bg-white'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-notes" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Dia desejado ou observação (opcional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Quinta-feira às 19h, dupla iniciante..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B1B3B] focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1B3B]"
                >
                  Preparar agendamento no WhatsApp
                </button>
              </form>
            </div>

            {submittedMessage ? (
              <div className="mt-6 p-4 rounded-xl bg-yellow-50 border border-yellow-300 space-y-3">
                <p className="text-sm font-semibold text-[#0B1B3B]">
                  Mensagem pronta para envio:
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{submittedMessage}</p>
                <a
                  href={buildWhatsappUrl(submittedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-orange-600 rounded-lg transition-colors"
                >
                  Abrir conversa no WhatsApp agora
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4 text-sm text-slate-600">
                <span>Prefere chamar direto?</span>
                <a
                  href={ARENA_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-orange-600 hover:text-orange-700 whitespace-nowrap shrink-0"
                >
                  Abrir WhatsApp oficial
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Official Address, Phone, Copy Actions & Architectural Map Diagram */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#0B1B3B] text-white rounded-xl p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-yellow-400">Onde estamos</p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                  {ARENA_INFO.name}
                </h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#132954] border border-white/15 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-yellow-300">Endereço oficial</p>
                      <p className="mt-1 text-sm sm:text-base text-white leading-snug">
                        {ARENA_INFO.address}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(ARENA_INFO.address, 'address')}
                    aria-label="Copiar endereço"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0B1B3B] hover:bg-white/10 text-slate-200 border border-white/15 shrink-0 cursor-pointer transition-colors"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-yellow-300" aria-hidden="true" />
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

                <div className="p-4 rounded-xl bg-[#132954] border border-white/15 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-yellow-400 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-yellow-300">Telefone & WhatsApp</p>
                      <a
                        href={ARENA_INFO.phoneHref}
                        className="mt-0.5 block text-base sm:text-lg font-bold text-white tabular-nums hover:text-yellow-300 transition-colors"
                      >
                        {ARENA_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(ARENA_INFO.phoneDisplay, 'phone')}
                    aria-label="Copiar telefone"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#0B1B3B] hover:bg-white/10 text-slate-200 border border-white/15 shrink-0 cursor-pointer transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-yellow-300" aria-hidden="true" />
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
              </div>

              {/* Custom Architectural Location Schematic (Resilient offline/sandbox friendly) */}
              <div className="rounded-xl overflow-hidden border border-white/15 bg-[#071226] p-4">
                <svg
                  viewBox="0 0 560 210"
                  role="img"
                  aria-label="Mapa esquemático da Av. Dr. Fernando Costa, 1651 no Jardim Primavera em São José do Rio Preto"
                  className="w-full h-auto"
                >
                  <rect width="560" height="210" fill="#071226" rx="8" />
                  {/* Grid blocks */}
                  <g stroke="#1E3A6E" strokeWidth="1">
                    <line x1="0" y1="55" x2="560" y2="55" />
                    <line x1="0" y1="155" x2="560" y2="155" />
                    <line x1="120" y1="0" x2="120" y2="210" />
                    <line x1="420" y1="0" x2="420" y2="210" />
                  </g>
                  {/* Main Avenue */}
                  <line x1="20" y1="108" x2="540" y2="108" stroke="#EA580C" strokeWidth="10" strokeLinecap="round" />
                  <line
                    x1="20"
                    y1="108"
                    x2="540"
                    y2="108"
                    stroke="#FACC15"
                    strokeWidth="1.5"
                    strokeDasharray="10 8"
                  />
                  {/* Cross street */}
                  <line x1="275" y1="16" x2="275" y2="194" stroke="#24437D" strokeWidth="7" strokeLinecap="round" />
                  {/* Arena Marker */}
                  <circle cx="275" cy="108" r="22" fill="#FACC15" fillOpacity="0.2" />
                  <circle cx="275" cy="108" r="11" fill="#FACC15" stroke="#0B1B3B" strokeWidth="3" />
                  {/* Labels */}
                  <text x="32" y="92" fill="#CBD5E1" fontSize="11" fontWeight="600">
                    Av. Dr. Fernando Costa
                  </text>
                  <text x="296" y="88" fill="#FACC15" fontSize="12" fontWeight="700">
                    JAPA Beach Tennis · Nº 1651
                  </text>
                  <text x="296" y="136" fill="#94A3B8" fontSize="11">
                    Jardim Primavera · São José do Rio Preto - SP
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={ARENA_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-[#0B1B3B] bg-yellow-400 hover:bg-yellow-300 rounded-lg transition-colors whitespace-nowrap"
              >
                Abrir no Google Maps
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={ARENA_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg transition-colors whitespace-nowrap"
              >
                Chamar no WhatsApp
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
