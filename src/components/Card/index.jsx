export default function Card({titulo, total}) {
  function inserirCorNumero() {
    switch(titulo) {
      case 'Total de tarefas':
        return "text-gray-800";
      case "Concluídas":
        return "text-green-600";
      case "Pendentes":
        return "text-red-600";
      default:
      return "";
    }
  }

  return (
    <div className="bg-white rounded-xl drop-shadow-md p-4 w-full">
      <p className="font=thin">{titulo}</p>
      <h2 className={"font-bold text-3xl " + inserirCorNumero()}>{total}</h2>
    </div>
  )
}