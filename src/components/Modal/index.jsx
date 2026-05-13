export default function Modal() {
  return (
    <div className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Adicionar nova tarefa</h2>
        <form className="flex flex-col gap-4">
          <input type="text" id="titulo" name="titulo" className="border border-gray-300 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-600" placeholder="Titulo da tarefa"/>
          <textarea name="descricao" id="descricao" className="border border-gray-300 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-600" placeholder="Descrição da tarefa"></textarea>

          <div className="flex justify-end gap-2">
            <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 cursor-pointer">Cancelar</button>
            <button className="px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer">Adicionar</button>
          </div>
        </form>
      </div>
    </div>
  );
}