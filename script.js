// ========================================
// 1. PEGA ELEMENTOS DO HTML (SELECIONADORES)
// ========================================
/* getElementById('id') = acha elemento pelo ID do HTML */
const taskInput = document.getElementById('taskInput');   // Campo de texto
const addBtn = document.getElementById('addBtn');         // Botão "Adicionar"
const taskList = document.getElementById('taskList');     // Lista <ul>

// ========================================
// 2. EVENTOS (OUVINTES) - QUANDO CLICAR
// ========================================
/* addEventListener = "escuta" cliques/teclas */
addBtn.addEventListener('click', addTask);  // Clique no botão ADICIONA

// Bonus: Enter no input adiciona tarefa
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addTask();  // Enter = addTask()
});

// ========================================
// 3. FUNÇÃO AUXILIAR: CRIA BOTÃO DELETE (X)
// ========================================
function criarBtnDelete(newItem) {
    /* Cria botão X reutilizável */
    const btnDelete = document.createElement('button');
    btnDelete.innerHTML = '<i class="fa-solid fa-xmark"></i>';  // Ícone X
    btnDelete.classList.add('delete-btn');  // Classe CSS
    
    /* Quando clicar no X: remove tarefa E salva */
    btnDelete.addEventListener('click', function(e) {
        e.stopPropagation();  // Impede clique no li
        taskList.removeChild(newItem);  // Remove da tela
        salvarTasks();  // Salva lista atualizada
    });
    return btnDelete;
}

// ========================================
// 4. FUNÇÃO PRINCIPAL: ADICIONA NOVA TAREFA
// ========================================
function addTask() {
    /* 1. Pega texto do input e limpa espaços */
    const texto = taskInput.value.trim();
    
    /* 2. Validação: se vazio, para tudo */
    if (!texto) return; 
    
    /* 3. Limpa o input */
    taskInput.value = "";
    
    /* 4. Cria o item da lista */
    const newItem = criarItemTarefa(texto);
    
    /* 5. Adiciona na tela e salva */
    taskList.appendChild(newItem);
    salvarTasks();
}

// ========================================
// 5. FUNÇÃO AUXILIAR: CRIA ITEM COMPLETO
// ========================================
/* Reutiliza código entre addTask() e carregarTasks() */
function criarItemTarefa(texto, isConcluida = false) {
    const newItem = document.createElement('li');  // <li>
    
    /* 1. Texto da tarefa (span com classe CSS) */
    const textoSpan = document.createElement('span');
    textoSpan.classList.add('texto-tarefa');
    textoSpan.textContent = texto;
    newItem.appendChild(textoSpan);
    
    /* 2. Botão delete */
    newItem.appendChild(criarBtnDelete(newItem));
    
    /* 3. Se concluída, adiciona classe CSS */
    if (isConcluida) newItem.classList.add('concluida');
    
    /* 4. Clique no LI = RISCA (toggle concluída) */
    newItem.addEventListener('click', function(e) {
        /* Ignora se clicou no botão delete */
        if (e.target.closest('.delete-btn')) return;
        
        /* Alterna classe 'concluida' e salva */
        newItem.classList.toggle('concluida');
        salvarTasks();
    });
    
    return newItem;
}

// ========================================
// 6. SALVAR NO LOCALSTORAGE (ARMAZENAMENTO)
// ========================================
function salvarTasks() {
    const tasks = [];  // Array vazio para guardar tarefas
    
    /* Para cada <li> na lista... */
    taskList.querySelectorAll('li').forEach(li => {
        /* Pega texto do span e status concluída */
        const texto = li.querySelector('.texto-tarefa').textContent.trim();
        const concluida = li.classList.contains('concluida');
        
        /* Adiciona objeto no array */
        tasks.push({ texto, concluida });
    });
    
    /* Salva no navegador (não perde ao fechar aba) */
    localStorage.setItem('minhasTarefas', JSON.stringify(tasks));
}

// ========================================
// 7. CARREGAR DO LOCALSTORAGE (AO ABRIR)
// ========================================
function carregarTasks() {
    /* Pega dados salvos OU array vazio */
    const tasks = JSON.parse(localStorage.getItem('minhasTarefas')) || [];
    
    /* Para cada tarefa salva, cria item */
    tasks.forEach(task => {
        const newItem = criarItemTarefa(task.texto, task.concluida);
        taskList.appendChild(newItem);
    });
}

// ========================================
// 8. INICIALIZAÇÃO - RODA QUANDO CARREGA
// ========================================
/* Carrega tarefas salvas ao abrir página */
carregarTasks();
