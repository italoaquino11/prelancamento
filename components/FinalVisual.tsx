
import React from 'react';

interface FinalVisualProps {
  onCtaClick: () => void;
}

const FinalVisual: React.FC<FinalVisualProps> = ({ onCtaClick }) => {
  const imageUrl = "https://lh3.googleusercontent.com/rd-d/ALs6j_GRG4GnvUkOWYcCklrbnMJIFFBnw-N0TpPpF2LM3o6mhPmx2oQrPXLiZmLTJWN609tCAfDBNNXk3vKHA-iPUl9g0ePUOzEoUkYHb8JP6df_iGZ_PZdvbqm_vH_EmTckkh3kWivYYvU9aZFMR8vWoKI7URRieG3OJDt8C1bp-XKrnwvKjInLIdn4gMAXR8v71-acGgMlbl2VcRsH_UlN40JShESDzw6TDyUo4TE8Wki2S6irfR5QAnis6G58qafxVH_rEnFZuUvTwbXH_LpngTfWY_Aa8k0i5upCk5QGAgKQrSho0Gjqsa2vFmDcUhJWm1Xp6jeGIFB1G4P0fChsQpFyk9iT2NlOpU6P9nu-VHEpPd572QK6OHHES1OAXGkPtUC52hEfJTeapUHZ01Ob98fypKnfZZo4TreG9qF8SCMRztUGHAgVMtXAKUJ37jCvPOgayIWfqIQHRnIVv5P1-qNj1VG2VBWjHtQXSoKs027F3z3yQTONKpwCcZ2qmfvMusKhd3EC2fd62m8kTw1hp2ydzynaEDtHnRDpKrRVU6gD0N_FlyoE0MnWp4lktD8s5rkkPpXWPkssxNLlG4XNh_K7BS2ZCV83KjANUIpnXIYjXkJI_uT6rrEJkOzropWn_an-MJeKwan_YbOYOA5lllIwwhBT5M0U11q2T8KSQ5Dfp3sopVK9fyy1iEbJY0WS5LMhGf7jFxruX4aY3m2YiKQrDFW4RCLNrGgdPMG6XqwS2fVtw9aXiNKhMoRiHWYeAfUT6-hhN1WaXIyvjUSA1UHWaez6oJ6Dj5PnrgNcxYfURSYBa3DSW9Xh5fv48NmoLWZ5textYONhFNOnKdwImMykwWRk9xAxcr7s1MwGU1ijzMzBlX2zLx6MiNvboQpld_OZWzMexubaVkdRKdhwvH1e4W8KoNInZz5IbZv0lHiF4Gt_DI2A_FnZYur5ExpMhYdLlxPdz_N31i0d5c1vFzZXGfhsoDeg_3jvvARPrkJWObz8gF-7KmSOxl5v8suyIg3Fk_LHJz5gcThcpAvqzBvxZLv4OiY4whBFAAglGu70eRvhQNCmGjJAOy6ygPIW2MbW8W1Xkl9puJuxuaJ2iTS2l6RPr690RyRVl58tNN2jt4W1rpYMByaxdi06DHvpdhoAdNbV5GHBXfNdwD9KPuKiynmcptBiPTQ2n8DEUlRrCUwoCaWLRe205zvW4QUyUD1Ipisn4KtGGdyOvLmy3DN2q1vlIPkLwT53Jvmg4mIhOTeWUjjJ902k8IzvagQqRA13Cwuac_YD9efDbEoe0KzPHe8v2N7lbj_bCDiRTYs5oe7sn29YfZ7B9KmKxXDqVYmoYzt7ticIwSYM1zWxJWcCgF6X6FelhfUgcOHTew=w2940-h1476";

  return (
    <section className="pb-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Imagem Panorâmica Limpa */}
        <div className="relative rounded-[40px] md:rounded-[64px] overflow-hidden border border-white/10 shadow-2xl shadow-[#FF5A1F]/5 group mb-16">
          <img 
            src={imageUrl} 
            className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-[1.02]" 
            alt="Korah Showcase"
            loading="lazy"
          />
        </div>

        {/* Conteúdo de Fechamento abaixo da Imagem */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
           <h3 className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] text-white">
             O FUTURO DA CORRIDA É <span className="text-[#FF5A1F]">AGORA.</span>
           </h3>
           <p className="text-gray-400 text-xl md:text-2xl font-medium leading-relaxed">
             Não fique para trás. A revolução do treino inteligente já começou e você tem um lugar reservado.
           </p>
           
           <div className="pt-8">
              <button 
                onClick={onCtaClick}
                className="w-full sm:w-auto px-16 py-7 rounded-[28px] korah-gradient text-white font-black text-2xl md:text-3xl hover:brightness-110 transition-all active:scale-95 shadow-2xl shadow-[#FF5A1F]/30 uppercase italic tracking-tighter"
              >
                GARANTIR MINHA VAGA AGORA
              </button>
           </div>
           
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-700 pt-8">
             Vagas limitadas para os membros fundadores
           </p>
        </div>
      </div>
    </section>
  );
};

export default FinalVisual;
