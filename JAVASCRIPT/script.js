let tarefas = JSON.parse(localStorage.getItem('tarefas_n2')) || [];
let filtroAtual = 'todas';

const inputTarefa = document.getElementById('nova-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaTarefas = document.getElementById('lista-tarefas');
const botoesFiltro = document.querySelectorAll('.btn-filtro');
const msgErro = document.getElementById('msg-erro');

function salvarDados() {
    localStorage.setItem('tarefas_n2', JSON.stringify(tarefas));
}

function exibirErro(mensagem) {
    msgErro.textContent = mensagem;
    msgErro.style.display = 'block';
    setTimeout(() => {
        msgErro.style.display = 'none';
    }, 3000);
}

function renderizarTarefas() {
    listaTarefas.innerHTML = '';

    const tarefasFiltradas = tarefas.filter(tarefa => {
        if (filtroAtual === 'pendentes') return !tarefa.concluida;
        if (filtroAtual === 'concluidas') return tarefa.concluida;
        return true;
    });

    if (tarefasFiltradas.length === 0) {
        listaTarefas.innerHTML = '<p style="text-align:center; color:#888;">Lista vazia.</p>';
        return;
    }

    tarefasFiltradas.forEach((tarefa, indexOriginal) => {
        const li = document.createElement('li');
        if (tarefa.concluida) li.classList.add('concluida');

        li.innerHTML = `
            <span class="texto-tarefa">${tarefa.texto}</span>
            <div class="acoes">
                <button class="btn-concluir" onclick="alternarStatus(${indexOriginal})">
                    ${tarefa.concluida ? 'Desfazer' : 'Concluir'}
                </button>
                <button class="btn-excluir" onclick="excluirTarefa(${indexOriginal})">Excluir</button>
            </div>
        `;

        listaTarefas.appendChild(li);
    });
}

function adicionarTarefa() {
    const texto = inputTarefa.value.trim();

    if (texto === '') {
        exibirErro('Digite uma tarefa antes de adicionar!');
        return;
    }

    tarefas.push({ texto: texto, concluida: false });
    inputTarefa.value = '';
    
    salvarDados();
    renderizarTarefas();
}

function alternarStatus(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    salvarDados();
    renderizarTarefas();
}

function excluirTarefa(index) {
    tarefas.splice(index, 1);
    salvarDados();
    renderizarTarefas();
}

function aplicarFiltro(botao) {
    botoesFiltro.forEach(b => b.classList.remove('ativo'));
    botao.classList.add('ativo');
    filtroAtual = botao.getAttribute('data-filtro');
    renderizarTarefas();
}

btnAdicionar.addEventListener('click', adicionarTarefa);

inputTarefa.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') adicionarTarefa();
});

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => aplicarFiltro(botao));
});

renderizarTarefas();