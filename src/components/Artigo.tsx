'use client';

import React, { useState } from 'react';

interface ArtigoProps {
  titulo: string;
  resumo: string;
  conteudoCompleto: string;
}

export default function Artigo({ titulo, resumo, conteudoCompleto }: ArtigoProps) {
  const [expandido, setExpandido] = useState(false);

  return (
    <article className="flex flex-col h-full bg-white rounded-2xl shadow-xs border border-slate-100 hover:shadow-md transition-all duration-300 overflow-hidden">
      <div className="p-6 flex flex-col grow">
        <div className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-50 rounded-full w-max mb-4">
          Tecnologia Educacional
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
          {titulo}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-4 grow">
          {resumo}
        </p>

        {expandido && (
          <div className="mt-2 mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100 text-slate-700 text-sm leading-relaxed duration-300">
            {conteudoCompleto}
          </div>
        )}

        <button 
          onClick={() => setExpandido(!expandido)}
          className="w-full md:w-max px-5 py-2.5 bg-slate-900 text-white font-medium text-sm rounded-xl hover:bg-blue-600 transition-colors duration-200 cursor-pointer"
        >
          {expandido ? 'Ler menos' : 'Ler mais'}
        </button>
      </div>
    </article>
  );
}

// Exportação correta do ItemFaq para o seu page.tsx encontrar sem erros
export function ItemFaq({ pergunta, resposta }: { pergunta: string; resposta: string }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div className="border-b border-slate-200 pb-4">
      <button 
        onClick={() => setAberto(!aberto)} 
        className="w-full flex justify-between items-center text-left font-semibold text-slate-900 py-2 cursor-pointer hover:text-blue-600 transition-colors"
      >
        <span>{pergunta}</span>
        <span className="text-xl text-slate-400">{aberto ? '−' : '+'}</span>
      </button>
      {aberto && <p className="text-sm text-slate-600 mt-2 leading-relaxed">{resposta}</p>}
    </div>
  );
}