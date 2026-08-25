export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="site-container pt-12 pb-8 lg:pt-16 lg:pb-10">

        {/* Top: Logo + Links */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16 mb-12">

          {/* Brand */}
          <div className="flex flex-col gap-4 lg:max-w-xs">
            <img src="/green-logo.webp" alt="Cookly" className="h-8 w-auto self-start" width="1792" height="576" />
            <p className="text-slate-600 text-sm leading-relaxed">
              Alle deine Rezepte. Ein Ort. Importiere, organisiere und teile deine Lieblingsrezepte
            </p>
            <a href="#" className="inline-block mt-2 hover:opacity-90 transition-opacity self-start">
              <img
                src="/GetItOnGooglePlay.png"
                alt="Jetzt bei Google Play"
                className="h-10 w-auto"
                width="478"
                height="142"
              />
            </a>
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:gap-16">
            <div>
              <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">Produkt</h3>
              <ul className="flex flex-col gap-2.5">
                <li><a href="/#features" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Importieren</a></li>
                <li><a href="/#photo-feature" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Digitalisieren</a></li>
                <li><a href="/#ingredient-search" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Suchen</a></li>
                <li><a href="/#meal-planner" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Wochenplan</a></li>
                <li><a href="/#shopping-list" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Einkaufsliste</a></li>
                <li><a href="/#pricing" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Preise</a></li>
                <li><a href="/#faq" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">Rechtliches</h3>
              <ul className="flex flex-col gap-2.5">
                <li><a href="/impressum" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Impressum</a></li>
                <li><a href="/privacy" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Datenschutz</a></li>
                <li><a href="/terms" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">Nutzungsbedingungen</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">Kontakt</h3>
              <ul className="flex flex-col gap-2.5">
                <li><a href="mailto:aimpact.agency@gmail.com" className="text-slate-600 hover:text-slate-900 transition-colors text-sm">aimpact.agency@gmail.com</a></li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
