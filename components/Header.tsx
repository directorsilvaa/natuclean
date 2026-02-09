'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-brand-green">
              NatuClean
            </Link>
          </div>
          
          <ul className="hidden md:flex items-center space-x-8">
            <li>
              <a href="#quem-somos" className="text-gray-700 hover:text-brand-green transition-colors font-medium">
                Quem Somos
              </a>
            </li>
            <li>
              <a href="#produtos" className="text-gray-700 hover:text-brand-green transition-colors font-medium">
                Produtos
              </a>
            </li>
            <li>
              <a href="#combos" className="text-gray-700 hover:text-brand-green transition-colors font-medium">
                Combos
              </a>
            </li>
            <li>
              <a href="#blog" className="text-gray-700 hover:text-brand-green transition-colors font-medium">
                Blog
              </a>
            </li>
            <li>
              <a 
                href="#contato" 
                className="bg-brand-green text-white px-6 py-2 rounded-lg hover:bg-brand-green-dark transition-colors font-medium"
              >
                Fale Conosco
              </a>
            </li>
            <li>
              <a 
                href="/consultor/login" 
                className="text-gray-700 hover:text-brand-green transition-colors font-medium"
              >
                Área do Consultor
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
