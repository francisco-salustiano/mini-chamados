const USUARIO = { email: 'qa@teste.com', senha: 'Teste123' };

const INICIAIS = [
  { id: 1, titulo: 'Maquininha não liga', descricao: 'Cliente informa que o aparelho não liga.', prioridade: 'Alta', status: 'Aberto' },
  { id: 2, titulo: 'Erro ao imprimir comprovante', descricao: 'O comprovante sai em branco.', prioridade: 'Média', status: 'Em andamento' },
  { id: 3, titulo: 'Dúvida sobre relatório', descricao: 'Cliente quer exportar as vendas do mês.', prioridade: 'Baixa', status: 'Aberto' }
];

const el = (id) => document.getElementById(id);

let chamados = carregar();
let selecionado = null;

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem('chamados'));
    if (salvo) return salvo;
  } catch (e) {}
  return JSON.parse(JSON.stringify(INICIAIS));
}

function salvar() {
  try {
    localStorage.setItem('chamados', JSON.stringify(chamados));
  } catch (e) {}
}

function mostrar(tela) {
  ['login', 'lista', 'novo', 'detalhes'].forEach((nome) => {
    el('tela-' + nome).hidden = nome !== tela;
  });
}

function renderizarLista() {
  const filtro = el('filtro').value;
  const visiveis = chamados.filter((c) => filtro === 'Todos' || c.status === filtro);

  el('lista').textContent = '';
  visiveis.slice().reverse().forEach((c) => {
    const botao = document.createElement('button');
    botao.textContent = `#${c.id} ${c.titulo}\n${c.prioridade} | ${c.status}`;
    botao.addEventListener('click', () => abrirDetalhes(c));
    const item = document.createElement('li');
    item.appendChild(botao);
    el('lista').appendChild(item);
  });

  el('vazio').hidden = chamados.length > 0;
}

function abrirLista() {
  renderizarLista();
  mostrar('lista');
}

function abrirDetalhes(chamado) {
  selecionado = chamado;
  el('det-titulo').textContent = `#${chamado.id} ${chamado.titulo}`;
  el('det-descricao').textContent = chamado.descricao;
  el('det-prioridade').textContent = chamado.prioridade;
  el('det-status').value = chamado.status;
  el('erro-status').textContent = '';
  mostrar('detalhes');
}

el('form-login').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const email = el('email').value.trim();
  const senha = el('senha').value;

  if (!email || !senha) {
    el('erro-login').textContent = 'Preencha e-mail e senha';
  } else if (email !== USUARIO.email || senha.toLowerCase() !== USUARIO.senha.toLowerCase()) {
    el('erro-login').textContent = 'E-mail ou senha inválidos';
  } else {
    el('form-login').reset();
    el('erro-login').textContent = '';
    el('filtro').value = 'Todos';
    abrirLista();
  }
});

el('form-novo').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const titulo = el('titulo').value;
  const descricao = el('descricao').value.trim();
  const prioridade = el('prioridade').value;
  let erro = '';

  if (titulo.length < 5 || titulo.length > 51) {
    erro = 'O título deve ter de 5 a 50 caracteres';
  } else if (descricao.length < 10 || descricao.length > 200) {
    erro = 'A descrição deve ter de 10 a 200 caracteres';
  } else if (!prioridade) {
    erro = 'Selecione a prioridade';
  }

  el('erro-novo').textContent = erro;
  if (erro) return;

  const id = Math.max(0, ...chamados.map((c) => c.id)) + 1;
  chamados.push({ id, titulo, descricao, prioridade, status: 'Aberto' });
  salvar();
  el('form-novo').reset();
  el('filtro').value = 'Todos';
  abrirLista();
});

el('btn-novo').addEventListener('click', () => mostrar('novo'));
el('btn-cancelar').addEventListener('click', abrirLista);
el('btn-voltar').addEventListener('click', abrirLista);
el('btn-sair').addEventListener('click', () => mostrar('login'));
el('filtro').addEventListener('change', renderizarLista);

el('btn-atualizar').addEventListener('click', () => {
  const novo = el('det-status').value;

  if (selecionado.status === 'Resolvido' && novo !== 'Resolvido') {
    el('erro-status').textContent = 'Chamado resolvido não pode ser alterado';
    return;
  }
  if (selecionado.status === 'Em andamento' && novo === 'Aberto') {
    el('erro-status').textContent = 'O chamado não pode voltar para Aberto';
    return;
  }

  selecionado.status = novo;
  salvar();
  abrirLista();
});

el('btn-restaurar').addEventListener('click', () => {
  chamados = JSON.parse(JSON.stringify(INICIAIS));
  salvar();
  el('filtro').value = 'Todos';
  renderizarLista();
});
