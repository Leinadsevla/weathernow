# WeatherNow 🌤️

Um mini portal de previsão do tempo em tempo real desenvolvido em Next.js 14, utilizando App Router, Tailwind CSS e TypeScript. O projeto consome a OpenWeatherMap API para fornecer informações climáticas.

Desenvolvido por **Daniel Da Cunha Alves** (Matrícula: 2321560991001) para a disciplina de Sistema para Internet.

---

## 📋 Requisitos Atendidos

1. **Next.js 14 & App Router**: Estrutura organizada com `app/`, `components/` e variáveis de ambiente no `.env.local`.
2. **Rota Principal de Busca (`app/page.tsx`)**: Campo de busca interativo. Após submissão, consome a API e exibe: nome da cidade, temperatura atual, sensação térmica, descrição do clima e ícone do tempo.
3. **Rota Dinâmica (`app/cidade/[name]/page.tsx`)**: Página dedicada para o clima de uma cidade específica, exibindo todos os dados principais, além de: umidade, velocidade do vento e país. Navegação via `Link` diretamente do cartão de clima.
4. **Componentização**: Dois componentes reutilizáveis criados na pasta `components/`:
   - `SearchBar`
   - `WeatherCard`
5. **Rota Estática (`app/sobre/page.tsx`)**: Página com informações do aluno, descrição do projeto e uma elegante navegação de volta para a principal.
6. **Instruções no README** detalhando a configuração e inicialização local.

---

## ⚙️ Como configurar a API Key

O projeto precisa acessar a OpenWeatherMap API para buscar as informações.

1. Na raiz do projeto, crie um arquivo chamado `.env.local` (este arquivo já deve estar ignorado no `.gitignore`).
2. Adicione a sua chave de API fornecida no seguinte formato dentro do arquivo `.env.local`:

```env
NEXT_PUBLIC_WEATHER_KEY=sua_chave_de_api_aqui
```

---

## 🚀 Como rodar o projeto localmente

Siga os passos abaixo, em seu terminal de preferência, após ter clonado ou descompactado o repositório. Certifique-se de ter o Node.js instalado na máquina.

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra o navegador e acesse:
   [http://localhost:3000](http://localhost:3000)

---

## 🖼️ Estrutura de Diretórios e Arquitetura
- **`/app`**: Páginas e Layouts (App Router).
- **`/components`**: Componentes puramente focados na Interface de Usuário.
- **`/lib` (inline)**: Comunicação e funções auxiliares relacionadas à API de Tempo e Server Components otimizados para cache (`next: { revalidate: 60 }`).
