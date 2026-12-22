import { useState } from 'react';
import { motion } from 'motion/react';

const freeFeatures = [
  { text: "Unbegrenzt eigene Rezepte erstellen" },
  { text: "30 Rezeptimporte zum Start für Social Media, Websites und Fotos zusammen" },
  { text: "Unbegrenzt Kategorien & Favoriten" },
  { text: "Unbegrenzt Wochenpläne & Einkaufslisten" },
  { text: "Kochmodus & Portionen-Umrechner" },
  { text: "Automatische Cloud-Synchronisierung" },
  { text: "Werbefreie Erfahrung" },
];

const proFeatures = [
  { text: "Alles aus Free inklusive" },
  { text: "Unbegrenzt Social-Media- & Website-Imports" },
  { text: "Unbegrenzt KI-Foto-Scans" },
  { text: "Instagram, TikTok, Facebook & Websites" },
  { text: "Jederzeit kündbar – keine Mindestlaufzeit" },
];

const CheckIcon = () => (
  <div className="bg-brand/20 p-1 rounded-full shrink-0 mt-0.5">
    <svg className="w-3.5 h-3.5 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
    </svg>
  </div>
);

function FreeCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
      <div>
        <h3 className="text-xl font-semibold leading-none tracking-tight text-slate-900">Free</h3>
        <p className="text-sm text-slate-600 mt-1.5">Für den Start – dauerhaft kostenlos.</p>
        <p className="text-3xl font-bold mt-4 mb-2">KOSTENLOS</p>
      </div>
      <div className="mt-4">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">Was ist enthalten?</h4>
        <ul className="flex flex-col gap-2.5 mb-6">
          {freeFeatures.map((feature, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <CheckIcon />
              <p className="text-sm md:text-base text-slate-700 leading-snug">{feature.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto">
        <a
          href="#download"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm md:text-base font-semibold transition-all border-2 border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 text-slate-900 h-11 px-5 w-full"
        >
          Kostenlos starten
        </a>
      </div>
    </div>
  );
}

function ProCard({ price, period, isAnnual }: { price: string; period: string; isAnnual: boolean }) {
  return (
    <div className="relative rounded-2xl p-[3px] bg-gradient-to-br from-brand via-brand/80 to-emerald-400 h-full">
      <div className="bg-white rounded-xl p-6 flex flex-col h-full shadow-lg">
        <div>
          <h3 className="text-xl font-semibold leading-none tracking-tight text-slate-900 flex gap-2 items-center">
            <span className="relative" style={{ width: 22, height: 22 }}>
              <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="url(#gradient)" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
              </svg>
              <svg className="w-2 h-2 absolute right-0 top-0" fill="none" viewBox="0 0 24 24" stroke="url(#gradient)" strokeWidth={4}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
              </svg>
              <svg className="w-1.5 h-1.5 absolute left-px bottom-px" fill="none" viewBox="0 0 24 24" stroke="url(#gradient)" strokeWidth={4}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
              </svg>
              <svg width="0" height="0">
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="50%" stopColor="#16a34a" />
                    <stop offset="100%" stopColor="#15803d" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            Pro
          </h3>
          <p className="text-sm text-slate-600 mt-1.5">Importiere und scanne ohne Limit.</p>
          <div className="flex items-baseline gap-2 mt-4 mb-2">
            <p className="text-4xl font-bold text-brand">
              {price}
              <span className="text-sm font-medium text-slate-500 ml-1.5">{period}</span>
            </p>
            {isAnnual && (
              <span className="rounded-full bg-brand/20 px-2 py-0.5 text-xs font-semibold text-slate-700">
                −30 %
              </span>
            )}
          </div>
        </div>
        <div className="mt-4">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">Was ist enthalten?</h4>
          <ul className="flex flex-col gap-2.5 mb-6">
            {proFeatures.map((feature, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <CheckIcon />
                <p className="text-sm md:text-base text-slate-700 leading-snug">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto">
          <a
            href="#download"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm md:text-base font-semibold transition-all bg-brand text-white hover:bg-brand/90 h-11 px-5 w-full shadow-md shadow-brand/25"
          >
            Jetzt upgraden
          </a>
        </div>
      </div>
    </div>
  );
}

type Billing = 'monthly' | 'annual';

export function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly');
  const isAnnual = billing === 'annual';

  return (
    <section id="pricing" className="py-12 lg:py-20" style={{ backgroundColor: '#ffffff' }}>
      <div className="site-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <h2 className="font-black tracking-tight text-slate-900 mb-4">
            Pläne & <span className="text-brand">Preise</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600">
            Keine Werbung. Kein Datenverkauf. 100% von Nutzern finanziert.
          </p>
        </motion.div>

        {/* Pricing Cards + Pro-only Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 max-w-3xl mx-auto"
        >
          {/* Free Card */}
          <div className="md:col-start-1 md:row-start-2 h-full">
            <FreeCard />
          </div>

          {/* Toggle nur über der rechten Pro-Card */}
          <div className="flex justify-center mt-4 md:mt-0 md:col-start-2 md:row-start-1">
            <div
              role="group"
              aria-label="Abrechnungszeitraum auswählen"
              className="flex items-center justify-center rounded-full bg-slate-100 p-1 text-slate-600 w-full max-w-[230px]"
            >
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                aria-pressed={!isAnnual}
                className={`flex-1 inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                  !isAnnual ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monatlich
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                aria-pressed={isAnnual}
                className={`flex-1 inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                  isAnnual ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Jährlich
              </button>
            </div>
          </div>

          {/* Pro Card */}
          <div className="md:col-start-2 md:row-start-2 h-full">
            <ProCard
              price={isAnnual ? '24,99€' : '2,99€'}
              period={isAnnual ? '/Jahr' : '/Monat'}
              isAnnual={isAnnual}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
