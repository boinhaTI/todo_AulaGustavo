export default function Filter() {
  return (
    <div className="flex flex-col gap-2 bg-white rounded-xl drop-shadow-md p-4 mt-4">
      <input
        type="text"
        name="filtro"
        id="filtro"
        placeholder="Buscar tarefas..."
        className="border border-gray-200 p-4 rounded-xl bg-slate-50 outline-none focus:border-blue-600 transition-colors"
      />
      <div className="flex items-center gap-2">
        <button className="px-4 py-2 rounded-2xl cursor-pointer  hover:scale-105 transition-transform bg-gray-800 text-white">
          Todas
        </button>
        <button className="px-4 py-2 rounded-2xl cursor-pointer  hover:scale-105 transition-transform bg-gray-800 text-white">
          Pendentes
        </button>
        <button className="px-4 py-2 rounded-2xl cursor-pointer  hover:scale-105 transition-transform bg-gray-800 text-white">
          Cnocluídas
        </button>
      </div>
    </div>
  );
}
