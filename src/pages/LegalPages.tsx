import { useEffect, type ReactNode } from 'react';
import { Footer } from '../components/layout/Footer';

const SITE_URL = 'https://cookly-app.com';
const PUBLICATION_DATE = '24. Juli 2026';

type LegalPath = '/privacy' | '/terms' | '/impressum';

type LegalLayoutProps = {
  title: string;
  description: string;
  path: LegalPath;
  stand?: string;
  children: ReactNode;
};

function LegalLayout({ title, description, path, stand, children }: LegalLayoutProps) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${path}`;
    document.title = `${title} | Cookly`;

    const setMeta = (selector: string, attribute: string, value: string) => {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute(attribute, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', `${title} | Cookly`);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', `${title} | Cookly`);
    setMeta('meta[name="twitter:description"]', 'content', description);
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
  }, [description, path, title]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand/30">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <a href="/" aria-label="Cookly Startseite" className="w-fit">
            <img
              src="/green-logo.webp"
              alt="Cookly"
              className="h-9 w-auto"
              width="1792"
              height="576"
            />
          </a>
          <a
            href="/"
            className="w-fit rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand hover:bg-brand/10 hover:text-slate-900"
          >
            ← Zur Startseite
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <article className="legal-content mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-14 lg:px-14">
          <header className="mb-12 border-b border-slate-200 pb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-dark">
              Rechtliche Informationen
            </p>
            <h1>{title}</h1>
            <p className="mt-4 text-sm text-slate-500">Stand: {stand ?? PUBLICATION_DATE}</p>
          </header>
          {children}
        </article>
      </main>

      <Footer />
    </div>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout
      title="Datenschutzerklärung"
      description="Informationen zum Datenschutz bei der Nutzung der Cookly-Website und der Cookly-App."
      path="/privacy"
      stand="2. Dezember 2026"
    >
      <section>
        <h2>1. Verantwortlicher</h2>
        <p>
          Verantwortlich für die Verarbeitung personenbezogener Daten im Zusammenhang mit Cookly ist:
        </p>
        <address>
          aimpact agency
          <br />
          Inhaber: Nicolas Guerrero Tello
          <br />
          Meyerstraße 216
          <br />
          28201 Bremen
          <br />
          Deutschland
        </address>
      </section>

      <section>
        <h2>2. Gegenstand und Rechtsgrundlagen der Verarbeitung</h2>
        <p>
          Cookly ist eine Anwendung zum Importieren, Digitalisieren, Organisieren und Planen von
          Rezepten. Wir verarbeiten personenbezogene Daten nur, soweit dies für die Bereitstellung
          der Website und App, die Erfüllung eines Vertrags, die Sicherheit unserer Systeme oder
          aufgrund einer Einwilligung erforderlich ist.
        </p>
        <p>Je nach Verarbeitung stützen wir uns insbesondere auf:</p>
        <ul>
          <li>Art. 6 Abs. 1 lit. b DSGVO zur Vertragserfüllung und für vorvertragliche Maßnahmen,</li>
          <li>Art. 6 Abs. 1 lit. c DSGVO zur Erfüllung rechtlicher Verpflichtungen,</li>
          <li>Art. 6 Abs. 1 lit. f DSGVO für berechtigte Interessen an Betrieb, Sicherheit, Fehleranalyse und Verbesserung von Cookly,</li>
          <li>Art. 6 Abs. 1 lit. a DSGVO, soweit wir eine Einwilligung einholen.</li>
        </ul>
      </section>

      <section>
        <h2>3. Aufruf der Website und Hosting</h2>
        <p>
          Die Website wird über Vercel bereitgestellt. Beim Aufruf können technisch erforderliche
          Zugriffsdaten verarbeitet werden, insbesondere IP-Adresse, Zeitpunkt, aufgerufene URL,
          Referrer, Browser, Betriebssystem und Geräteinformationen. Die Verarbeitung dient der
          Auslieferung, Stabilität und Sicherheit der Website. Rechtsgrundlage ist Art. 6 Abs. 1
          lit. f DSGVO.
        </p>
        <p>
          Empfänger ist Vercel Inc., USA. Soweit Daten außerhalb des Europäischen Wirtschaftsraums
          verarbeitet werden, erfolgt dies auf Grundlage der anwendbaren gesetzlichen
          Übermittlungsmechanismen und vertraglichen Schutzmaßnahmen.
        </p>
      </section>

      <section>
        <h2>4. Webanalyse und Performance-Messung</h2>
        <p>
          Wir verwenden Vercel Web Analytics und Vercel Speed Insights. Dabei werden Seitenaufrufe,
          Referrer, ungefährer Standort, Browser, Betriebssystem, Gerätetyp und technische
          Leistungswerte verarbeitet. Vercel Web Analytics verwendet nach Angaben von Vercel keine
          Drittanbieter-Cookies und stellt uns aggregierte, nicht auf einzelne Personen
          zurückführbare Auswertungen bereit.
        </p>
        <p>
          Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einer
          zuverlässigen, nutzerfreundlichen und technisch optimierten Website gemäß Art. 6 Abs. 1
          lit. f DSGVO.
        </p>
      </section>

      <section>
        <h2>5. Registrierung und Benutzerkonto</h2>
        <p>
          Für die Nutzung der App verarbeiten wir je nach Anmeldeart insbesondere E-Mail-Adresse,
          Authentifizierungsdaten, interne Benutzer- und Sitzungskennungen sowie Angaben zum
          Kontostatus. Passwörter werden nicht im Klartext gespeichert. Die Verarbeitung ist für
          Einrichtung, Absicherung und Verwaltung des Benutzerkontos erforderlich und beruht auf
          Art. 6 Abs. 1 lit. b DSGVO.
        </p>
        <p>
          Die zentrale Datenhaltung und Authentifizierung erfolgt über Convex. Dabei können Daten
          auch außerhalb des Europäischen Wirtschaftsraums verarbeitet werden.
        </p>
      </section>

      <section>
        <h2>6. Anmeldung mit Google</h2>
        <p>
          Bei der freiwilligen Anmeldung über Google erhalten wir die zur Anmeldung erforderlichen
          Identitätsdaten, regelmäßig die Google-Konto-ID, E-Mail-Adresse sowie gegebenenfalls Name
          und Profilbild. Wir verwenden diese Daten ausschließlich zur Anmeldung, Absicherung und
          Zuordnung deines Cookly-Kontos.
        </p>
        <p>
          Google-Nutzerdaten werden von Cookly weder für Werbung noch für den Verkauf von Daten oder
          zum Training eigener KI-Modelle verwendet. Eine Weitergabe erfolgt nur, soweit sie für die
          Authentifizierung und den Betrieb des Kontos technisch erforderlich ist oder eine
          gesetzliche Verpflichtung besteht. Die Nutzung von Google-Nutzerdaten erfolgt im Einklang
          mit den Google API Services User Data Policy einschließlich der Limited Use Requirements.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
        </p>
      </section>

      <section>
        <h2>7. Inhalte und Funktionen der App</h2>
        <p>
          Zur Bereitstellung der App-Funktionen verarbeiten wir Inhalte, die du eingibst, hochlädst
          oder importierst. Dazu können insbesondere gehören:
        </p>
        <ul>
          <li>Rezepte, Zutaten, Zubereitungsschritte und Notizen,</li>
          <li>Kategorien, Favoriten, Wochenpläne und Einkaufslisten,</li>
          <li>Fotos und andere zur Digitalisierung übermittelte Dateien,</li>
          <li>Links und Inhalte aus externen Websites oder sozialen Netzwerken,</li>
          <li>Nutzungs-, Kontingent- und Importstatus.</li>
        </ul>
        <p>
          Die Inhalte werden in Convex gespeichert und verarbeitet, soweit dies für die von dir
          angeforderten Funktionen erforderlich ist. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
          DSGVO.
        </p>
      </section>

      <section>
        <h2>8. Rezeptimporte und KI-Verarbeitung</h2>
        <p>
          Für Linkimporte, Importe aus sozialen Netzwerken und Foto-Scans können die von dir
          übermittelten Links, Texte, Bilder und daraus extrahierte Inhalte an spezialisierte
          Dienstleister übermittelt werden. Cookly verwendet hierfür abhängig von der Funktion
          insbesondere Google Gemini, Apify und Jina AI.
        </p>
        <p>
          Die Verarbeitung dient ausschließlich der von dir ausgelösten Extraktion, Erkennung und
          Strukturierung eines Rezepts. Cookly verwendet diese Inhalte nicht zum Training eigener
          KI-Modelle. KI-Ergebnisse können fehlerhaft sein und sollten vor der weiteren Nutzung
          geprüft werden. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
        </p>
      </section>

      <section>
        <h2>9. Analyse, Fehlerdiagnose und Produktverbesserung</h2>
        <p>
          In der App können pseudonyme Nutzungsereignisse, Funktionsaufrufe, Geräte- und
          Versionsangaben sowie technische Fehlerdaten verarbeitet werden. Hierfür verwenden wir
          PostHog für Produktanalyse und Sentry für Fehlerdiagnose. Inhalte werden nur verarbeitet,
          soweit sie technisch Bestandteil eines Ereignisses oder Fehlerberichts sind.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse besteht in
          der Erkennung von Fehlern, dem Schutz der Anwendung und der nutzerorientierten
          Weiterentwicklung von Cookly.
        </p>
      </section>

      <section>
        <h2>10. Benachrichtigungen und E-Mails</h2>
        <p>
          Wenn du Benachrichtigungen aktivierst, verarbeiten wir deine Einstellung, technische
          Geräte- beziehungsweise Push-Kennungen und die für die Zustellung erforderlichen
          Informationen. Die Aktivierung ist freiwillig und kann in der App oder in den
          Systemeinstellungen des Geräts widerrufen werden. Rechtsgrundlage ist Art. 6 Abs. 1 lit.
          a DSGVO.
        </p>
        <p>
          Wir senden dir E-Mails zu deinem Konto, etwa einen Code zum Zurücksetzen des Passworts,
          eine Willkommensmail und einen Hinweis, wenn ein kostenloses Kontingent aufgebraucht
          ist. Dafür nutzen wir deine E-Mail-Adresse und deinen Vornamen. Der Versand erfolgt über
          Resend, eingehende Mails an hallo@cookly-app.com leiten wir über ImprovMX an unser
          Postfach weiter. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und f DSGVO. Werbe-Mails
          senden wir nur mit deiner Einwilligung.
        </p>
      </section>

      <section>
        <h2>11. Zahlungen und Abonnements</h2>
        <p>
          Zahlungen und Abonnements werden je nach Plattform über Stripe, RevenueCat, Google Play
          oder den Apple App Store abgewickelt. Wir erhalten dabei insbesondere technische
          Kunden-, Transaktions-, Produkt-, Laufzeit- und Abonnementstatusdaten. Vollständige
          Zahlungsdaten wie Kreditkartennummern werden grundsätzlich unmittelbar durch den
          jeweiligen Zahlungsdienst verarbeitet.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Gesetzlich erforderliche
          Abrechnungsinformationen können auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO länger
          gespeichert werden.
        </p>
      </section>

      <section>
        <h2>12. Empfänger und Drittlandübermittlungen</h2>
        <p>
          Daten erhalten nur Personen und Dienstleister, die sie für die beschriebenen Zwecke
          benötigen. Dazu zählen insbesondere Hosting-, Datenbank-, Authentifizierungs-, Analyse-,
          Fehlerdiagnose-, KI-, Import-, Benachrichtigungs-, E-Mail- und Zahlungsdienstleister.
        </p>
        <p>
          Mehrere dieser Anbieter haben ihren Sitz in den USA oder verarbeiten Daten dort. Soweit
          erforderlich, stützen wir solche Übermittlungen auf einen Angemessenheitsbeschluss,
          Standardvertragsklauseln oder andere gesetzlich vorgesehene Garantien.
        </p>
      </section>

      <section>
        <h2>13. Speicherdauer und Kontolöschung</h2>
        <p>
          Wir speichern personenbezogene Daten nur so lange, wie sie für den jeweiligen Zweck,
          die Vertragsdurchführung sowie gesetzliche Nachweis- und Aufbewahrungspflichten benötigt
          werden. Technische Protokolle und Analysedaten werden nach den für den jeweiligen Dienst
          festgelegten Fristen gelöscht oder aggregiert.
        </p>
        <p>
          Du kannst die Löschung deines Kontos in der App anfordern. Dabei werden die dem Konto
          zugeordneten Rezepte, Kategorien, Wochenpläne, Einkaufslisten, gespeicherten Dateien,
          Sitzungen, Analysezuordnungen und Abonnementverknüpfungen aus den aktiven Cookly-Systemen
          entfernt, soweit keine gesetzliche Aufbewahrungspflicht entgegensteht. Der technische
          Abschlussnachweis einer Löschanforderung kann für bis zu 45 Tage gespeichert werden.
        </p>
      </section>

      <section>
        <h2>14. Deine Rechte</h2>
        <p>Nach Maßgabe der gesetzlichen Voraussetzungen hast du insbesondere das Recht auf:</p>
        <ul>
          <li>Auskunft über deine personenbezogenen Daten,</li>
          <li>Berichtigung unrichtiger Daten,</li>
          <li>Löschung oder Einschränkung der Verarbeitung,</li>
          <li>Datenübertragbarkeit,</li>
          <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen,</li>
          <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft.</li>
        </ul>
        <p>
          Du hast außerdem das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren,
          insbesondere in dem Mitgliedstaat deines gewöhnlichen Aufenthalts, deines Arbeitsplatzes
          oder des Orts des vermuteten Verstoßes.
        </p>
      </section>

      <section>
        <h2>15. Sicherheit</h2>
        <p>
          Wir treffen angemessene technische und organisatorische Maßnahmen, um personenbezogene
          Daten gegen Verlust, unbefugten Zugriff, Veränderung und Offenlegung zu schützen. Ein
          vollständiger Schutz bei der Datenübertragung über das Internet kann jedoch nicht
          garantiert werden.
        </p>
      </section>

      <section>
        <h2>16. Änderungen dieser Datenschutzerklärung</h2>
        <p>
          Wir passen diese Datenschutzerklärung an, wenn sich Funktionen, Dienstleister oder
          rechtliche Anforderungen ändern. Die jeweils aktuelle Fassung ist unter{' '}
          <a href={`${SITE_URL}/privacy`}>{SITE_URL}/privacy</a> abrufbar.
        </p>
      </section>

      <section>
        <h2>17. Kontakt</h2>
        <p>
          Fragen zum Datenschutz und Anfragen zur Ausübung deiner Rechte kannst du an{' '}
          <a href="mailto:hallo@cookly-app.com">hallo@cookly-app.com</a> richten.
        </p>
      </section>
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      title="Nutzungsbedingungen"
      description="Bedingungen für die Nutzung der Cookly-App und ihrer kostenlosen und kostenpflichtigen Funktionen."
      path="/terms"
    >
      <section>
        <h2>1. Anbieter und Geltungsbereich</h2>
        <p>
          Diese Nutzungsbedingungen gelten für die Nutzung der Cookly-Website, der Cookly-App und
          der damit verbundenen kostenlosen und kostenpflichtigen Leistungen.
        </p>
        <address>
          Anbieter: aimpact agency
          <br />
          Inhaber: Nicolas Guerrero Tello
          <br />
          Meyerstraße 216
          <br />
          28201 Bremen
          <br />
          Deutschland
        </address>
        <p>
          Abweichende Bedingungen von Nutzerinnen und Nutzern gelten nur, wenn wir ihnen
          ausdrücklich zugestimmt haben.
        </p>
      </section>

      <section>
        <h2>2. Leistungsumfang</h2>
        <p>
          Cookly ermöglicht insbesondere das Erstellen, Importieren, Digitalisieren, Speichern,
          Organisieren und Planen von Rezepten sowie das Erstellen von Einkaufslisten. Bestimmte
          Funktionen können von einer Internetverbindung, einem Benutzerkonto, einem kompatiblen
          Gerät oder einem kostenpflichtigen Abonnement abhängen.
        </p>
        <p>
          Maßgeblich für den konkreten Leistungsumfang sind die jeweils in der App oder im
          Bestellprozess angezeigten Informationen.
        </p>
      </section>

      <section>
        <h2>3. Registrierung und Benutzerkonto</h2>
        <p>
          Für wesentliche Funktionen ist ein Benutzerkonto erforderlich. Bei der Registrierung
          müssen vollständige und zutreffende Angaben gemacht werden. Zugangsdaten sind geheim zu
          halten und dürfen nicht an Dritte weitergegeben werden.
        </p>
        <p>
          Nutzerinnen und Nutzer müssen rechtlich in der Lage sein, einen Vertrag zu schließen.
          Minderjährige dürfen Cookly nur mit Zustimmung ihrer gesetzlichen Vertretung nutzen,
          soweit eine solche Zustimmung erforderlich ist.
        </p>
        <p>
          Besteht der Verdacht einer unbefugten Kontonutzung, ist Cookly unverzüglich über{' '}
          <a href="mailto:aimpact.agency@gmail.com">aimpact.agency@gmail.com</a> zu informieren.
        </p>
      </section>

      <section>
        <h2>4. Eigene Inhalte und Nutzungsrechte</h2>
        <p>
          Du behältst die Rechte an Inhalten, die du selbst erstellst oder rechtmäßig in Cookly
          einstellst. Du räumst uns für die Dauer der Nutzung die technisch erforderlichen,
          nicht ausschließlichen Rechte ein, diese Inhalte zu speichern, zu vervielfältigen, zu
          verarbeiten und an beauftragte Dienstleister zu übermitteln, soweit dies zur
          Bereitstellung der gewählten Funktionen erforderlich ist.
        </p>
        <p>
          Du bist dafür verantwortlich, dass du über die notwendigen Rechte an hochgeladenen,
          importierten oder geteilten Inhalten verfügst und keine Rechte Dritter, insbesondere
          Urheber-, Marken-, Persönlichkeits- oder Datenschutzrechte, verletzt.
        </p>
      </section>

      <section>
        <h2>5. Importe aus externen Quellen</h2>
        <p>
          Cookly kann öffentlich erreichbare oder von dir übermittelte Inhalte aus Websites und
          sozialen Netzwerken technisch auslesen und in eine Rezeptstruktur übertragen. Cookly
          macht sich diese Inhalte nicht zu eigen und übernimmt keine Gewähr dafür, dass eine
          externe Quelle dauerhaft erreichbar, vollständig, richtig oder rechtmäßig nutzbar ist.
        </p>
        <p>
          Du darfst Importfunktionen nur für Inhalte verwenden, die du rechtmäßig abrufen und für
          deine Zwecke verarbeiten darfst. Bedingungen und technische Schutzmaßnahmen externer
          Plattformen sind zu beachten.
        </p>
      </section>

      <section>
        <h2>6. KI-gestützte Funktionen</h2>
        <p>
          Foto-Scans und Importe können künstliche Intelligenz einsetzen. KI-Ergebnisse werden
          automatisiert erzeugt und können unvollständig oder fehlerhaft sein. Du musst Zutaten,
          Mengen, Allergene, Garzeiten und sonstige sicherheitsrelevante Angaben vor der Verwendung
          eigenverantwortlich prüfen.
        </p>
        <p>
          Cookly ersetzt keine medizinische, ernährungswissenschaftliche oder sonstige
          fachkundige Beratung. Entscheidungen mit Gesundheits- oder Sicherheitsbezug dürfen nicht
          allein auf KI-Ergebnisse gestützt werden.
        </p>
      </section>

      <section>
        <h2>7. Zulässige Nutzung</h2>
        <p>Untersagt sind insbesondere:</p>
        <ul>
          <li>rechtswidrige, betrügerische oder die Rechte Dritter verletzende Inhalte und Handlungen,</li>
          <li>das Umgehen von Nutzungsgrenzen, Sicherheitsmaßnahmen oder Zugriffsbeschränkungen,</li>
          <li>automatisierte Massenabfragen, Scraping oder Weiterverkauf des Dienstes ohne unsere Zustimmung,</li>
          <li>das Einschleusen von Schadsoftware oder die Beeinträchtigung der Systeme,</li>
          <li>die Nutzung externer Inhalte entgegen geltendem Recht oder Plattformbedingungen.</li>
        </ul>
        <p>
          Bei erheblichen oder wiederholten Verstößen können wir Inhalte sperren, Funktionen
          beschränken oder das Konto nach angemessener Abwägung vorübergehend oder dauerhaft
          sperren. Gesetzliche Ansprüche bleiben unberührt.
        </p>
      </section>

      <section>
        <h2>8. Kostenlose und kostenpflichtige Leistungen</h2>
        <p>
          Cookly kann einen kostenlosen Basisumfang und kostenpflichtige Pro-Funktionen anbieten.
          Funktionsgrenzen, Preise, Abrechnungszeitraum und enthaltene Leistungen werden vor dem
          Vertragsschluss in der App oder im jeweiligen Store angezeigt. Preisangaben verstehen
          sich einschließlich der anwendbaren gesetzlichen Umsatzsteuer, soweit nicht anders
          ausgewiesen.
        </p>
      </section>

      <section>
        <h2>9. Abonnements, Verlängerung und Kündigung</h2>
        <p>
          Abonnements können je nach Plattform über Stripe, Google Play, den Apple App Store oder
          einen anderen ausdrücklich angezeigten Vertriebskanal abgeschlossen werden. Es gelten
          ergänzend die Bedingungen des jeweiligen Zahlungs- oder Store-Anbieters.
        </p>
        <p>
          Ein Abonnement verlängert sich um den im Bestellprozess angegebenen Zeitraum, wenn es
          nicht rechtzeitig über den Kanal gekündigt wird, über den es abgeschlossen wurde. Die
          konkrete Kündigungsfrist und die Verwaltungsmöglichkeiten werden vor dem Kauf und in den
          jeweiligen Kontoeinstellungen angezeigt.
        </p>
        <p>
          Eine Kündigung beendet grundsätzlich die automatische Verlängerung. Bereits bezahlte
          Funktionen bleiben bis zum Ende des laufenden Abrechnungszeitraums nutzbar, sofern der
          jeweilige Store oder zwingendes Recht nichts anderes vorsieht.
        </p>
      </section>

      <section>
        <h2>10. Widerruf und Erstattungen</h2>
        <p>
          Verbraucherinnen und Verbrauchern stehen die gesetzlichen Widerrufs- und
          Gewährleistungsrechte zu. Informationen zum Widerrufsrecht und zu einem möglichen
          Erlöschen bei digitalen Leistungen werden im jeweiligen Bestellprozess bereitgestellt,
          soweit dies gesetzlich erforderlich ist.
        </p>
        <p>
          Für Käufe über Google Play oder den Apple App Store richten sich Erstattungsanträge
          zusätzlich nach den Verfahren des jeweiligen Stores. Zwingende gesetzliche Ansprüche
          bleiben davon unberührt.
        </p>
      </section>

      <section>
        <h2>11. Verfügbarkeit und Änderungen des Dienstes</h2>
        <p>
          Wir bemühen uns um eine zuverlässige Verfügbarkeit, schulden jedoch keine
          unterbrechungsfreie oder fehlerfreie Nutzung. Wartung, Sicherheitsmaßnahmen,
          Kapazitätsgrenzen, höhere Gewalt oder Störungen bei Drittanbietern können die
          Verfügbarkeit vorübergehend einschränken.
        </p>
        <p>
          Wir dürfen Cookly weiterentwickeln und Funktionen ändern, wenn der Vertragszweck dadurch
          nicht unangemessen beeinträchtigt wird. Wesentliche nachteilige Änderungen
          kostenpflichtiger Leistungen werden rechtzeitig angekündigt. Gesetzliche Rechte bleiben
          unberührt.
        </p>
      </section>

      <section>
        <h2>12. Laufzeit, Kontolöschung und Beendigung</h2>
        <p>
          Das kostenlose Nutzungsverhältnis läuft auf unbestimmte Zeit und kann durch Löschung des
          Kontos beendet werden. Kostenpflichtige Abonnements sind zusätzlich über den jeweiligen
          Zahlungs- oder Store-Anbieter zu kündigen; die Kontolöschung allein beendet ein extern
          verwaltetes Abonnement möglicherweise nicht.
        </p>
        <p>
          Vor der Kontolöschung solltest du Inhalte sichern, die du behalten möchtest. Nach
          Abschluss der Löschung können Inhalte grundsätzlich nicht wiederhergestellt werden.
        </p>
      </section>

      <section>
        <h2>13. Gewährleistung und Haftung</h2>
        <p>
          Es gelten die gesetzlichen Gewährleistungsrechte. Für Vorsatz und grobe Fahrlässigkeit,
          für Schäden aus der Verletzung von Leben, Körper oder Gesundheit sowie nach zwingenden
          gesetzlichen Vorschriften haften wir unbeschränkt.
        </p>
        <p>
          Bei leicht fahrlässiger Verletzung einer wesentlichen Vertragspflicht ist die Haftung auf
          den bei Vertragsschluss vorhersehbaren, typischen Schaden begrenzt. Im Übrigen ist die
          Haftung für leichte Fahrlässigkeit ausgeschlossen, soweit dies gesetzlich zulässig ist.
          Die Haftungsbeschränkungen gelten entsprechend für unsere gesetzlichen Vertreter,
          Beschäftigten und Erfüllungsgehilfen.
        </p>
      </section>

      <section>
        <h2>14. Änderungen dieser Nutzungsbedingungen</h2>
        <p>
          Wir können diese Bedingungen mit Wirkung für die Zukunft anpassen, wenn rechtliche,
          technische oder wirtschaftliche Gründe dies erfordern und die Änderung zumutbar ist.
          Über wesentliche Änderungen informieren wir rechtzeitig. Soweit eine ausdrückliche
          Zustimmung erforderlich ist, holen wir sie ein.
        </p>
      </section>

      <section>
        <h2>15. Anwendbares Recht</h2>
        <p>
          Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des
          UN-Kaufrechts. Für Verbraucherinnen und Verbraucher gilt diese Rechtswahl nur, soweit
          dadurch nicht der Schutz zwingender Bestimmungen des Staates ihres gewöhnlichen
          Aufenthalts entzogen wird.
        </p>
        <p>
          Gesetzliche Gerichtsstände und zwingende verbraucherschützende Vorschriften bleiben
          unberührt.
        </p>
      </section>

      <section>
        <h2>16. Kontakt</h2>
        <p>
          Fragen zu diesen Nutzungsbedingungen kannst du an{' '}
          <a href="mailto:aimpact.agency@gmail.com">aimpact.agency@gmail.com</a> richten. Die
          aktuelle Fassung ist unter <a href={`${SITE_URL}/terms`}>{SITE_URL}/terms</a> abrufbar.
        </p>
      </section>
    </LegalLayout>
  );
}

export function ImpressumPage() {
  return (
    <LegalLayout
      title="Impressum"
      description="Anbieterkennzeichnung und Kontaktdaten gemäß § 5 DDG für die Cookly-Website und die Cookly-App."
      path="/impressum"
      stand="25. August 2026"
    >
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <address>
          aimpact agency
          <br />
          Inhaber: Nicolas Guerrero Tello
          <br />
          Meyerstraße 216
          <br />
          28201 Bremen
          <br />
          Deutschland
        </address>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          E-Mail:{' '}
          <a href="mailto:aimpact.agency@gmail.com">aimpact.agency@gmail.com</a>
        </p>
      </section>

      <section>
        <h2>Umsatzsteuer</h2>
        <p>Gemäß § 19 Abs. 1 UStG wird keine Umsatzsteuer ausgewiesen.</p>
      </section>

      <section>
        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <address>
          Nicolas Guerrero Tello
          <br />
          Meyerstraße 216
          <br />
          28201 Bremen
        </address>
      </section>

      <section>
        <h2>EU-Streitschlichtung</h2>
        <p>
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit:{' '}
          <a
            href="https://ec.europa.eu/consumers/odr/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://ec.europa.eu/consumers/odr/
          </a>
          . Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>

      <section>
        <h2>Haftung für Inhalte</h2>
        <p>
          Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen
          Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder
          gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf
          eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
          Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
        </p>
      </section>

      <section>
        <h2>Haftung für Links</h2>
        <p>
          Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
          Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
          oder Betreiber der Seiten verantwortlich. Rechtswidrige Inhalte waren zum Zeitpunkt der
          Verlinkung nicht erkennbar.
        </p>
      </section>
    </LegalLayout>
  );
}
