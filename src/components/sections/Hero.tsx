import { motion } from 'motion/react';
import { TextLoop } from '../ui/text-loop';
import { StoreBadges } from '../ui/store-badges';

export function Hero() {
  return (
    <section className="relative pt-28 lg:pt-40 pb-12 lg:pb-20 bg-white">
      
      <div className="site-container flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[50%] text-center lg:text-left"
        >
          <h1
            className="font-black tracking-tight text-slate-900 mb-6 leading-[1.1]"
          >
            Alle deine <br />
            Rezepte.<br />
            <span className="text-brand italic pr-4">Ein Ort.</span>
          </h1>
          <p
            className="font-medium mb-8 leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.4rem)' }}
          >
            Importiere all deine Lieblingsrezepte. <br />
            <TextLoop className="text-brand font-bold">
              <span>Instagram</span>
              <span>Facebook</span>
              <span>TikTok</span>
              <span>Rezept-Websites</span>
              <span>Fotos von Rezepten</span>
              <span>Kochbücher</span>
            </TextLoop>
            <br />
            Teile es einfach, mit Cookly. <br />
            Kostenlos!
          </p>

          <StoreBadges align="start" />
        </motion.div>

        {/* Promo Image */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[50%] relative z-10 flex justify-center"
        >
          <video
            src="/promo-video.mp4"
            className="w-full rounded-2xl mix-blend-multiply brightness-[1.05] contrast-[1.05] scale-105 lg:scale-110"
            width="992"
            height="1072"
            autoPlay
            loop
            muted
            playsInline
          />
        </motion.div>
      </div>
    </section>
  );
}

