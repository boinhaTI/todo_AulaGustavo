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
    return;
  }

  const data = await response.json();
  return data;
}