/**
 * Algoritmos Genéticos - Guia de Estudos
 * Lógica do Simulador e Interatividade Mobile
 */

/**
 * Altera a etapa ativa da simulação
 * @param {number} stepNumber - Número do passo selecionado (1 a 4)
 */
function goToStep(stepNumber) {
    if (stepNumber < 1 || stepNumber > 4) return;

    // 1. Alternar classe ativa nos botões
    const buttons = document.querySelectorAll('.sim-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.getElementById(`btn-step-${stepNumber}`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        
        // Mobile UX: Centralizar o botão horizontalmente no container caso role para fora
        const parent = activeBtn.parentElement;
        if (parent && parent.scrollWidth > parent.clientWidth) {
            const offsetLeft = activeBtn.offsetLeft;
            const parentWidth = parent.clientWidth;
            const btnWidth = activeBtn.clientWidth;
            parent.scrollTo({
                left: offsetLeft - (parentWidth / 2) + (btnWidth / 2),
                behavior: 'smooth'
            });
        }
    }

    // 2. Alternar classe ativa nos painéis de exibição
    const contents = document.querySelectorAll('.step-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });

    const activeContent = document.getElementById(`step-content-${stepNumber}`);
    if (activeContent) {
        activeContent.classList.add('active');
    }
}

// Configurações executadas ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    
    /* -------------------------------------------------------------
       UX MOBILE: Comportamento Auto-Sanfona (Accordion)
       Fecha os outros detalhes quando um novo for aberto
       ------------------------------------------------------------- */
    const detailsElements = document.querySelectorAll('.accordion-container details');
    
    detailsElements.forEach((targetDetail) => {
        targetDetail.addEventListener('toggle', () => {
            // Se o elemento acabou de ser aberto, fechar os outros
            if (targetDetail.open) {
                detailsElements.forEach((detail) => {
                    if (detail !== targetDetail && detail.open) {
                        detail.open = false;
                    }
                });
            }
        });
    });

    console.log("Guia de Estudos de Algoritmos Genéticos iniciado.");
});
