import Card from "./components/Card";
import Filter from "./components/Filter";
import Header from "./components/Header";
import Task from "./components/Task";

export default function App() {
  const tarefa = {
    titulo: "Estudar react",
    descricao: "Estudar componentes do react",
    status: "pendente"
  }

  return (
    <>
      <Header />
      <div className="flex flex-col gap-2 mt-4 sm:flex-row">
        <Card titulo={"Total de tarefas"} total={10}/>
        <Card titulo={"Pendentes"} total={2}/>
        <Card titulo={"Concluídas"} total={8}/>
      </div>
      <Filter/>
      <div className="flex flex-col gap-2 mt-4">
          <Task tarefa={tarefa} />
      </div>
    </>
  )
}