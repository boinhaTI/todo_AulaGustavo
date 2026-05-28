import { useState, useEffect } from "react";
import Card from "./components/Card";
import Filter from "./components/Filter";
import Header from "./components/Header";
import Task from "./components/Task";
import {
  criarTarefa,
  listarTarefas,
  atualizarTarefa,
  deletarTarefa,
} from "./services/api";

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [isOpen, toggleModal] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [termoFiltro, setTermoFiltro] = useState("");

  useEffect(() => {
    async function carregarTarefas() {
      try {
        const dados = await listarTarefas();
        setTarefas(dados);
      } catch (error) {
        console.error("Erro ao carregar tarefas: ", error);
      }
    }
    carregarTarefas();
  }, []);

  async function adicionarTarefa(e) {
    if (e) e.preventDefault();
    if (titulo.trim() === "" || descricao.trim() === "") {
      alert("Por favor, preencha os campos!");
      return;
    }

    const novaTarefa = {
      id: Date.now().toString(),
      titulo,
      descricao,
      status: "pendente",
      concluida: false,
    };

    try {
      const tarefaCriada = await criarTarefa(novaTarefa);
      setTarefas((tarefasAtuais) => [...tarefasAtuais, tarefaCriada]);
      setTitulo("");
      setDescricao("");
      toggleModal(false);
    } catch (error) {
      console.error("Erro ao adicionar tarefa: ", error);
    }
  }

  async function alternarConclusaoTarefa(tarefa) {
    try {
      const response = await atualizarTarefa(tarefa.id, {
        status: tarefa.status == "pendente" ? "concluida" : "pendente",
        concluida: !tarefa.concluida,
      });
      setTarefas((tarefasAtuais) =>
        tarefasAtuais.map((t) => (t.id === tarefa.id ? response : t)),
      );
    } catch (error) {
      console.error("Erro ao atualizar tarefa: ", error);
    }
  }

  async function removerTarefa(id) {
    if (!confirm("Tem certeza que deseja excluir esta tarefa?")) {
      return;
    }
    try {
      await deletarTarefa(id);
      setTarefas((tarefasAtuais) => tarefasAtuais.filter((t) => t.id !== id));
    } catch (error) {
      console.error("Erro ao deletar tarefa: ", error);
    }
  }
  const tarefasFiltradas = tarefas.filter((tarefa) => {
    const statusCorresponde = filtro === "todas" || tarefa.status === filtro;

    const termoCorresponde = tarefa.titulo
      .toLowerCase()
      .includes(termoFiltro.toLowerCase());

    return statusCorresponde && termoCorresponde;
  });

  const totalTarefas = tarefas.length;
  const totalPendentes = tarefas.filter((t) => !t.concluida).length;
  const totalConcluidas = tarefas.filter((t) => t.concluida).length;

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
        <Card titulo={"Total de tarefas"} total={totalTarefas} />
        <Card titulo={"Pendentes"} total={totalPendentes} />
        <Card titulo={"Concluídas"} total={totalConcluidas} />
      </div>
      <Filter
        filtro={filtro}
        setFiltro={setFiltro}
        termoFiltro={termoFiltro}
        setTermoFiltro={setTermoFiltro}
      />
      <div className="flex flex-col gap-2 mt-4">
        {tarefasFiltradas.map((tarefa) => (
          <Task
            key={tarefa.id}
            tarefa={tarefa}
            removerTarefa={() => removerTarefa(tarefa.id)}
            alternarConclusaoTarefa={() => alternarConclusaoTarefa(tarefa)}
          />
        ))}
      </div>
    </>
  );
}
