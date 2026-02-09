import Image from 'next/image';
import Link from 'next/link';

export default function AboutUsSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Imagem */}
          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/fachada-natuclean-600x400.jpg"
              alt="Fachada NatuClean"
              fill
              className="object-cover"
            />
          </div>

          {/* Conteúdo */}
          <div>
            <h2 className="text-4xl font-bold mb-4">
              Por que escolher a <span className="text-green-600">NatuClean?</span>
            </h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              <strong>Missão:</strong> Promover a melhoria na qualidade de vida das pessoas através de produtos com alta performance, sustentáveis e econômicos. Garantindo a longevidade em tudo que fazemos.
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              <strong>Visão:</strong> Soluções eficientes para a limpeza e higiene, de forma econômica e acessível para todos. Promovendo a saúde e bem estar.
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              <strong>Valores:</strong> Sustentabilidade, com as pessoas e meio ambiente. Qualidade de vida, contribuir para o bem estar social e econômico. Performance, garantia da qualidade em tudo que produzimos. Responsabilidade, construir um mundo com mais longevidade. Trabalho e honestidade, transparência e parceria com todos os nossos consumidores.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <p className="text-gray-600">100% Natural e Biodegradável</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <p className="text-gray-600">Alta Performance Comprovada</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl">✓</span>
                <p className="text-gray-600">Preço Justo e Acessível</p>
              </div>
            </div>

            <Link 
              href="/quem-somos"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Saiba Mais →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
