import React from 'react';

export default function Equipe() {
  const integrantes: string[] = ['Carlos Fernando', 'João Vitor'];

  return (
    <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200/60 max-w-2xl mx-auto my-12 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Equipe: <span className="text-indigo-600">Tech Vision</span>
          </h2>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Projeto Acadêmico de Desenvolvimento
          </p>
        </div>
        <div className="mt-2 md:mt-0 px-4 py-1.5 bg-indigo-100 text-indigo-700 text-sm font-bold rounded-full w-max">
          Turma: 2DSA
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
          Integrantes do Grupo
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {integrantes.map((nome, index) => (
            <li 
              key={index} 
              className="flex items-center space-x-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm"
            >
              <div className="w-8 h-8 rounded-full bg-linear-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                {nome.charAt(0)}
              </div>
              <span className="font-semibold text-slate-700">{nome}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}