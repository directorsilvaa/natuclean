'use client';

const products = [
  {
    title: 'Análise Completa',
    description: 'Avaliamos suas necessidades de limpeza para entender o que você realmente precisa.',
    image: '/img-banner-home-foto1.png'
  },
  {
    title: 'Planos Personalizados',
    description: 'Planos de limpeza personalizados desenvolvidos para as condições e clima da sua casa.',
    image: '/img-banner-home-foto1.png'
  },
  {
    title: 'Nutrição e Cuidado',
    description: 'Produtos especializados para manter sua casa limpa e com crescimento saudável.',
    image: '/img-banner-home-foto1.png'
  },
  {
    title: 'Solo e Raízes',
    description: 'Melhora a saúde do solo para fortalecer raízes e vitalidade de longo prazo.',
    image: '/img-banner-home-foto1.png'
  },
  {
    title: 'Controle de Pragas',
    description: 'Tratamentos eficazes que protegem sua casa sem uso excessivo de químicos.',
    image: '/img-banner-home-foto1.png'
  }
];

export default function ProductsSection() {
  return (
    <section id="produtos" className="py-20 bg-gradient-to-b from-[#f5f5dc] to-[#e8e8d0]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight max-w-xl">
            Cuidados para sua casa<br />
            em que você pode confiar
          </h2>
          <p className="text-gray-600 text-lg max-w-md">
            Tratamentos inteligentes que protegem toda a sua casa hoje e ajudam ela a prosperar amanhã.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-[#6B8E23] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 group cursor-pointer"
            >
              {/* Content */}
              <div className="p-6 h-48 flex flex-col justify-between">
                <div>
                  <h3 className="text-white text-xl font-bold mb-3 leading-tight">
                    {product.title}
                  </h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
