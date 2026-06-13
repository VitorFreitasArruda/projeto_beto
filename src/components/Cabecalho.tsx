import React from 'react';

export default function Cabecalho() {
  return (
    <header className="w-full bg-linear-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-12 px-4 shadow-md text-center">
      <div className="max-w-4xl mx-auto space-y-2">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-sm">
          TechNova Insights
        </h1>
        <p className="text-lg md:text-xl text-indigo-100 font-light max-w-2xl mx-auto">
          Explorando as fronteiras da tecnologia, inteligência artificial e o futuro da inovação digital.
        </p>
      </div>
    </header>
  );
}