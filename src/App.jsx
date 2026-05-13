import Card from "./components/Card";
import Filter from "./components/Filter";
import Header from "./components/Header";

export default function App() {
  return (
    <>
      <Header />
      <div className="flex flex-col gap-2 mt-4 sm:flex-row">
        <Card titulo={"Total de tarefas"} total={10}/>
        <Card titulo={"Pendentes"} total={2}/>
        <Card titulo={"Concluídas"} total={8}/>
      </div>
      <Filter/>
    </>
  )
}