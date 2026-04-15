import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WeatherNow - Sobre',
  description: 'Sobre o projeto e o desenvolvedor',
};

export default function Sobre() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 shadow-[inset_0_0_100px_rgba(0,0,0,0.05)] bg-gradient-to-br from-indigo-50/50 via-white to-cyan-50/50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-2xl w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-10 border border-gray-200/50 dark:border-gray-700/50 shadow-xl transition-all hover:shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Sobre o Projeto
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            O <strong>WeatherNow</strong> é um mini portal de previsão do tempo desenvolvido em 
            Next.js 14 utilizando App Router e Tailwind CSS, construído como avaliação da disciplina de programação.
            Consome dados em tempo real da OpenWeatherMap API para prover os dados climáticos.
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-6 mb-10 border border-gray-100 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Dados do Aluno
          </h2>
          <ul className="space-y-4">
            <li className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-800">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Nome Completo</span>
              <span className="text-gray-900 dark:text-gray-100 font-bold text-right">Daniel Da Cunha Alves</span>
            </li>
            <li className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-800">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Matrícula</span>
              <span className="text-gray-900 dark:text-gray-100 font-bold text-right font-mono">2321560991001</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Curso</span>
              <span className="text-gray-900 dark:text-gray-100 font-bold text-right">Sistema para Internet</span>
            </li>
          </ul>
        </div>

        <div className="flex justify-center">
          <Link 
            href="/"
            className="group flex items-center gap-2 px-8 py-3.5 bg-gray-900 hover:bg-gray-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium rounded-xl shadow-md transition-all focus:ring-4 focus:ring-gray-300 dark:focus:ring-blue-900"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Voltar para a Página Principal
          </Link>
        </div>
      </div>
    </div>
  );
}
