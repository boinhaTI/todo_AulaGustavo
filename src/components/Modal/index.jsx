export default function Modal({
  isOpen,
  toggleModal,
  titulo,
  descricao,
  setTitulo,
  setDescricao,
  adicionarTarefa
}) {
  return (
    <div className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Adicionar nova tarefa</h2>
        
        {/* 1. Mudamos o onSubmit para o form capturar tanto o clique quanto o 'Enter' */}
        <form onSubmit={adicionarTarefa} className="flex flex-col gap-4">
          <input
            type="text"
            id="titulo"
            name="titulo"
            className="border border-gray-300 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Titulo da tarefa"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
          <textarea
            name="descricao"
            id="descricao"
            className="border border-gray-300 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Descrição da tarefa"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          ></textarea>

          <div className="flex justify-end gap-2">
            {/* 2. Adicionado type="button" para o Cancelar NUNCA disparar o formulário */}
            <button
              type="button" 
              onClick={() => toggleModal(!isOpen)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 cursor-pointer"
            >
              Cancelar
            </button>
            
            {/* 3. Definido como type="submit" para submeter o form corretamente */}
            <button 
              type="submit" 
              className="px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer"
            >
              Adicionar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
