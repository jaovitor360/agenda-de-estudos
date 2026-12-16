// ===== DADOS =====
const atividades = [
  { id: 1, disciplina: "Front-End II", atividade: "Trabalho Agenda de Estudos", data: "2026-12-17", prioridade: "Alta", concluida: false },
  { id: 2, disciplina: "Banco de Dados", atividade: "Lista de exercícios SQL", data: "2026-12-19", prioridade: "Média", concluida: false },
  { id: 3, disciplina: "Inglês Técnico", atividade: "Leitura do texto 4", data: "2026-12-22", prioridade: "Baixa", concluida: true }
];
let proximoId = 4;
let idParaExcluir = null;

// ===== ELEMENTOS =====
const lista = document.querySelector("#listaAtividades");
const mensagemVazia = document.querySelector("#mensagemVazia");
const inputBusca = document.querySelector("#busca");
const filtroPrioridade = document.querySelector("#filtroPrioridade");

// ===== CARDS =====
function formatarData(data) {
  const partes = data.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function corDaPrioridade(prioridade) {
  if (prioridade === "Alta") return "bg-danger";
  if (prioridade === "Média") return "bg-warning text-dark";
  return "bg-success";
}

function criarCard(item) {
  const coluna = document.createElement("div");
  coluna.className = "col-12 col-md-6";

  const card = document.createElement("div");
  card.className = "card h-100";
  if (item.concluida) {
    card.classList.add("card-concluida");
  }

  const corpo = document.createElement("div");
  corpo.className = "card-body";

  const titulo = document.createElement("h5");
  titulo.className = "card-title texto-atividade";
  titulo.textContent = item.atividade;

  const disciplina = document.createElement("p");
  disciplina.className = "mb-1";
  disciplina.textContent = "Disciplina: " + item.disciplina;

  const data = document.createElement("p");
  data.className = "mb-2";
  data.textContent = "Entrega: " + formatarData(item.data);

  const badge = document.createElement("span");
  badge.className = "badge " + corDaPrioridade(item.prioridade);
  badge.textContent = item.prioridade;

  const botoes = document.createElement("div");
  botoes.className = "d-flex gap-2 mt-3";

  const btnConcluir = document.createElement("button");
  btnConcluir.className = "btn btn-sm btn-success";
  btnConcluir.textContent = item.concluida ? "Desfazer" : "Concluir";
  btnConcluir.addEventListener("click", function () {
    concluirAtividade(item.id);
  });

  const btnExcluir = document.createElement("button");
  btnExcluir.className = "btn btn-sm btn-danger";
  btnExcluir.textContent = "Excluir";
  btnExcluir.addEventListener("click", function () {
    abrirModalExcluir(item.id);
  });

  botoes.append(btnConcluir, btnExcluir);
  corpo.append(titulo, disciplina, data, badge, botoes);
  card.appendChild(corpo);
  coluna.appendChild(card);
  return coluna;
}

function renderizarAtividades() {
  const texto = inputBusca.value.trim().toLowerCase();
  const prioridade = filtroPrioridade.value;

  const filtradas = atividades.filter(function (item) {
    const combinaTexto = item.disciplina.toLowerCase().includes(texto) ||
                         item.atividade.toLowerCase().includes(texto);
    const combinaPrioridade = prioridade === "" || item.prioridade === prioridade;
    return combinaTexto && combinaPrioridade;
  });

  lista.innerHTML = "";
  if (filtradas.length === 0) {
    mensagemVazia.classList.remove("d-none");
  } else {
    mensagemVazia.classList.add("d-none");
  }

  filtradas.forEach(function (item) {
    lista.appendChild(criarCard(item));
  });

  atualizarContadores();
}

// ===== CONTADORES =====
function atualizarContadores() {
  const total = atividades.length;
  const concluidas = atividades.filter(function (item) { return item.concluida; }).length;
  document.querySelector("#contTotal").textContent = total;
  document.querySelector("#contConcluidas").textContent = concluidas;
  document.querySelector("#contPendentes").textContent = total - concluidas;
}
