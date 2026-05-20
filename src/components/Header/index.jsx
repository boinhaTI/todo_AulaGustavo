import { Plus } from "lucide-react";
import Modal from "../Modal";

export default function Header({
  isOpen,
  toggleModal,
  titulo,
  descricao,
  setTitulo,
  setDescricao,
  adicionarTarefa,
}) {
  return (
    <header className="flex flex-col items-center gap-4 sm:flex-row">
      <div className="flex flex-col gap-2 w-full">
        <small className="font-medium text-sm text-blue-500">Todo List</small>
        <h1 className="font-bold text-4xl text-gray-800">Minhas Tarefas</h1>
        <p className="font--thin text-sm text-slate-500">
          Gerencie as suas tarefas de forma prática!
        </p>
      </div>
      <button
        onClick={() => toggleModal(!isOpen)}
        className="w-full flex items-center justify-center bg-blue-600 rounded-md text-white drop-shadow-md px-4 py-2 hover:bg-blue-700 hover:scale-105 transition-all cursor-pointer max-w-xl"
      >
        <Plus />
        Nova Tarefa
      </button>

      {isOpen && (
        <Modal
          isOpen={isOpen}
          toggleModal={toggleModal}
          titulo={titulo}
          descricao={descricao}
          setTitulo={setTitulo}
          setDescricao={setDescricao}
          adicionarTarefa={adicionarTarefa}
        />
      )}
    </header>
  );
}
