import SearchBar from '@/components/SearchBar';
import WeatherCard from '@/components/WeatherCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WeatherNow - Início',
  description: 'Portal de previsão do tempo em tempo real.',
};

async function getWeather(city: string) {
  const key = process.env.NEXT_PUBLIC_WEATHER_KEY;
  if (!key) throw new Error('API Key não configurada');
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric&lang=pt_br`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  console.log(res);
  if (!res.ok) return null;
  return res.json();
}

export default async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const query = typeof searchParams.q === 'string' ? searchParams.q : undefined;
  let weatherData = null;
  let error = false;

  if (query) {
    weatherData = await getWeather(query);
    console.log(weatherData);
    if (!weatherData) {
      error = true;
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-80px)] flex-col items-center py-12 px-6 md:p-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="z-10 w-full max-w-5xl items-center flex flex-col font-sans">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mb-6 text-center drop-shadow-sm pb-2">
          WeatherNow
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 text-center max-w-2xl leading-relaxed">
          O seu mini portal de clima. Digite o nome de uma cidade para descobrir o clima em tempo real com precisão.
        </p>

        <SearchBar />

        <div className="mt-12 w-full flex justify-center">
          {error && (
            <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-800 text-red-700 dark:text-red-400 px-6 py-4 rounded-xl shadow-sm text-center">
              <p className="font-semibold text-lg">Cidade não encontrada</p>
              <p className="text-sm mt-1">Verifique o nome digitado e tente novamente.</p>
            </div>
          )}

          {weatherData && (
            <div className="w-full animate-in fade-in zoom-in duration-500">
              <WeatherCard
                cidade={weatherData.name}
                temperatura={weatherData.main.temp}
                sensacao={weatherData.main.feels_like}
                descricao={weatherData.weather[0].description}
                icone={weatherData.weather[0].icon}
                showLink={true}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
