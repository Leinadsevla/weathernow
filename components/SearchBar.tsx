'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
  const [cidade, setCidade] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (cidade.trim() !== '') {
      router.push(`/?q=${encodeURIComponent(cidade)}`);
    }
  };

  return (
    <form 
      onSubmit={handleSearch} 
      className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mx-auto"
    >
      <input
        type="text"
        placeholder="Digite o nome de uma cidade..."
        value={cidade}
        onChange={(e) => setCidade(e.target.value)}
        className="flex-1 px-5 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-lg"
      />
      <button 
        type="submit"
        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all sm:w-auto w-full text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
      >
        Buscar
      </button>
    </form>
  );
}
