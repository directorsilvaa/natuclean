'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';

const productsData = [
  {
    id: 1,
    name: 'Multiuso Premium',
    description: 'Limpeza profunda para todos os ambientes com fórmula biodegradável e fragrância suave.',
    price: 'R$ 24,90',
    variants: [
      { color: '#4CAF50', name: 'Limão', img: '/Img-1.png' },
      { color: '#66BB6A', name: 'Lavanda', img: '/Img-1.png' },
      { color: '#2d7a32', name: 'Eucalipto', img: '/Img-1.png' },
    ]
  },
  {
    id: 2,
    name: 'Desinfetante Total',
    description: 'Elimina 99,9% das bactérias e vírus, protegendo toda sua família com segurança.',
    price: 'R$ 29,90',
    variants: [
      { color: '#81C784', name: 'Fresh', img: '/Img-1.png' },
      { color: '#4CAF50', name: 'Herbal', img: '/Img-1.png' },
      { color: '#388E3C', name: 'Citrus', img: '/Img-1.png' },
    ]
  },
  {
    id: 3,
    name: 'Lava-Louças Eco',
    description: 'Remove gordura e resíduos sem agredir suas mãos ou o meio ambiente.',
    price: 'R$ 19,90',
    variants: [
      { color: '#66BB6A', name: 'Neutro', img: '/Img-1.png' },
      { color: '#4CAF50', name: 'Coco', img: '/Img-1.png' },
      { color: '#2d7a32', name: 'Maçã', img: '/Img-1.png' },
    ]
  },
];

function ProductCard({ product }: { product: typeof productsData[0] }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className='w-full max-w-[320px] mx-auto'>
      <div className='rounded-2xl p-4 bg-white shadow-xl hover:shadow-2xl transition-all duration-300'>
        {/* Image Container */}
        <div className='relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 p-6'>
          <img
            src={selectedVariant.img}
            alt={product.name}
            className='h-56 w-full object-contain transition-all duration-500 hover:scale-110'
          />
          
          {/* Favorite Button */}
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`absolute top-4 right-4 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg transition-all duration-300 hover:scale-110 ${
              isFavorite ? 'text-red-500' : 'text-gray-400'
            }`}
          >
            <Heart 
              className={`w-5 h-5 transition-all duration-300 ${
                isFavorite ? 'fill-red-500' : ''
              }`}
            />
          </button>
        </div>

        {/* Product Info */}
        <div className='pt-4'>
          <div className='flex justify-between items-start mb-2'>
            <h3 className='font-bold text-xl text-gray-900'>{product.name}</h3>
            <span className='font-bold text-xl text-[#4CAF50]'>{product.price}</span>
          </div>
          
          <p className='text-sm text-gray-600 mb-4 leading-relaxed'>
            {product.description}
          </p>

          {/* Color Variants */}
          <div className='flex items-center justify-between mb-4'>
            <span className='text-xs font-semibold text-gray-500 uppercase tracking-wide'>
              Fragrância: {selectedVariant.name}
            </span>
            <div className='flex gap-2'>
              {product.variants.map((variant, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedVariant(variant)}
                  className={`relative w-8 h-8 rounded-full border-2 transition-all duration-300 hover:scale-110 ${
                    selectedVariant.color === variant.color
                      ? 'border-gray-900 shadow-lg'
                      : 'border-gray-200'
                  }`}
                >
                  <span
                    className='absolute inset-1 rounded-full'
                    style={{ backgroundColor: variant.color }}
                  ></span>
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button className='w-full bg-[#4CAF50] text-white py-3 rounded-xl font-semibold hover:bg-[#45a049] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl'>
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  return (
    <section className='py-20 bg-gradient-to-b from-gray-50 to-white'>
      <div className='max-w-7xl mx-auto px-6'>
        {/* Header */}
        <div className='text-center mb-16'>
          <span className='inline-block px-4 py-2 bg-[#4CAF50]/10 text-[#4CAF50] rounded-full text-sm font-semibold mb-4'>
            Produtos em Destaque
          </span>
          <h2 className='text-4xl md:text-5xl font-black text-gray-900 mb-4'>
            Conheça nossos <span className='text-[#4CAF50]'>destaques</span>
          </h2>
          <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
            Produtos premium com múltiplas fragrâncias para você escolher
          </p>
        </div>

        {/* Products Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {productsData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
