'use client';

import React, { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Instagram } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Newsletter email:', email);
    setShowSuccess(true);
    setEmail('');
    
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  return (
    <>
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl z-50 animate-bounce">
          <p className="font-semibold">✓ Obrigado por se inscrever!</p>
          <p className="text-sm">Em breve você receberá nossas novidades.</p>
        </div>
      )}

      <footer className="relative bg-gradient-to-b from-green-600 to-green-700 text-white overflow-hidden">
        {/* Logo Central no Topo */}
        <div className="flex justify-center -mt-20 mb-12 relative z-10">
          <div className="bg-white rounded-full p-8 shadow-2xl">
            <Image
              src="/logo.webp"
              alt="NatuClean Logo"
              width={100}
              height={100}
              className="object-contain"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-8">
          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Newsletter Section */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Receba nossas novidades
              </h2>
              <p className="text-lg mb-6 text-green-50">
                Inscreva-se na nossa newsletter e fique por dentro de dicas e promoções
              </p>
              
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-6 py-3 rounded-full text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                  placeholder="Seu melhor e-mail"
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-white text-green-700 rounded-full font-semibold hover:bg-gray-100 transition-all hover:scale-105"
                >
                  Enviar
                </button>
              </form>
            </div>

            {/* Links Section */}
            <div className="grid grid-cols-3 gap-8">
              {/* Produtos */}
              <div>
                <h3 className="text-lg font-bold mb-4">Produtos</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="hover:text-green-100 transition-colors">Aromatizantes</Link></li>
                  <li><Link href="#" className="hover:text-green-100 transition-colors">Automotiva</Link></li>
                  <li><Link href="#" className="hover:text-green-100 transition-colors">Lava Louças</Link></li>
                  <li><Link href="#" className="hover:text-green-100 transition-colors">Lavanderia</Link></li>
                  <li><Link href="#" className="hover:text-green-100 transition-colors">Limpeza Geral</Link></li>
                </ul>
              </div>

              {/* A Natuclean */}
              <div>
                <h3 className="text-lg font-bold mb-4">A Natuclean</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="#" className="hover:text-green-100 transition-colors">NatuBlog</Link></li>
                  <li><Link href="#" className="hover:text-green-100 transition-colors">Produtos</Link></li>
                  <li><Link href="#" className="hover:text-green-100 transition-colors">Privacidade</Link></li>
                </ul>
              </div>

              {/* Redes Sociais */}
              <div>
                <h3 className="text-lg font-bold mb-4">Social</h3>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm hover:text-green-100 transition-colors"
                >
                  <div className="bg-white text-green-700 p-2 rounded-full">
                    <Instagram size={18} />
                  </div>
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Brand Logo */}
          <div className="flex justify-center py-8 border-y border-green-400">
            <Image
              src="/logo.webp"
              alt="NatuClean Logo"
              width={150}
              height={150}
              className="object-contain"
            />
          </div>

          {/* Copyright */}
          <div className="text-center pt-8 text-sm">
            <p>&copy; 2023-2026 NatuClean. Todos os direitos reservados.</p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-5 pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z" fill="white"/>
          </svg>
        </div>
      </footer>
    </>
  );
};

export default Footer;
