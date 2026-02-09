'use client';

export default function ProductHighlight() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Conheça nossos <span className="text-[#4CAF50]">destaques</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="relative group cursor-pointer h-96 bg-gradient-to-br from-[#4CAF50] to-[#45a049] rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            
            {/* Decorative SVG Background */}
            <svg
              width="424"
              className="absolute top-0 left-0 w-full h-full scale-[2] translate-x-6 group-hover:scale-50 group-hover:opacity-0 duration-300 group-hover:delay-0 delay-200 opacity-20"
              height="424"
              viewBox="0 0 424 424"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7.40649 39.5516L6.81714 36.5893C6.66936 36.1865 6.40715 35.8672 6.03051 35.6314C5.65387 35.3956 5.26462 35.3515 4.86275 35.4989C3.51103 35.9948 2.71814 37.449 2.48409 39.8616C2.2366 42.2376 2.45543 44.3595 3.14059 46.2271C3.82576 48.0948 4.76689 49.4738 5.96398 50.3642C7.14765 51.218 8.28748 51.4438 9.38347 51.0418C10.516 50.6263 11.4266 50.0014 12.1153 49.167C12.804 48.3327 13.3391 47.3054 13.7204 46.0852C14.5159 43.5082 14.9914 40.7369 15.147 37.7714C15.1974 37.005 15.242 36.4486 15.2807 36.102C15.3558 35.742 15.4848 35.5285 15.6674 35.4615C15.8866 35.3811 16.05 35.4874 16.1574 35.7803C16.6008 36.9888 16.7113 38.5894 16.489 40.5822C16.2668 42.575 16.0313 44.1364 15.7826 45.2664C15.5571 46.3463 15.1873 47.5415 14.6732 48.8519C13.5989 51.5728 11.6917 53.4358 8.95177 54.441C6.86939 55.2049 5.01152 55.0555 3.37814 53.9928C1.76787 52.88 0.653738 51.4813 0.0357491 49.7968C-1.49579 45.622 -1.76282 42.126 -0.76534 39.3087C0.255238 36.4413 2.15378 34.4983 4.93029 33.4798C6.09935 33.0509 7.12686 33.0271 8.01285 33.4084C8.92193 33.7397 9.51753 34.2898 9.79965 35.0589C10.3236 36.4871 10.4575 37.6429 10.2013 38.5263C9.94506 39.4097 9.45163 39.9855 8.72097 40.2535C8.09991 40.4814 7.66175 40.2474 7.40649 39.5516Z" fill="white"/>
            </svg>

            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Limpeza Profunda</h3>
                <p className="text-white/90 text-lg">
                  Produtos especializados para uma limpeza completa e eficiente
                </p>
              </div>
              
              <button className="bg-white text-[#4CAF50] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
                Ver Produtos
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative group cursor-pointer h-96 bg-gradient-to-br from-[#2d7a32] to-[#1e5a23] rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            
            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Linha Sustentável</h3>
                <p className="text-white/90 text-lg">
                  Produtos ecológicos que cuidam do meio ambiente
                </p>
              </div>
              
              <button className="bg-white text-[#2d7a32] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
                Conhecer Linha
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative group cursor-pointer h-96 bg-gradient-to-br from-[#66BB6A] to-[#4CAF50] rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            
            <div className="relative z-10 p-8 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Combos Especiais</h3>
                <p className="text-white/90 text-lg">
                  Kits completos com preços promocionais
                </p>
              </div>
              
              <button className="bg-white text-[#4CAF50] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
                Ver Combos
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
