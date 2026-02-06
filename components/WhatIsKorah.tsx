
import React from 'react';

const WhatIsKorah: React.FC = () => {
  const imageUrl = "https://lh3.google.com/u/0/d/1MJm1RT0QAZUgamIBqO07qCSrIXN9NK9E=w2940-h1476-iv1";

  const ProtocolStep = ({ number, title, description, children, side = 'right' }: any) => (
    <div className={`relative flex flex-col md:flex-row items-center mb-24 md:mb-40 ${side === 'left' ? 'md:flex-row-reverse' : ''}`}>
      {/* Linha Cronológica e Indicador */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-[-96px] md:bottom-[-160px] w-px bg-gradient-to-b from-[#FF5A1F] to-transparent hidden md:block opacity-30"></div>
      
      <div className="z-10 flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-full bg-black border-2 border-[#FF5A1F] shadow-[0_0_30px_rgba(255,90,31,0.3)] mb-8 md:mb-0 md:absolute md:left-1/2 md:-translate-x-1/2">
        <span className="text-2xl md:text-3xl font-black italic text-[#FF5A1F]">{number}</span>
      </div>

      {/* Conteúdo de Texto */}
      <div className={`w-full md:w-[45%] ${side === 'right' ? 'md:pl-24' : 'md:pr-24'} text-center md:text-left`}>
        <div className="inline-block px-3 py-1 rounded bg-[#FF5A1F]/10 text-[#FF5A1F] text-[10px] font-black uppercase tracking-widest mb-4">Etapa {number}</div>
        <h4 className="text-3xl md:text-4xl font-black italic uppercase text-white mb-6 tracking-tighter leading-none">
          {title}
        </h4>
        <p className="text-gray-400 font-medium leading-relaxed text-lg md:text-xl">
          {description}
        </p>
      </div>

      {/* Visual / Mockup */}
      <div className={`w-full md:w-[45%] mt-12 md:mt-0 ${side === 'right' ? 'md:pr-24 flex justify-center md:justify-end' : 'md:pl-24 flex justify-center md:justify-start'}`}>
        <div className="w-full max-w-sm">
           {children}
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Banner de Produto Superior */}
        <div className="relative w-full rounded-[40px] md:rounded-[56px] overflow-hidden shadow-2xl shadow-[#FF5A1F]/10 border border-white/5 group mb-32">
          <img 
            src={imageUrl} 
            alt="Interface do Sistema Korah" 
            className="w-full h-auto block object-cover transform transition-transform duration-700 group-hover:scale-[1.02]"
            loading="lazy"
          />
          <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-[40px] md:rounded-[56px]"></div>
        </div>

        {/* Header do Protocolo */}
        <div className="text-center space-y-6 mb-32">
          <h2 className="text-5xl md:text-8xl font-black italic uppercase leading-none text-white tracking-tighter">
            COMO FUNCIONA O <span className="text-[#FF5A1F]">PROTOCOLO</span>
          </h2>
          <p className="text-gray-400 font-medium text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto">
            A primeira tecnologia do mundo que combina inteligência de ponta com ciência da corrida para criar o coaching mais avançado já feito.
          </p>
        </div>

        {/* Timeline Estruturada */}
        <div className="relative pb-20">
          
          {/* 1 - Cadastro */}
          <ProtocolStep 
            number="1" side="right" title="Cadastro Rápido"
            description="Conexão segura via WhatsApp. Definimos seus objetivos principais (Maratona, 5k, Saúde) em menos de 2 minutos."
          >
            <div className="p-8 rounded-[32px] bg-[#0a0a0a] border border-white/10 shadow-2xl transform hover:-rotate-1 transition-all">
               <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full korah-gradient flex items-center justify-center shadow-lg shadow-[#FF5A1F]/20">
                     <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 4v16m8-8H4" strokeWidth="3"/></svg>
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase text-[#FF5A1F] tracking-[0.2em] mb-1">Status: Conectando</div>
                    <div className="text-lg font-bold text-white italic">Novo Atleta</div>
                  </div>
               </div>
               <div className="space-y-3">
                 <div className="flex justify-between text-[10px] font-black text-gray-500 uppercase">
                    <span>Configurando Perfil IA</span>
                    <span>100%</span>
                 </div>
                 <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-full korah-gradient animate-pulse"></div>
                 </div>
               </div>
               <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-600 italic">joao.silva@email.com</span>
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
               </div>
            </div>
          </ProtocolStep>

          {/* 2 - Avaliação */}
          <ProtocolStep 
            number="2" side="left" title="Avaliação Inicial"
            description="Questionário de histórico + Teste de 1km opcional. Calibramos suas zonas de frequência cardíaca e pace ideal."
          >
            <div className="p-8 rounded-[32px] bg-[#0d0d0d] border border-white/10 shadow-2xl border-r-4 border-r-[#FF5A1F]">
               <div className="text-[10px] font-black uppercase text-gray-500 mb-6 tracking-widest">Métricas Biométricas</div>
               <div className="space-y-4">
                  <div className="bg-white/5 p-4 rounded-2xl flex justify-between items-center">
                     <span className="text-xs text-gray-400 font-bold uppercase">Z2 (Aeróbico)</span>
                     <span className="text-xl font-black text-white italic">6:15/km</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl flex justify-between items-center border border-[#FF5A1F]/20">
                     <span className="text-xs text-[#FF5A1F] font-bold uppercase">Z5 (Anaeróbico)</span>
                     <span className="text-xl font-black text-[#FF5A1F] italic">4:10/km</span>
                  </div>
               </div>
            </div>
          </ProtocolStep>

          {/* 3 - Plano */}
          <ProtocolStep 
            number="3" side="right" title="Plano Inteligente"
            description="Nossa IA desenha sua semana ideal, equilibrando carga, repouso e evolução progressiva para evitar lesões."
          >
            <div className="p-8 rounded-[32px] bg-[#0a0a0a] border border-white/10 shadow-2xl relative overflow-hidden group">
               <div className="flex justify-between items-center mb-8">
                  <div className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Ciclo de Evolução</div>
                  <span className="px-3 py-1 rounded-full bg-[#FF5A1F]/10 text-[#FF5A1F] text-[8px] font-black uppercase italic">Otimizado</span>
               </div>
               <div className="flex items-end gap-2.5 h-24">
                  {[25, 45, 35, 90, 20, 70, 55].map((h, i) => (
                    <div key={i} className={`flex-1 rounded-t-xl transition-all duration-700 ${i === 3 ? 'bg-[#FF5A1F] shadow-[0_0_25px_rgba(255,90,31,0.6)]' : 'bg-white/10'}`} style={{ height: `${h}%` }}></div>
                  ))}
               </div>
               <div className="mt-6 flex justify-between text-[10px] font-black text-gray-600 uppercase italic">
                  <span>Seg</span><span>Ter</span><span>Qua</span><span className="text-[#FF5A1F]">Qui</span><span>Sex</span><span>Sab</span><span>Dom</span>
               </div>
            </div>
          </ProtocolStep>

          {/* 4 - Entrega */}
          <ProtocolStep 
            number="4" side="left" title="Entrega Diária"
            description="Todo dia às 06:00, seu treino chega pronto no chat. Interação real com botões de feedback rápido."
          >
            <div className="rounded-[40px] bg-[#111] border border-white/10 shadow-2xl overflow-hidden transform md:-rotate-2 hover:rotate-0 transition-transform duration-500">
               <div className="bg-[#1a1a1a] p-6 flex items-center gap-4 border-b border-white/5">
                  <div className="w-12 h-12 rounded-full korah-gradient flex items-center justify-center font-black text-lg text-white">K</div>
                  <div>
                     <div className="text-sm font-black text-white">Coach Korah</div>
                     <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-[9px] text-green-500 font-bold uppercase tracking-widest">WhatsApp Ativo</span>
                     </div>
                  </div>
               </div>
               <div className="p-6 space-y-5">
                  <div className="bg-[#222] p-5 rounded-[28px] rounded-tl-none text-xs leading-relaxed max-w-[95%] text-gray-200">
                     <span className="text-[9px] font-black text-[#FF5A1F] uppercase block mb-2 tracking-widest">06:00 AM • TREINO DE HOJE</span>
                     <p className="text-white text-base font-black italic mb-2 tracking-tight">6x400m @ 4:20/km</p>
                     <p className="text-gray-400">Aquecimento 10' leve + Descanso 45" parado.</p>
                  </div>
                  <div className="flex gap-3">
                     <button className="flex-1 py-4 rounded-2xl bg-white text-black text-[11px] font-black uppercase italic text-center hover:bg-gray-200 transition-colors">Concluí</button>
                     <button className="flex-1 py-4 rounded-2xl border border-white/20 text-white text-[11px] font-black uppercase italic text-center hover:bg-white/5 transition-colors">Difícil</button>
                  </div>
               </div>
            </div>
          </ProtocolStep>

          {/* 5 - Ajuste */}
          <ProtocolStep 
            number="5" side="right" title="Feedback & Ajuste"
            description="Responda como foi. Se estiver cansado, o treino de amanhã muda automaticamente para preservar seu corpo."
          >
            <div className="p-8 rounded-[32px] bg-black border-2 border-dashed border-[#FF5A1F]/30 shadow-2xl relative">
               <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth="3"/></svg>
                  </div>
                  <span className="text-[11px] font-black uppercase text-[#FF5A1F] tracking-widest">Rede Neural Ativa</span>
               </div>
               <div className="space-y-5">
                  <div className="text-sm text-gray-400 font-medium">Análise de Feedback: <span className="text-white italic">"Exaustão Percebida"</span></div>
                  <div className="p-5 bg-red-500/5 rounded-2xl border border-red-500/10">
                     <p className="text-[11px] text-red-400 font-bold italic leading-relaxed">
                        Fadiga acumulada detectada. Reduzindo carga de amanhã para regenerativo. Saúde em primeiro lugar.
                     </p>
                  </div>
                  <div className="pt-2 text-center">
                     <div className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Evolução Segura Garantida</div>
                  </div>
               </div>
            </div>
          </ProtocolStep>

        </div>

        <div className="mt-32 text-center">
          <div className="inline-block p-1 rounded-full korah-gradient mb-8">
            <div className="bg-black px-6 py-2 rounded-full">
              <span className="text-xs font-black italic uppercase tracking-widest">Evoluir é inevitável</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsKorah;
