'use client';

export default function HeroSection() {
  return (
    <section className="w-full relative overflow-hidden">
      {/* Background verde */}
      <div 
        className="w-full min-h-[600px] relative animate-subtle-zoom"
        style={{
          backgroundImage: 'url("/bg-banner-home.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Navbar dentro do hero */}
        <div className="absolute top-8 left-0 right-0 z-10 px-6 md:px-12">
          <div className="max-w-6xl mx-auto bg-white/95 backdrop-blur-md rounded-full shadow-xl px-8 py-4 border border-gray-100">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center">
                <img 
                  src="/logo.webp" 
                  alt="NatuClean Logo" 
                  className="h-12 w-auto"
                />
              </div>
              
              {/* Menu */}
              <ul className="hidden md:flex items-center gap-10">
                <li>
                  <a href="#quem-somos" className="text-gray-700 hover:text-[#4CAF50] transition-all duration-300 font-semibold text-sm tracking-wide relative group">
                    Quem Somos
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4CAF50] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a href="#produtos" className="text-gray-700 hover:text-[#4CAF50] transition-all duration-300 font-semibold text-sm tracking-wide relative group">
                    Produtos
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4CAF50] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a href="#combos" className="text-gray-700 hover:text-[#4CAF50] transition-all duration-300 font-semibold text-sm tracking-wide relative group">
                    Combos ▾
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4CAF50] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a href="#blog" className="text-gray-700 hover:text-[#4CAF50] transition-all duration-300 font-semibold text-sm tracking-wide relative group">
                    NatuBlog
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4CAF50] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a href="#contato" className="text-gray-700 hover:text-[#4CAF50] transition-all duration-300 font-semibold text-sm tracking-wide relative group">
                    Fale Conosco
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4CAF50] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
                <li>
                  <a href="#area-consultor" className="bg-[#4CAF50] text-white px-6 py-2.5 rounded-full hover:bg-[#45a049] transition-all duration-300 font-semibold text-sm tracking-wide shadow-md hover:shadow-lg hover:scale-105">
                    Área do Consultor
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Conteúdo do Hero */}
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-12">
          <div className="grid md:grid-cols-2 gap-48 items-center">
            
            {/* Imagem da pessoa */}
            <div className="relative -ml-32">
              <img 
                src="/img-banner-home-foto1.png" 
                alt="Mulher com produtos de limpeza"
                className="w-full h-auto relative z-10 scale-[1.8] origin-center"
              />
            </div>

            {/* Texto e Produtos */}
            <div className="relative ml-24">
              {/* Texto "Tudo para a sua casa!" */}
              <div className="mb-8">
                <h1 className="text-6xl md:text-7xl font-black italic leading-tight">
                  <span className="text-[#4CAF50]">Tudo</span>
                  <br />
                  <span className="text-[#2d7a32]">para a sua</span>
                  <br />
                  <span className="text-[#4CAF50]">casa!</span>
                </h1>
              </div>
              
              {/* Produtos */}
              <img 
                src="/Img-1.png" 
                alt="Produtos NatuClean"
                className="w-full max-w-sm animate-bounce-in"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
