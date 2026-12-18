// 1. Gere seu endpoint em https://crudcrud.com e cole a URL abaixo.
//    O recurso "clientes" é criado automaticamente na primeira requisição.
//    Atenção: o endpoint expira em 24h e aceita no máximo 100 requisições.
const API_URL = "https://crudcrud.com/api/COLE_SEU_ENDPOINT_AQUI/clientes";

const form = document.getElementById("form-cliente");
const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const lista = document.getElementById("lista-clientes");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto, ehErro = false) {
  mensagem.textContent = texto;
  mensagem.classList.toggle("erro", ehErro);
}

// GET: busca todos os clientes
async function buscarClientes() {
  const resposta = await fetch(API_URL);
  if (!resposta.ok) {
    throw new Error(`Erro ao buscar clientes (status ${resposta.status})`);
  }
  return resposta.json();
}

// POST: cadastra um novo cliente
async function cadastrarCliente(cliente) {
  const resposta = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cliente),
  });
  if (!resposta.ok) {
    throw new Error(`Erro ao cadastrar cliente (status ${resposta.status})`);
  }
  return resposta.json();
}

// DELETE: remove um cliente pelo _id
async function excluirCliente(id) {
  const resposta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!resposta.ok) {
    throw new Error(`Erro ao excluir cliente (status ${resposta.status})`);
  }
  // O CrudCrud responde sem corpo no DELETE, então não chamamos .json()
}

// Renderiza a lista no DOM
function renderizarClientes(clientes) {
  lista.innerHTML = "";

  if (clientes.length === 0) {
    const vazio = document.createElement("li");
    vazio.className = "vazio";
    vazio.textContent = "Nenhum cliente cadastrado ainda.";
    lista.appendChild(vazio);
    return;
  }

  clientes.forEach((cliente) => {
    const item = document.createElement("li");
    item.className = "cliente";

    const dados = document.createElement("div");
    const nome = document.createElement("strong");
    nome.textContent = cliente.nome;
    const email = document.createElement("span");
    email.textContent = cliente.email;
    dados.append(nome, email);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "excluir";
    botao.textContent = "Excluir";
    botao.addEventListener("click", () => tratarExclusao(cliente._id));

    item.append(dados, botao);
    lista.appendChild(item);
  });
}

async function carregarClientes() {
  try {
    const clientes = await buscarClientes();
    console.log("Clientes recebidos:", clientes);
    renderizarClientes(clientes);
  } catch (erro) {
    console.error(erro);
    mostrarMensagem("Não foi possível carregar os clientes. Verifique o endpoint.", true);
  }
}

async function tratarExclusao(id) {
  try {
    await excluirCliente(id);
    console.log("Cliente excluído:", id);
    mostrarMensagem("Cliente excluído.");
    await carregarClientes();
  } catch (erro) {
    console.error(erro);
    mostrarMensagem("Não foi possível excluir o cliente.", true);
  }
}

form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const cliente = {
    nome: inputNome.value.trim(),
    email: inputEmail.value.trim(),
  };

  try {
    const criado = await cadastrarCliente(cliente);
    console.log("Cliente cadastrado:", criado);
    mostrarMensagem("Cliente salvo.");
    form.reset();
    inputNome.focus();
    await carregarClientes();
  } catch (erro) {
    console.error(erro);
    mostrarMensagem("Não foi possível salvar o cliente.", true);
  }
});

// Ao abrir a página, lista os clientes já cadastrados
carregarClientes();