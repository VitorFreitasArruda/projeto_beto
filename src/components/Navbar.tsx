'use client';

import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / Nome do Projeto */}
        <div className="text-white font-bold text-lg tracking-tight">
          Portal<span className="text-blue-500">Acessível</span>
        </div>

        {/* Links de Navegação conectados com a Página Principal */}
        <div className="flex space-x-6">
          <a 
            href="#" 
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Início
          </a>
          <a 
            href="#artigos" 
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Artigos
          </a>
          <a 
            href="#equipe" 
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Equipe
          </a>
          <a 
            href="#contato" 
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Contato
          </a>
        </div>
      </div>
    </nav>
  );
}