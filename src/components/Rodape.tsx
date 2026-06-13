import React from 'react';

export default function Rodape() {
  return (
    <footer className="w-full bg-slate-950 text-slate-400 py-8 px-4 border-t border-slate-900 text-center text-sm mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© 2026 Todos os direitos reservados.</p>
        <p className="text-xs text-slate-600">
          Desenvolvido com Next.js, TypeScript & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}