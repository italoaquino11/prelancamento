
import React from 'react';

const Footer: React.FC = () => {
  const logoUrl = "https://lh3.googleusercontent.com/rd-d/ALs6j_FbnA0rThzCw6BQceKtNk_GZJFzKKNQc7P3RcBqdHSGIvhr-KPUd4K9ML4xrT-Lz24T8wRGY6MqWqIMcRsPZBhNT2_Qx-u9uJC7xPi6rrzdZUmvjq8J_MJgTqhXYCi4sXNd_Bu0WS3mvXkgSGLl96r6reuMgZ5JGdomKCTMzoVXsfsmDut9NX_AwMxkZjR1JK1rEsupY9UNsc3fFcuN1_D6sgpNAhiSQELI13x86vVOsDVOC--0a4xFgG0gHlKwKDSfNP1ASbvWlIa4GaTCmdI6rIXrHSpLhuXDPchDARfejk4dBAnau2Vnsj2PWRJtPSmgTCD_EyTlTfiaHGKZq7IE_9xErWwSRK9MldPCHfbJ23a-y59aguswrLiDjOApr6OImMfHwP9pghLM51Metiwqo0wDXvqF6goqSLGJI8dZWN3noxzZHPF3FlFngDJcTfJNGLxEik_VSz4MYnHgQ6szxi1gx8pcn6fvQKLid6GpvNZsSdEl2BJNyq_xxXzFtrAdqYQBhioOtxyx0IHA8IVPVCcjXzrdj3ifNAPL2MqTT6O9pFp_3TR3esJx-QHeXK1qvZN6Ai9jQF59ApCA8quify6ulImkLPddCmYw7t5S1QRJXn4Rlf79rXdmgaBgdHTt8sd_MzYz2TxWbgu7gq_CR0QE4Gk2L746Al-uwG2w4LLGg7YH4gVY9xlH32vPY5eLC4fsUN5di7eJmaZWZ09ve-v6GHou5L4N6xGpuLbWWmNAd6EsSxvjA-k1VVtPW8aVVOgF_Sqs2RYsuI120eCbW70U8lOkpUhJZEgjAJbpjT3RcQtUd-zGJQ4C5xxdCSTkNwHiZaBalRNiUb7EZAd5EbOdV7swdj9noJA1EaTkTObe58Cq4yNrfVvdzOwwin6dFyfLiAsROOH89DgBKifjzcXRLO1MxpPIwAH-NelLFmUCIB38CE_xXcZsJNqZFjcBWt4LfFH_k0fuMaxUSmcJV5ANRAbSOCEhX44viHpW8AJ489O0h7yZKKSk_8UtVF5B3w5gwdBXdQNq7TrCF7ZSDKfTPfIAT3eTJZJyTn27h6lJlkHE58EuZpyvk3Ia02dnC_QBmHYcH23Uy8lyHBFkz4ha9SBQ7w0EgadtziIawHsh-X00Z_nSpwwKhlcWvxmZScARo3xujkK0hKQuzGhghb964033NmztZjFBXhEZyoW6G3jEMcYFYCp1wRobaClvHmCLN3qxFcnbOqbean5cRf-NWZw0Zl6BGYiZKPwci3HLMn4wLItPKoECyU3eWxAQEVZ11ne58rtDAh59l9VYLaxtKB_r7ngy_3CyveDm30OhAvW82LLV7DNGPHxw_RiG7awLrvItedbH3nXr-j7Ft3MIF7ZfV0QPhg00=w2940-h1476";

  return (
    <footer className="py-20 border-t border-white/10 bg-black">
       <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 text-center md:text-left">
             <div className="col-span-2 space-y-6 flex flex-col items-center md:items-start">
                <div className="flex items-center">
                  <img src={logoUrl} alt="Korah Logo" className="h-10 w-auto" />
                </div>
                <p className="text-gray-500 max-w-sm leading-relaxed">
                  A inteligência artificial aplicada à sua performance. Corra mais longe, corra mais rápido, corra com a Korah.
                </p>
             </div>

             <div className="space-y-6">
                <h4 className="text-sm font-black uppercase tracking-widest text-[#FF5A1F]">Institucional</h4>
                <ul className="space-y-4 text-gray-500 font-medium">
                   <li><a href="#" className="hover:text-white transition-colors">Membros Fundadores</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                </ul>
             </div>

             <div className="space-y-6">
                <h4 className="text-sm font-black uppercase tracking-widest text-[#FF5A1F]">Contato</h4>
                <ul className="space-y-4 text-gray-500 font-medium">
                   <li><a href="#" className="hover:text-white transition-colors">WhatsApp Suporte</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">contato@korah.ia</a></li>
                </ul>
             </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
             <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">© 2024 KORAH.IA - TODOS OS DIREITOS RESERVADOS</p>
             <p className="text-[10px] text-gray-600 font-black italic uppercase tracking-tighter">Evoluir é inevitável.</p>
          </div>
       </div>
    </footer>
  );
};

export default Footer;
