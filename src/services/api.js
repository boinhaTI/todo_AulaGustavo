const API_URL = "http://localhost:3000/tarefas"

export async function listarTarefas() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Erro ao listar tarefas");
  }

  const data = await response.json();
  return data;
}

export async function criarTarefa(tarefa) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(tarefa)
  })

  if (!response.ok) {
    throw new Error("Erro ao criar tarefa");
  }

  const data = await response.json();
  return data;
}

export async function atualizarTarefa(id, dadosAtualizados) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dadosAtualizados)
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar tarefa");
  }

  const data = await response.json();
  return data;
}

export async function deletarTarefa(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Erro ao deletar tarefa");
  }
}
