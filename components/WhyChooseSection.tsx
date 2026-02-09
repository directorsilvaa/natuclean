'use client';

export default function WhyChooseSection() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background com gradiente verde */}
      <div className="relative bg-gradient-to-br from-[#c8e6c9] via-[#a5d6a7] to-[#81c784] py-20 px-6">
        {/* Elementos decorativos - folhas */}
        <div className="absolute top-0 left-0 w-96 h-96 opacity-30">
          <div className="absolute top-10 left-10 w-64 h-64 bg-[#4CAF50] rounded-full blur-3xl"></div>
        </div>
        <div className="absolute bottom-0 right-0 w-96 h-96 opacity-30">
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#66BB6A] rounded-full blur-3xl"></div>
        </div>

        {/* Folha decorativa esquerda */}
        <div className="absolute left-0 top-1/4 w-48 h-48 opacity-40">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <ellipse cx="100" cy="100" rx="80" ry="100" fill="#4CAF50" transform="rotate(-30 100 100)" />
          </svg>
        </div>

        {/* Folha decorativa direita */}
        <div className="absolute right-0 bottom-1/4 w-48 h-48 opacity-40">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <ellipse cx="100" cy="100" rx="80" ry="100" fill="#66BB6A" transform="rotate(30 100 100)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Texto à esquerda */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Por que escolher<br />
                <span className="text-gray-800">a Natuclean?</span>
              </h2>
              
              <button className="bg-[#4CAF50] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#45a049] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                Conheça Nossa História
              </button>
            </div>

            {/* Produtos à direita */}
            <div className="relative flex justify-center items-center">
              <div className="relative w-full max-w-lg">
                {/* Produto principal - Limpaclean (azul) */}
                <div className="relative z-30 mx-auto w-64">
                  <img 
                    src="/Img-1.png" 
                    alt="Limpaclean"
                    className="w-full h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Produto amarelo - atrás à direita */}
                <div className="absolute top-8 right-0 z-20 w-40">
                  <img 
                    src="/Img-1.png" 
                    alt="Produto Amarelo"
                    className="w-full h-auto drop-shadow-xl opacity-90 hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Produto preto - atrás mais à direita */}
                <div className="absolute top-12 right-12 z-10 w-32">
                  <img 
                    src="/Img-1.png" 
                    alt="Limpa Pneus"
                    className="w-full h-auto drop-shadow-lg opacity-80 hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
