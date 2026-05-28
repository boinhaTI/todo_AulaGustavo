export default function Filter({
  filtro,
  setFiltro,
  termoFiltro,
  setTermoFiltro,
}) {
  return (
    <div className="flex flex-col gap-2 bg-white rounded-xl drop-shadow-md p-4 mt-4">
      <input
        type="text"
        name="filtro"
        id="filtro"
        placeholder="Buscar tarefas..."
        value={termoFiltro}
        onChange={(e) => setTermoFiltro(e.target.value)}
        className="border border-gray-200 p-4 rounded-xl bg-slate-50 outline-none focus:border-blue-600 transition-colors"
      />
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFiltro("todas")}
          className={`px-4 py-2 rounded-2xl cursor-pointer  hover:scale-105 transition-transform ${filtro === "todas" ? "bg-blue-600 text-white" : "bg-gray-800 text-white"}`}
        >
          Todas
        </button>
        <button
          onClick={() => setFiltro("pendente")}
          className={`px-4 py-2 rounded-2xl cursor-pointer hover:scale-105 transition-transform ${
            filtro === "pendente"
              ? "bg-yellow-500 text-white"
              : "bg-gray-800 text-white"
          }`}
        >
          Pendentes
        </button>
        <button
          onClick={() => setFiltro("concluida")}
          className={`px-4 py-2 rounded-2xl cursor-pointer hover:scale-105 transition-transform ${
            filtro === "concluida"
              ? "bg-green-600 text-white"
              : "bg-gray-800 text-white"
          }`}
        >
          Concluídas
        </button>
      </div>
    </div>
  );
}
