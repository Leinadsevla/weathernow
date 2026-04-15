import WeatherCard from '@/components/WeatherCard';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: { name: string } }) {
  return {
    title: `Clima em ${decodeURIComponent(params.name)} - WeatherNow`,
    description: `Previsão do tempo e detalhes climáticos para ${decodeURIComponent(params.name)}`,
  };
}

async function getWeather(city: string) {
  const key = process.env.NEXT_PUBLIC_WEATHER_KEY;
  if (!key) throw new Error('API Key não configurada');
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric&lang=pt_br`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}

export default async function CidadeDetalhes({
  params,
}: {
  params: { name: string };
}) {
  const decodedName = decodeURIComponent(params.name);
  const weatherData = await getWeather(decodedName);

  if (!weatherData) {
    return (
      <main className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center p-6 md:p-24 bg-gradient-to-br from-indigo-50/50 via-white to-cyan-50/50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="bg-red-100 dark:bg-red-900/40 border border-red-300 dark:border-red-800 text-red-800 dark:text-red-300 px-8 py-6 rounded-2xl shadow-sm text-center max-w-md">
          <p className="font-bold text-2xl mb-2">Cidade não encontrada</p>
          <p className="text-md mb-6">Não foi possível carregar os detalhes para &quot;{decodedName}&quot;.</p>
          <Link href="/" className="inline-flex items-center gap-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200 underline">
            Voltar para a página inicial
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-[calc(100vh-80px)] flex-col items-center py-12 px-6 md:p-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full flex flex-col items-center">
        <Link 
          href="/" 
          className="mb-8 flex items-center gap-2 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors bg-white/50 dark:bg-gray-800/50 px-5 py-2.5 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm font-medium focus:ring-2 focus:ring-blue-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Nova Busca
        </Link>
        
        <WeatherCard 
          cidade={weatherData.name}
          pais={weatherData.sys.country}
          temperatura={weatherData.main.temp}
          sensacao={weatherData.main.feels_like}
          descricao={weatherData.weather[0].description}
          icone={weatherData.weather[0].icon}
          umidade={weatherData.main.humidity}
          vento={weatherData.wind.speed}
          showLink={false}
        />
      </div>
    </main>
  );
}
