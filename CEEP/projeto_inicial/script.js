
(() => {
    const criarTarefa = (evento) => {
        evento.preventDefault();
        const lista = document.querySelector('[data-list]')
        const entrada = document.querySelector('[data-form-input]');
        
        
        const valor = entrada.value;
        const conteudo = `<p class="content">${valor}</p>`;
        
        const tarefa = document.createElement('li')
        
        lista.appendChild(tarefa)
        tarefa.innerHTML = conteudo
        tarefa.classList.add('task')
        tarefa.appendChild(botaoCheck())
        tarefa.appendChild(botaoDelete())
        entrada.value = "";
    }
    
    const botaoCheck = () => { 
        const botaoCheck = document.createElement('button')
        botaoCheck.classList.add('check-button')
        botaoCheck.innerText = 'Concluir'
        botaoCheck.addEventListener('click', concluirTarefa)
        return botaoCheck
    }
    
    const concluirTarefa = (evento) => {
        const botaoConclui = evento.target
        const tarefaCompleta = botaoConclui.parentElement
        tarefaCompleta.classList.toggle('done')
    }
    
    const botaoDelete = () => {
        const botaoDelete = document.createElement('button')
        botaoDelete.classList.add('delete-button')
        botaoDelete.innerText = 'Deletar'
        botaoDelete.addEventListener('click', deletarTarefa)
        return botaoDelete
    }
    
    const deletarTarefa = (evento) => {
        const botaoDelete = evento.target
        const tarefaDeletada = botaoDelete.parentElement
        tarefaDeletada.remove()
    }
    
    const novaTarefa = document.querySelector('[data-form-button]');
    
    novaTarefa.addEventListener('click', criarTarefa);
})()

