
import React, { useState, useCallback } from 'react';
import Hero from './components/Hero';
import WhatIsKorah from './components/WhatIsKorah';
import WhyJoin from './components/WhyJoin';
import Giveaways from './components/Giveaways';
import QuizModal from './components/QuizModal';
import FinalVisual from './components/FinalVisual';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const logoUrl = "https://lh3.googleusercontent.com/rd-d/ALs6j_FbnA0rThzCw6BQceKtNk_GZJFzKKNQc7P3RcBqdHSGIvhr-KPUd4K9ML4xrT-Lz24T8wRGY6MqWqIMcRsPZBhNT2_Qx-u9uJC7xPi6rrzdZUmvjq8J_MJgTqhXYCi4sXNd_Bu0WS3mvXkgSGLl96r6reuMgZ5JGdomKCTMzoVXsfsmDut9NX_AwMxkZjR1JK1rEsupY9UNsc3fFcuN1_D6sgpNAhiSQELI13x86vVOsDVOC--0a4xFgG0gHlKwKDSfNP1ASbvWlIa4GaTCmdI6rIXrHSpLhuXDPchDARfejk4dBAnau2Vnsj2PWRJtPSmgTCD_EyTlTfiaHGKZq7IE_9xErWwSRK9MldPCHfbJ23a-y59aguswrLiDjOApr6OImMfHwP9pghLM51Metiwqo0wDXvqF6goqSLGJI8dZWN3noxzZHPF3FlFngDJcTfJNGLxEik_VSz4MYnHgQ6szxi1gx8pcn6fvQKLid6GpvNZsSdEl2BJNyq_xxXzFtrAdqYQBhioOtxyx0IHA8IVPVCcjXzrdj3ifNAPL2MqTT6O9pFp_3TR3esJx-QHeXK1qvZN6Ai9jQF59ApCA8quify6ulImkLPddCmYw7t5S1QRJXn4Rlf79rXdmgaBgdHTt8sd_MzYz2TxWbgu7gq_CR0QE4Gk2L746Al-uwG2w4LLGg7YH4gVY9xlH32vPY5eLC4fsUN5di7eJmaZWZ09ve-v6GHou5L4N6xGpuLbWWmNAd6EsSxvjA-k1VVtPW8aVVOgF_Sqs2RYsuI120eCbW70U8lOkpUhJZEgjAJbpjT3RcQtUd-zGJQ4C5xxdCSTkNwHiZaBalRNiUb7EZAd5EbOdV7swdj9noJA1EaTkTObe58Cq4yNrfVvdzOwwin6dFyfLiAsROOH89DgBKifjzcXRLO1MxpPIwAH-NelLFmUCIB38CE_xXcZsJNqZFjcBWt4LfFH_k0fuMaxUSmcJV5ANRAbSOCEhX44viHpW8AJ489O0h7yZKKSk_8UtVF5B3w5gwdBXdQNq7TrCF7ZSDKfTPfIAT3eTJZJyTn27h6lJlkHE58EuZpyvk3Ia02dnC_QBmHYcH23Uy8lyHBFkz4ha9SBQ7w0EgadtziIawHsh-X00Z_nSpwwKhlcWvxmZScARo3xujkK0hKQuzGhghb964033NmztZjFBXhEZyoW6G3jEMcYFYCp1wRobaClvHmCLN3qxFcnbOqbean5cRf-NWZw0Zl6BGYiZKPwci3HLMn4wLItPKoECyU3eWxAQEVZ11ne58rtDAh59l9VYLaxtKB_r7ngy_3CyveDm30OhAvW82LLV7DNGPHxw_RiG7awLrvItedbH3nXr-j7Ft3MIF7ZfV0QPhg00=w2940-h1476";

  const openQuiz = useCallback(() => {
    setIsQuizOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeQuiz = useCallback(() => {
    setIsQuizOpen(false);
    document.body.style.overflow = 'unset';
  }, []);

  const KorahLogo = () => (
    <div className="flex items-center group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
      <img src={logoUrl} alt="Korah Logo" className="h-10 md:h-12 w-auto object-contain" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-[#FF5A1F] selection:text-white">
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <KorahLogo />
          <button 
            onClick={openQuiz}
            className="hidden md:block px-8 py-3 rounded-full korah-gradient font-black text-sm hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-[#FF5A1F]/20 uppercase italic text-white"
          >
            Participar Agora
          </button>
        </div>
      </nav>

      <main>
        <Hero onCtaClick={openQuiz} />
        <WhatIsKorah />
        <Giveaways />
        <WhyJoin onCtaClick={openQuiz} />
        <FinalVisual onCtaClick={openQuiz} />
      </main>

      <Footer />

      {isQuizOpen && <QuizModal onClose={closeQuiz} />}
      
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-30">
        <button 
          onClick={openQuiz}
          className="w-full py-5 rounded-2xl korah-gradient font-black text-lg shadow-2xl shadow-[#FF5A1F]/40 hover:brightness-110 active:scale-95 transition-all italic uppercase text-white"
        >
          GARANTIR MINHA VAGA
        </button>
      </div>
    </div>
  );
};

export default App;
