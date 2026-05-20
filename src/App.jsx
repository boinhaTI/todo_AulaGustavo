import { useState } from "react";
import Card from "./components/Card";
import Filter from "./components/Filter";
import Header from "./components/Header";
import Task from "./components/Task";
import { criarTarefa } from "./services/api";

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [isOpen, toggleModal] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");

  async function adicionarTarefa() {
    if (titulo.trim() === "" || descricao.trim() === "") {
      alert("Por favor, preencha os campos!")
      return;
    }

    const novaTarefa = {
      id: Date.now(),
      titulo,
      descricao,
      status: "pendente",
      concluida: false
    }

    try {
      const tarefaCriada = await criarTarefa(novaTarefa)

      setTarefas((tarefasAtuais) => [...tarefasAtuais, novaTarefa])
      setTitulo("");
      setDescricao("");
      toggleModal(false);
    } catch (error) {
      console.error("Erro ao adicionar tarefa: ", error);
    }
  }

  return (
    <>
      <Header
        isOpen={isOpen}
        toggleModal={toggleModal}
        titulo={titulo}
        descricao={descricao}
        setTitulo={setTitulo}
        setDescricao={setDescricao}
        adicionarTarefa={adicionarTarefa}
      />
      <div className="flex flex-col gap-2 mt-4 sm:flex-row">
        <Card titulo={"Total de tarefas"} total={10}/>
        <Card titulo={"Pendentes"} total={2}/>
        <Card titulo={"Concluídas"} total={8}/>
      </div>
      <Filter/>
      <div className="flex flex-col gap-2 mt-4">
        {tarefas.map((tarefa) => (
            <Task key={tarefa.id} tarefa={tarefa} />
        ))}
      </div>
    </>
  )
}