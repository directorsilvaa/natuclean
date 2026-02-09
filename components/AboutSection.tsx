'use client';

export default function AboutSection() {
  return (
    <section id="quem-somos" className="w-full relative overflow-hidden">
      {/* Background verde */}
      <div 
        className="w-full min-h-[600px] relative"
        style={{
          backgroundImage: 'url("/bg-banner-home.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Conteúdo do About */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            {/* Imagem da pessoa */}
            <div className="relative">
              <img 
                src="/img-banner-home-foto1.png" 
                alt="Mulher com produtos de limpeza"
                className="w-full h-auto relative z-10"
              />
            </div>

            {/* Texto e Produtos */}
            <div className="relative">
              {/* Texto "Tudo para a sua casa!" */}
              <img 
                src="/chamada-banner-home-1.png" 
                alt="Tudo para a sua casa!"
                className="w-full max-w-md mb-8"
              />
              
              {/* Produtos */}
              <img 
                src="/Img-1.png" 
                alt="Produtos NatuClean"
                className="w-full max-w-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
