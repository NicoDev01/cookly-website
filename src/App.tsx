import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { PhotoFeature } from './components/sections/PhotoFeature';
import { IngredientSearch } from './components/sections/IngredientSearch';
import { MealPlanner } from './components/sections/MealPlanner';
import { ShoppingList } from './components/sections/ShoppingList';
import { Pricing } from './components/sections/Pricing';
import { FAQ } from './components/sections/FAQ';
import { DownloadCTA } from './components/sections/DownloadCTA';
import { PrivacyPage, TermsPage, ImpressumPage } from './pages/LegalPages';

function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-brand/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <PhotoFeature />
        <IngredientSearch />
        <MealPlanner />
        <ShoppingList />
        <Pricing />
        <FAQ />
        <DownloadCTA />
      </main>
      <Footer />
    </div>
  );
}

function CurrentPage() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

  if (pathname === '/privacy') return <PrivacyPage />;
  if (pathname === '/terms') return <TermsPage />;
  if (pathname === '/impressum') return <ImpressumPage />;
  return <HomePage />;
}

export default function App() {
  return (
    <>
      <CurrentPage />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
