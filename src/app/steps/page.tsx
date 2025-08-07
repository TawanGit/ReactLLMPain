"use client";

import React, { useState } from "react";

type Option = {
  id: string;
  emoji: string;
  title: string;
  description: string;
};

type Step = {
  title: string;
  subtitle: string;
  options: Option[];
};

const steps: Step[] = [
  {
    title: "Onde você sente dor?",
    subtitle: "Passo 1 de 4",
    options: [
      {
        id: "costas",
        emoji: "🦴",
        title: "Costas",
        description: "Dor nas costas",
      },
      {
        id: "cabeca",
        emoji: "🧠",
        title: "Cabeça",
        description: "Dor de cabeça",
      },
      {
        id: "abdomen",
        emoji: "🧘‍♂️",
        title: "Abdômen",
        description: "Dor abdominal",
      },
      {
        id: "articulacoes",
        emoji: "🦵",
        title: "Articulações",
        description: "Dor nas articulações",
      },
    ],
  },
  {
    title: "Quando a dor aparece?",
    subtitle: "Passo 2 de 4",
    options: [
      {
        id: "manha",
        emoji: "🌅",
        title: "Manhã",
        description: "Logo ao acordar",
      },
      {
        id: "noite",
        emoji: "🌙",
        title: "Noite",
        description: "Antes de dormir",
      },
      {
        id: "sempre",
        emoji: "🔁",
        title: "Sempre",
        description: "Durante o dia todo",
      },
      {
        id: "movimento",
        emoji: "🏃‍♂️",
        title: "Movimento",
        description: "Quando me mexo",
      },
    ],
  },
  {
    title: "Qual a intensidade da dor?",
    subtitle: "Passo 3 de 4",
    options: [
      { id: "leve", emoji: "🙂", title: "Leve", description: "Incomoda pouco" },
      {
        id: "moderada",
        emoji: "😐",
        title: "Moderada",
        description: "Afeta meu dia",
      },
      {
        id: "forte",
        emoji: "😣",
        title: "Forte",
        description: "Difícil de suportar",
      },
      {
        id: "insuportavel",
        emoji: "😭",
        title: "Insuportável",
        description: "Não consigo aguentar",
      },
    ],
  },
  {
    title: "Há quanto tempo sente dor?",
    subtitle: "Passo 4 de 4",
    options: [
      { id: "hoje", emoji: "📅", title: "Hoje", description: "Começou hoje" },
      {
        id: "semana",
        emoji: "🗓️",
        title: "Essa semana",
        description: "Começou nos últimos dias",
      },
      { id: "mes", emoji: "📆", title: "Esse mês", description: "Faz semanas" },
      {
        id: "muito_tempo",
        emoji: "⏳",
        title: "Muito tempo",
        description: "Meses ou mais",
      },
    ],
  },
];

export default function Page() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const step = steps[currentStep];
  const selected = answers[currentStep];

  const handleSelect = (optionId: string) => {
    setAnswers({ ...answers, [currentStep]: optionId });
  };

  console.log(answers);

  const goNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async () => {
    const response = await fetch("http://localhost:3003/webhook", {
      method: "POST",
      body: JSON.stringify({
        symptonOne: answers[0],
        symptonTwo: answers[1],
        symptonThree: answers[2],
        symptonFour: answers[3],
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log(response);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-4 flex flex-col items-center px-4 pt-12">
      {/* Stepper */}
      <div className="flex items-center space-x-4 mb-8">
        {steps.map((_, index) => (
          <div key={index} className="flex items-center">
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full font-bold 
              ${
                index === currentStep
                  ? "bg-gradient-to-r from-blue-400 to-pink-400 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {index + 1}
            </div>
            {index < steps.length - 1 && (
              <div className="w-6 h-px bg-gray-300 mx-2" />
            )}
          </div>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold mb-2 text-gray-800">{step.title}</h1>
      <p className="text-gray-500 mb-10">{step.subtitle}</p>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        {step.options.map((option) => (
          <div
            key={option.id}
            onClick={() => handleSelect(option.id)}
            className={`cursor-pointer rounded-xl border-2 p-6 flex flex-col items-center transition 
              ${
                selected === option.id
                  ? "border-red-400"
                  : "border-yellow-300 hover:border-yellow-500"
              }`}
          >
            <div className="text-4xl mb-2">{option.emoji}</div>
            <h2 className="font-semibold text-lg text-gray-800">
              {option.title}
            </h2>
            <p className="text-sm text-gray-500 mt-1 text-center">
              {option.description}
            </p>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-between w-full max-w-3xl mt-12 px-2">
        <button
          onClick={goBack}
          disabled={currentStep === 0}
          className="bg-white border px-6 py-3 rounded-md font-medium text-gray-700 disabled:opacity-40"
        >
          Voltar
        </button>

        {currentStep === steps.length - 1 ? (
          <button
            onClick={handleFinish}
            disabled={!selected}
            className={`px-6 py-3 rounded-md font-medium text-white transition hover:brightness-110 cursor-pointer
              ${
                selected
                  ? "bg-gradient-to-r from-green-400 to-green-600"
                  : "bg-gradient-to-r from-green-200 to-green-300 cursor-not-allowed"
              }`}
          >
            Finalizar
          </button>
        ) : (
          <button
            onClick={goNext}
            disabled={!selected}
            className={`px-6 py-3 rounded-md font-medium text-white transition 
              ${
                selected
                  ? "bg-gradient-to-r from-blue-400 to-pink-400"
                  : "bg-gradient-to-r from-blue-200 to-pink-200 cursor-not-allowed"
              }`}
          >
            Próximo
          </button>
        )}
      </div>
    </main>
  );
}
