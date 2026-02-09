'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'Os produtos NatuClean são biodegradáveis?',
    answer: 'Sim! Todos os nossos produtos são formulados com ingredientes biodegradáveis e seguros para o meio ambiente. Nos preocupamos com a sustentabilidade e o futuro do nosso planeta.'
  },
  {
    question: 'Qual é o prazo de entrega?',
    answer: 'O prazo de entrega varia de acordo com sua região. Para a região metropolitana, entregamos em até 3 dias úteis. Para outras regiões, o prazo pode variar entre 5 a 10 dias úteis.'
  },
  {
    question: 'Os produtos são seguros para uso com crianças e pets?',
    answer: 'Sim! Nossos produtos são desenvolvidos com fórmulas seguras e não tóxicas. No entanto, recomendamos manter fora do alcance de crianças e pets, e seguir as instruções de uso na embalagem.'
  },
  {
    question: 'Vocês fazem entregas para todo o Brasil?',
    answer: 'Sim, realizamos entregas para todo o território nacional. Os custos e prazos de frete variam de acordo com a localidade.'
  },
  {
    question: 'Como posso me tornar um revendedor NatuClean?',
    answer: 'Ficamos felizes com seu interesse! Entre em contato conosco através do nosso WhatsApp ou e-mail para conhecer nosso programa de revendedores e condições especiais.'
  },
  {
    question: 'Os produtos têm garantia?',
    answer: 'Sim! Todos os nossos produtos possuem garantia de qualidade. Se você não ficar satisfeito com sua compra, oferecemos devolução em até 7 dias após o recebimento.'
  },
  {
    question: 'Qual a validade dos produtos?',
    answer: 'Nossos produtos têm validade de 24 meses a partir da data de fabricação, quando armazenados adequadamente em local fresco e seco.'
  },
  {
    question: 'Posso comprar em atacado?',
    answer: 'Sim! Oferecemos condições especiais para compras em grande quantidade. Entre em contato conosco para solicitar um orçamento personalizado.'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Perguntas <span className="text-green-600">Frequentes</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tire suas dúvidas sobre nossos produtos e serviços
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-green-500 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-800 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`flex-shrink-0 text-green-600 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center p-8 bg-green-50 rounded-lg">
          <h3 className="text-xl font-bold mb-2">Ainda tem dúvidas?</h3>
          <p className="text-gray-600 mb-4">
            Nossa equipe está pronta para ajudar você!
          </p>
          <a
            href="#contato"
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Entre em Contato
          </a>
        </div>
      </div>
    </section>
  );
}
