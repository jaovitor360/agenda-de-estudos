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
// ===== FORMULÁRIO =====
const form = document.querySelector("#formAtividade");
const inputDisciplina = document.querySelector("#disciplina");
const inputAtividade = document.querySelector("#atividade");
const inputData = document.querySelector("#data");
const inputPrioridade = document.querySelector("#prioridade");

function limparErros() {
  document.querySelector("#erroDisciplina").textContent = "";
  document.querySelector("#erroAtividade").textContent = "";
  document.querySelector("#erroData").textContent = "";
  document.querySelector("#erroPrioridade").textContent = "";
}

function validarFormulario() {
  limparErros();
  let valido = true;
  const disciplina = inputDisciplina.value.trim();
  const atividade = inputAtividade.value.trim();

  if (disciplina === "") {
    document.querySelector("#erroDisciplina").textContent = "Informe a disciplina.";
    valido = false;
  } else if (disciplina.length < 3) {
    document.querySelector("#erroDisciplina").textContent = "Mínimo de 3 caracteres.";
    valido = false;
  }

  if (atividade === "") {
    document.querySelector("#erroAtividade").textContent = "Informe a atividade.";
    valido = false;
  } else if (atividade.length < 3) {
    document.querySelector("#erroAtividade").textContent = "Mínimo de 3 caracteres.";
    valido = false;
  }

  if (inputData.value === "") {
    document.querySelector("#erroData").textContent = "Informe a data de entrega.";
    valido = false;
  }

  if (inputPrioridade.value === "") {
    document.querySelector("#erroPrioridade").textContent = "Selecione a prioridade.";
    valido = false;
  }

  return valido;
}

function mostrarAlerta(mensagem) {
  const area = document.querySelector("#alerta");
  area.innerHTML = "";

  const alerta = document.createElement("div");
  alerta.className = "alert alert-success alert-dismissible fade show";
  alerta.textContent = mensagem;

  const fechar = document.createElement("button");
  fechar.type = "button";
  fechar.className = "btn-close";
  fechar.setAttribute("data-bs-dismiss", "alert");

  alerta.appendChild(fechar);
  area.appendChild(alerta);

  setTimeout(function () { alerta.remove(); }, 3000);
}

function cadastrarAtividade(evento) {
  evento.preventDefault();
  if (!validarFormulario()) return;

  const nova = {
    id: proximoId,
    disciplina: inputDisciplina.value.trim(),
    atividade: inputAtividade.value.trim(),
    data: inputData.value,
    prioridade: inputPrioridade.value,
    concluida: false
  };
  proximoId++;

  atividades.push(nova);
  form.reset();
  renderizarAtividades();
  mostrarAlerta("Atividade cadastrada com sucesso!");
}

form.addEventListener("submit", cadastrarAtividade);
// ===== CONCLUIR E EXCLUIR =====
const modalExcluir = new bootstrap.Modal(document.querySelector("#modalExcluir"));

function concluirAtividade(id) {
  const item = atividades.find(function (a) { return a.id === id; });
  item.concluida = !item.concluida;
  renderizarAtividades();
}

function abrirModalExcluir(id) {
  const item = atividades.find(function (a) { return a.id === id; });
  idParaExcluir = id;
  document.querySelector("#nomeExcluir").textContent = item.atividade;
  modalExcluir.show();
}

function confirmarExclusao() {
  const indice = atividades.findIndex(function (a) { return a.id === idParaExcluir; });
  if (indice !== -1) {
    atividades.splice(indice, 1);
  }
  modalExcluir.hide();
  renderizarAtividades();
}

document.querySelector("#btnConfirmarExcluir").addEventListener("click", confirmarExclusao);

// ===== BUSCA E FILTRO =====
inputBusca.addEventListener("input", renderizarAtividades);
filtroPrioridade.addEventListener("change", renderizarAtividades);
renderizarAtividades();
