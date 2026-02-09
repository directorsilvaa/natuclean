'use client';

export default function GuaranteeSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-gradient-to-r from-[#a8e6e3] to-[#c8f2f0] rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2 items-center">
            {/* Texto à esquerda */}
            <div className="p-12 md:p-16 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
                <span className="italic font-normal">Natuclean é limpeza</span>
                <br />
                <span className="text-[#00ACC1] text-5xl md:text-6xl font-black italic">
                  garantida!
                </span>
              </h2>
              
              <button className="bg-[#00ACC1] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#0097A7] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                Peça agora!
              </button>
            </div>

            {/* Imagem à direita */}
            <div className="relative h-full min-h-[400px]">
              <img 
                src="/img-banner-home-foto1.png" 
                alt="Pessoa limpando"
                className="absolute right-0 top-0 h-full w-full object-cover object-left"
              />
            </div>
          </div>

          {/* Elementos decorativos */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 left-1/4 w-24 h-24 bg-white/30 rounded-full blur-xl"></div>
        </div>
      </div>
    </section>
  );
}
