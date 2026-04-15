import Link from 'next/link';

interface WeatherCardProps {
  cidade: string;
  pais?: string;
  temperatura: number;
  sensacao: number;
  descricao: string;
  icone: string;
  umidade?: number;
  vento?: number;
  showLink?: boolean;
}

export default function WeatherCard({
  cidade,
  pais,
  temperatura,
  sensacao,
  descricao,
  icone,
  umidade,
  vento,
  showLink = false,
}: WeatherCardProps) {
  const iconUrl = `https://openweathermap.org/img/wn/${icone}@4x.png`;

  return (
    <div className="w-full max-w-md mx-auto bg-white/40 dark:bg-gray-800/60 backdrop-blur-lg border border-white/30 dark:border-gray-700/50 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-3xl p-8 flex flex-col items-center mt-8 transition-transform hover:scale-[1.02] duration-300">
      <div className="text-center w-full">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white drop-shadow-sm">
          {cidade}{pais ? `, ${pais}` : ''}
        </h2>
        
        <div className="flex flex-col items-center justify-center my-6">
          <div className="relative w-32 h-32 flex items-center justify-center bg-blue-100/50 dark:bg-blue-900/30 rounded-full shadow-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={iconUrl} 
              alt={descricao} 
              className="w-32 h-32 object-contain drop-shadow-md"
            />
          </div>
          <p className="mt-4 text-6xl font-black text-gray-800 dark:text-gray-100 drop-shadow-sm">
            {Math.round(temperatura)}&deg;C
          </p>
          <p className="mt-2 text-xl text-gray-600 dark:text-gray-300 capitalize font-medium">
            {descricao}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-center mt-6 p-4 bg-white/50 dark:bg-gray-900/50 rounded-2xl">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Sensação Térmica</span>
            <span className="text-xl font-bold text-gray-800 dark:text-gray-200">{Math.round(sensacao)}&deg;C</span>
          </div>
          
          {umidade !== undefined && (
            <div className="flex flex-col">
              <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Umidade</span>
              <span className="text-xl font-bold text-gray-800 dark:text-gray-200">{umidade}%</span>
            </div>
          )}
          
          {vento !== undefined && (
            <div className="flex flex-col col-span-2 pt-2 border-t border-gray-200 dark:border-gray-700 mt-2">
              <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Velocidade do Vento</span>
              <span className="text-xl font-bold text-gray-800 dark:text-gray-200">{vento} m/s</span>
            </div>
          )}
        </div>

        {showLink && (
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 w-full">
            <Link 
              href={`/cidade/${encodeURIComponent(cidade)}`}
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-600/30 transition-all focus:ring-4 focus:ring-blue-500/50"
            >
              Ver Detalhes Completos
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
