
import React from 'react';

const Giveaways: React.FC = () => {
  const kitImageUrl = "https://lh3.googleusercontent.com/rd-d/ALs6j_GLp83_lfEMdn7GEGnWPyEh0-TbyLNpcSJLrAvVKb9PVoVeDF_8Uz6Hzs6ckqpejyTnNYjkZy1nYL2V6Wr5tBti0iDLd3-rlFUeeLXF6_eRIcfNMKA0BIrcbSgUKnK3p9G1dKKzhDMqHKU0dFE5axIZkIPegnhkCXM0gPEMF7J0dZo810f-ZDI6qU8TjL9lsIfRpodC4p_m1IPZwgnExLBEsXd1vb_GgrEYfPt0aWs3Wbgb7D9Qf6BoYTowqOZZO-ZteVf60AZdLF31RFO9BD86xwtpXIqTnGnEXPqN2HkgtjiZnDtedAOGe-srjdYvIgzcR2jGw3gLwRQ_RavZyacrSLVcBl1s2mbjbNavaZerJny3ivQSgueO1bne9-decTT5mwuZbqxdAsUGifGoiaWbB6ffBiwEX0h65mtBBoFXt3e8O1E9GK7dzDlhabhAh_vooSVYWYaOFQb7iFS46IeOYOKGPCJdSNzPMwy0_HlY8rTgrVchMdzOEuFBinaS7V1h82xiPumxgQLCunt5i9aUcYKQfvDLtcOoW6SdbyPdW4p0tGSyC41c_nKVZwSkIA4LjrdSv-9PqucJ8mT1udlziIK9COmzJK6j6v88l8OtWsC6yTbebDdFvjIhtnHdFqqZS1T6I1Oggtv47N8ciDwMtl99WaEEYMX_iJM_Dsh5Tsf1ttUdih04DSAUJagD_trwVtfiuw5hKpxkW4QMKbAvL8GQxXP-nr84m9Xt1V4rsmB3QzGyK9eLFMTfsJ15GFROWhNeLDAU59QoBLZ-6CFAH5nlsdRGiubuHKgBmjeaD_QcSjcqldikt2A1mylpyswuUa4pHGVTiNQumWWXEqQ9C5La6heg8mQhcgf_BIUgqGeT6zwS9_geP47HODwCwd_zb1xytgpTCF17krzo336CoWjBXnMKVa-6tojwXX9JOo1eZEluGJnSHbj0thwpyDde9TdlZuGhyn0QyOpZiOF67c9XsrB1VZqQV4doYGes1lJgFJEJBVOhkUUaYdGhDFObagB2Pwn5X1Np1HQGKYB0L9PX48rBihrLBBzy4vhivneScnE8liHPTLvKS-9YYCcpsGUEZTQQpCI1qfIjRvJSsAyvCQ8DcyiI6SW6gCkCILA3zIi9oDaS2kwz2U7pQ4qCPHhqlho3eaArhW9XsdkjpvlwC3VlEiT8dazcTVk-CZaKRBilICDmB2Vw49gtBmuDeRNH69V7hzLvYGjyzS7ILdDOyHFAONcdLnJz636Y0Z31AMNN7UgeCCPaBN7WUPuRxvZTV3Qq7NwsvTcyfbZBgEhlcJP_K6TNS9KqFjbYP5D4SM2JJwPKTyN2ph39s105VWrWCzkNuoFInW8FeHplZef_0RfrOBILiboQxw=w2940-h1476";
  const superKitImageUrl = "https://lh3.googleusercontent.com/rd-d/ALs6j_ELJZDmy7JwSK_1_LpscZsH74gIjUVq-ooR6MzWerd8S4POuIeXZsNQ7ZRAygJPSYSi4FZZ9R5ldT-huAW4aH3YUgM9y3t8APjAryk_jJOdoNaIyxmuGmoC10RzkPRQJWzaQ8VZp8yOiFBA2zsu5QbAkBnmhDBBcxZjTZ7NQO24-RmfCT1vz70ipvhaQWdwnLQKqlCNdT_5ThJ74iGeCVr24A-7vpXQoWYGyfCTKAR68KIREMXolqimfmxkTULq1dJAtnELgejOiMNbg3S3ZiHYRuiRBV4g33TdOlnPZTiSAfKCeezPx9Rq1VrCx_-9ZPpEMOyhauxMouvS3vy51uXthXHyGhxVWTwAsvvdmCYmzsw6_jkvXU5hBc92P_hAQiiRCyV1Rd3k5L-PRXxWB4ibVz2QwpBI2btKT3XHBMpKErI9uxh4NEEXTAzgyjR1843yEBnA7u1gRZjOm2d2Y3zjC_Wr0k3DAlFhd0WughR1OgPA0s7FNDsA6gSYCZUxIwIXzKC8FmKc181XnGIbEpgVYaYf8-N7I_k5odk16m-KQql1yti6XWhYucdXRzpLkj2Iu4UaSWREJ3PXMHfEjO-LnGbLdR8FO-uDVrsJczaSuehbcjE8iUt4u8ydTDuwI5xWV72tfIZ2kucS-YJfpQDV1eN5BKCv9XJJYN-bYGtJJU56b0paHypSIXhMWEQYRs_3uxakgNnmOzc-2Qk51ROih1TPcL5XMNSAKRTHhEPC5mgh0MfOcEWpv4INqjpiuxZdoV0jVNs37Hyi0dtSvRy5Un3-HSzvGPpFjIL3tJRFb09OMS17qWT9IOnGI1-yjoVVHuR2Vsqg9kkjMBQA_Mi6mD7_LJ0PkKOT61a5srZF_UU8LwfEK1v4qjq69T-EdwhEza1tP6cPg2_O5-7HTbv4GrB3F-6X7A002Kpqfd5Qn0hUN-cMCuTtBvIfuhAmr56q31eENf0Dj5rhz_zpViDHN4_mokrSOYmHOs4GGyLotzZkfYCEkPlztv1EGf0QKk_pJp-wWWZxb5M5CA4H5swjvf9k6CMiviAAFd9NP7SE1uGMl3QwH86g3OS8v5yZP81UGrt8dDVpNgZ-YHhEM6GGcGBAx89YuMv7rFo_HhG3wPh5u7eGC9ok9UY1Iz2V5trk-drcqAGXzQ_1rAOlB2X_iUxaggzsHtJR4Fc0pv6eDzBEJpXZPLMPAolZ4kpfFXDehzeqpJRolAQeYJ4UT7rAiDPdWTOeIWmsWw3s_b12lEaJsCViqv5PajCPPdF4FlHVFoTMAwWQaoLXbrqDT3PqaXhdV2Xqu5h7aah_5u9U13M_4nsyyOiT2R9FDNkKiDmeYARaxaC09XtbLvIuBTKd4hlxg72aJB37IFtwsQ=w2940-h1476?auditContext=prefetch";

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <div className="inline-block px-4 py-1 rounded-full bg-[#FF5A1F] text-white text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            🎁 Membros Fundadores
          </div>
          <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase leading-[0.9]">
            SORTEIOS <span className="text-[#FF5A1F]">EXCLUSIVOS</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto font-medium text-lg">
            Garanta sua vaga hoje e concorra a equipamentos de elite para levar sua corrida ao próximo nível.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card 1: Kit Korah ELITE */}
          <div className="lg:col-span-6 bg-[#111111] border border-white/5 rounded-[48px] p-8 md:p-12 flex flex-col group hover:border-[#FF5A1F]/40 transition-all overflow-hidden relative shadow-2xl">
             <div className="relative z-10 flex flex-col h-full">
                <div className="mb-10 w-full rounded-[32px] overflow-hidden bg-gradient-to-b from-white/5 to-transparent p-4 flex items-center justify-center min-h-[300px] md:min-h-[400px]">
                   <img 
                    src={kitImageUrl} 
                    alt="Kit Korah Elite" 
                    className="w-full h-full object-contain transform transition-transform duration-700 group-hover:scale-105 drop-shadow-[0_20px_50px_rgba(255,90,31,0.15)]" 
                   />
                </div>
                
                <div className="space-y-4 mt-auto">
                   <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-none">
                     KIT KORAH <span className="text-[#FF5A1F]">ELITE</span>
                   </h3>
                   <div className="space-y-2 py-4 border-y border-white/5">
                      {[
                        "Camiseta Atleta Korah - Cor Preto",
                        "Camiseta Atleta Korah - Cor Branca",
                        "Top Feminino Atleta Korah - Cor Preto",
                        "Top Feminino Atleta Korah - Cor Branca"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-300 font-bold italic uppercase tracking-tight">
                           <span className="text-[#FF5A1F]">✅</span> {item}
                        </div>
                      ))}
                   </div>
                   <div className="pt-4 flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 italic">Apenas para os 500 primeiros</span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-white px-3 py-1 bg-white/5 rounded-lg border border-white/10">10 Kits para sorteio</span>
                   </div>
                </div>
             </div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#FF5A1F]/5 rounded-full blur-[100px] pointer-events-none"></div>
          </div>

          {/* Card 2: Combo Supremo - Kit + Adidas Adizero */}
          <div className="lg:col-span-6 bg-[#111111] border-2 border-[#FF5A1F]/30 rounded-[48px] p-8 md:p-12 flex flex-col group hover:border-[#FF5A1F] transition-all overflow-hidden relative shadow-2xl">
             <div className="relative z-10 flex flex-col h-full">
                <div className="mb-10 w-full rounded-[32px] overflow-hidden bg-gradient-to-b from-[#FF5A1F]/10 to-transparent p-4 flex items-center justify-center min-h-[300px] md:min-h-[400px]">
                   <img 
                    src={superKitImageUrl} 
                    alt="Kit Korah Elite + Adidas Adizero" 
                    className="w-full h-full object-contain transform transition-transform duration-700 group-hover:scale-105 drop-shadow-[0_20px_60px_rgba(255,90,31,0.3)]" 
                   />
                </div>
                
                <div className="space-y-4 mt-auto">
                   <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 rounded-lg bg-[#FF5A1F] text-white text-[8px] font-black uppercase tracking-widest animate-pulse italic">Apenas 1 Sorteio</span>
                   </div>
                   <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-[0.95]">
                     KIT KORAH ELITE + <br/>
                     <span className="text-[#FF5A1F]">ADIDAS ADIZERO ADIOS PRO EVO</span>
                   </h3>
                   <div className="space-y-2 py-4 border-y border-white/10">
                      {[
                        "Tenis ADIZERO ADIOS PRO EVO",
                        "Camiseta Atleta Korah - Cor Preto",
                        "Camiseta Atleta Korah - Cor Branca",
                        "Top Feminino Atleta Korah - Cor Preto",
                        "Top Feminino Atleta Korah - Cor Branca"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-white font-black italic uppercase tracking-tight">
                           <span className="text-[#FF5A1F]">✅</span> {item}
                        </div>
                      ))}
                   </div>
                   <div className="pt-4 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 italic">Apenas para os 500 primeiros</span>
                         <div className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-ping"></div>
                            <span className="text-[10px] font-black text-white uppercase italic">Sorteio Exclusivo</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
             <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#FF5A1F]/20 rounded-full blur-[120px] pointer-events-none"></div>
          </div>

        </div>
        
        <p className="text-center mt-16 text-gray-700 font-bold italic text-sm uppercase tracking-[0.3em]">
          Urgência: Menos de 40 vagas disponíveis para os sorteios
        </p>
      </div>
    </section>
  );
};

export default Giveaways;
