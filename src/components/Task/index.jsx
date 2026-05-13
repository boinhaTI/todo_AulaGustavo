import { Circle } from "lucide-react";

export default function Task({ tarefa }) {
  return (
    <div className="flex flex-col bg-white rounded-xl drop-shadow-md w-full p-4 gap-4">
      <div className="w-full flex items-start gap-2 justify-between cursor-pointer">
        <Circle />
        <div className="flex flex-col sm:flex-row justify-between w-full">
          <div className="flex flex-col">
            <h2 className="font-bold text-md">{tarefa.titulo}</h2>
            <p className="font-base text-gray-600">{tarefa.descricao}</p>
          </div>
          <div className="w-fit flex items-center px-4 py-2 text-xs font-bold rounded-full mt-2 bg-red-600 text-white">
            {tarefa.status}
          </div>
        </div>
      </div>
      <div className="w-full flex gap-2 items-center justify-end">
        <button className="px-3 py-1 bg-red-700 text-white font-medium rounded-md hover:bg-red-800 cursor-pointer">
          Excluir
        </button>
      </div>
    </div>
  );
}
