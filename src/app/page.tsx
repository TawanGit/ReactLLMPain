"use client";

import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md max-w-md w-full text-center ">
        <div className="text-6xl mb-4">
          <span role="img" aria-label="hospital">
            🏥
          </span>
        </div>

        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          What Pain I Am Feeling
        </h1>

        <p className="text-gray-600 mb-6">
          Descubra a possível causa da sua dor através de uma avaliação guiada
          por IA. Responda algumas perguntas simples e receba orientações
          personalizadas.
        </p>

        <Link href="/steps">
          <button className="w-full py-3 text-white font-semibold rounded-md bg-gradient-to-r from-blue-500 to-pink-500 cursor-pointer transition duration-300 hover:brightness-110">
            Iniciar Avaliação
          </button>
        </Link>

        <p className="text-xs text-gray-400 mt-4">
          Este app não substitui consulta médica profissional
        </p>
      </div>
    </main>
  );
}
