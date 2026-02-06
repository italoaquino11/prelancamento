
import React from 'react';

interface WhyJoinProps {
  onCtaClick: () => void;
}

const WhyJoin: React.FC<WhyJoinProps> = ({ onCtaClick }) => {
  return (
    <section className="py-24 relative overflow-hidden bg-black">
       <div className="absolute bottom-0 right-0 -translate-y-1/2 -z-10 w-96 h-96 bg-[#FF5A1F] rounded-full blur-[150px] opacity-5"></div>
       
       <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-8">
             <h2 className="text-4xl md:text-6xl font-black italic leading-tight uppercase">
               Benefícios <span className="text-[#FF5A1F]">Fundadores</span>
             </h2>
             <p className="text-xl text-gray-400 font-medium">
               Ao se tornar um Membro Fundador hoje, você garante privilégios vitalícios que ninguém mais terá acesso.
             </p>

             <div className="grid sm:grid-cols-2 gap-6 pt-10 text-left">
                {[
                  "15 dias grátis de treino inteligente",
                  "Acesso antecipado à IA treinadora",
                  "Participação ativa nos testes",
                  "Influenciar na evolução do produto",
                  "Prioridade em novas funcionalidades",
                  "Condições especiais vitalícias"
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-4 p-6 rounded-3xl bg-[#111] border border-white/5 group hover:border-[#FF5A1F]/20 transition-all">
                     <div className="w-8 h-8 rounded-full korah-gradient flex items-center justify-center text-[10px] text-white shrink-0 shadow-lg shadow-[#FF5A1F]/10">
                       ✓
                     </div>
                     <span className="text-lg font-bold group-hover:text-white transition-colors">{benefit}</span>
                  </div>
                ))}
             </div>

             <div className="pt-12">
                <button 
                  onClick={onCtaClick}
                  className="w-full md:w-auto px-12 py-6 rounded-2xl korah-gradient text-white font-black text-2xl hover:brightness-110 transition-all active:scale-95 shadow-xl shadow-[#FF5A1F]/20 uppercase italic"
                >
                  GARANTIR MINHA VAGA AGORA
                </button>
             </div>
          </div>
       </div>
    </section>
  );
};

export default WhyJoin;
