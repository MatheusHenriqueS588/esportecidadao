// script.js
// JavaScript Global Consolidado para o Projeto Esporte Cidadão.

document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidade Global: Menu Hamburguer (para todas as páginas)
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('hidden');
        });
    }

    // 2. Funcionalidade: Navegação entre Abas (Usado em login.html e professor-dashboard.html)
    // Inicializa a primeira aba ativa
    if (document.getElementById('content-login') || document.getElementById('content-chamada')) {
        const defaultTab = document.getElementById('content-login') ? 'login' : 'chamada';
        openTab(defaultTab);
    }
    
    // 3. Funcionalidade: Máscaras de Input (Usado em inscricao.html e login.html)
    setupInputMasks();

    // 4. Funcionalidade Específica: Dashboard do Professor (professor-dashboard.html)
    if (document.getElementById('lista-chamada')) {
        renderizarChamada();
        
        // Simulação de clique no botão Iniciar/Recarregar
        document.getElementById('iniciar-chamada-btn')?.addEventListener('click', renderizarChamada);
    }

    console.log("Scripts globais do Esporte Cidadão carregados.");
});


// -----------------------------------------------------------
// FUNÇÕES GLOBAIS DE INTERAÇÃO
// -----------------------------------------------------------

/**
 * Controla a navegação entre as abas (tabs) em páginas como Login e Dashboard.
 * @param {string} tabName - O nome da aba a ser ativada ('login', 'cadastro', 'chamada', etc.)
 */
window.openTab = function(tabName) {
    // Esconde todo o conteúdo
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none';
    });
    // Desativa todos os botões
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active');
    });

    // Mostra o conteúdo e ativa o botão da aba selecionada
    const content = document.getElementById('content-' + tabName);
    const button = document.getElementById('tab-' + tabName);
    
    if (content && button) {
        content.classList.add('active');
        content.style.display = 'block';
        button.classList.add('active');
    }
};

/**
 * Configura máscaras de input simples para CPF e Telefone.
 */
function setupInputMasks() {
    const telefoneInputs = document.querySelectorAll('input[type="tel"]');
    telefoneInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
        });
    });

    const cpfInputs = document.querySelectorAll('input[name*="cpf"]'); // Seleciona campos com 'cpf' no nome
    cpfInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').replace(/^(\d{3})(\d{3})(\d{3})(\d{2}).*/, '$1.$2.$3-$4');
        });
    });
}


// -----------------------------------------------------------
// FUNÇÕES ESPECÍFICAS DO DASHBOARD DO PROFESSOR
// -----------------------------------------------------------

// Simulação de dados de alunos para a chamada
const ALUNOS_SIMULADOS = [
    { id: 1, nome: "João Silva", status: "PRESENTE", obs: "" },
    { id: 2, nome: "Maria Oliveira", status: "FALTA", obs: "" },
    { id: 3, nome: "Pedro Souza", status: "PRESENTE", obs: "" },
    { id: 4, nome: "Ana Santos", status: "FALTA", obs: "Aviso de viagem" },
    { id: 5, nome: "Lucas Lima", status: "PRESENTE", obs: "" },
];

/**
 * Renderiza a tabela de chamada com os dados simulados.
 */
function renderizarChamada() {
    const listaChamada = document.getElementById('lista-chamada');
    if (!listaChamada) return;
    
    let htmlContent = '';

    ALUNOS_SIMULADOS.forEach(aluno => {
        const isPresente = aluno.status === 'PRESENTE';
        const statusColor = isPresente ? 'bg-primary-green/80' : 'bg-primary-red/80';
        const statusText = isPresente ? 'PRESENTE' : 'FALTA';
        const icon = isPresente ? '✔️' : '❌';

        htmlContent += `
            <tr id="aluno-${aluno.id}">
                <td class="px-6 py-4 font-medium text-dark-blue">${aluno.nome}</td>
                <td class="px-6 py-4 text-center whitespace-nowrap">
                    <button onclick="togglePresenca(${aluno.id})" class="text-white py-1 px-3 rounded-full text-xs font-bold ${isPresente ? 'bg-primary-red hover:bg-red-700' : 'bg-primary-green hover:bg-green-700'}">
                        ${isPresente ? 'Marcar Falta' : 'Marcar Presença'}
                    </button>
                </td>
                <td class="px-6 py-4 text-center whitespace-nowrap">
                    <span id="status-${aluno.id}" class="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium ${statusColor} text-white">
                        ${icon} ${statusText}
                    </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                     <input type="text" value="${aluno.obs}" placeholder="Observação rápida" class="border-b border-gray-300 focus:border-dark-blue p-1 w-full" />
                </td>
            </tr>
        `;
    });

    listaChamada.innerHTML = htmlContent;
}

/**
 * Alterna o status de presença/falta de um aluno na simulação.
 * @param {number} alunoId - O ID do aluno.
 */
window.togglePresenca = function(alunoId) {
    const aluno = ALUNOS_SIMULADOS.find(a => a.id === alunoId);
    if (!aluno) return;

    aluno.status = aluno.status === 'PRESENTE' ? 'FALTA' : 'PRESENTE';

    // Recarrega a visualização para atualizar o status e o botão
    renderizarChamada();
};