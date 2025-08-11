// 1. "use client" -  Informa ao Next.js que esta página é interativa
"use client";

// 2. Importando as "peças de Lego" do React e o Axios
import { useState } from 'react';
// CORREÇÃO 1: Importar o AxiosError junto com o axios para tratar erros especificamente
import axios, { AxiosError } from 'axios';

// 3. O Componente da Nossa Página
export default function HomePage() {
  // 4. Criando "caixas" de estado para guardar informações
  const [tema, setTema] = useState('');
  const [cargaHoraria, setCargaHoraria] = useState(4);
  const [perfilTurma, setPerfilTurma] = useState('');
  const [objetivos, setObjetivos] = useState('');

  const [planoGerado, setPlanoGerado] = useState(''); // Para guardar a resposta da IA
  const [isLoading, setIsLoading] = useState(false);  // Para mostrar um aviso de "carregando"
  const [error, setError] = useState('');          // Para mostrar mensagens de erro

  // 5. A Função Mágica que é chamada ao enviar o formulário
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault(); // Impede o recarregamento padrão da página
    setIsLoading(true);     // Começa a mostrar o "carregando"
    setError('');           // Limpa erros antigos
    setPlanoGerado('');     // Limpa o plano antigo

    // CORREÇÃO 2: Usar a variável de ambiente para a URL do backend.
    // Isto permite que o código funcione tanto localmente quanto online (na Vercel).
    // O '||' serve como um fallback para o ambiente de desenvolvimento local.
    const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3000';

    try {
      // 6. A chamada de API com o Axios para o nosso backend!
      const response = await axios.post(`${apiUrl}/gemini/gerar-plano`, {
        tema,
        cargaHoraria: Number(cargaHoraria), // Garante que é um número
        perfilTurma,
        objetivos,
      });

      // 7. A resposta chegou! Guardamos na nossa "caixa" de estado
      setPlanoGerado(response.data);

    } catch (err) { // CORREÇÃO 3: Remover o ': any' e tratar o erro de forma específica
      // 8. Se algo deu errado...
      if (err instanceof AxiosError) {
        setError('Erro de comunicação: Não foi possível conectar ao servidor. Verifique se o backend está online.');
      } else {
        setError('Ocorreu um erro inesperado ao processar o pedido.');
      }
      console.error("Detalhes do erro:", err); // Mostra o erro detalhado no console do navegador
    } finally {
      // 9. Independentemente de sucesso ou erro, paramos de carregar
      setIsLoading(false);
    }
  };

  // 10. O HTML (JSX) que desenha a nossa página
  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-gray-50">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-gray-800">Plano Mágico ✨</h1>
          <p className="mt-2 text-xl text-gray-600">
            Seu planejamento, mediação e avaliação em um só clique
          </p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-md">
          {/* Campos do formulário... */}
          <div>
            <label htmlFor="tema" className="block text-sm font-medium text-gray-700">Tema da Aula</label>
            <input type="text" id="tema" value={tema} onChange={(e) => setTema(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"/>
          </div>

          <div>
            <label htmlFor="cargaHoraria" className="block text-sm font-medium text-gray-700">Carga Horária (horas)</label>
            <input type="number" id="cargaHoraria" value={cargaHoraria} onChange={(e) => setCargaHoraria(Number(e.target.value))} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"/>
          </div>

          <div>
            <label htmlFor="perfilTurma" className="block text-sm font-medium text-gray-700">Perfil da Turma</label>
            <textarea id="perfilTurma" value={perfilTurma} onChange={(e) => setPerfilTurma(e.target.value)} required rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"></textarea>
          </div>

          <div>
            <label htmlFor="objetivos" className="block text-sm font-medium text-gray-700">Objetivos de Aprendizagem</label>
            <textarea id="objetivos" value={objetivos} onChange={(e) => setObjetivos(e.target.value)} required rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"></textarea>
          </div>

          {/* Botão de Envio */}
          <div>
            <button type="submit" disabled={isLoading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300">
              {isLoading ? 'Gerando Magia...' : 'Gerar Plano de Aula'}
            </button>
          </div>
        </form>

        {/* Se houver erro */}
        {error && <div className="mt-6 p-4 bg-red-100 text-red-700 rounded-md">{error}</div>}

        {/* Área de Resultado */}
        {planoGerado && (
          <div className="mt-10 bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Seu Plano de Aula Gerado:</h2>
            <pre className="whitespace-pre-wrap text-gray-700 bg-gray-50 p-4 rounded-md font-sans">{planoGerado}</pre>
          </div>
        )}
      </div>
    </main>
  );
}