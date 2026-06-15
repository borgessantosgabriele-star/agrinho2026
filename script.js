// Função principal responsável por alternar as telas do sistema
function mudarTela(idProximaTela) {
    const backgroundTela1 = document.getElementById('tela1-bg');
    
    // Gerencia a exibição da imagem de fundo da Tela 1
    if (idProximaTela === 'tela1') {
        backgroundTela1.style.display = 'flex';
    } else {
        backgroundTela1.style.display = 'none';
    }
    
    // Oculta todas as telas removendo a classe 'active'
    const telas = document.querySelectorAll('.screen');
    telas.forEach(function(tela) {
        tela.classList.remove('active');
    });

    // Torna visível apenas a tela chamada no botão
    const proxima = document.getElementById(idProximaTela);
    if (proxima) {
        proxima.classList.add('active');
    }
}

// Controla o envio do formulário de relatório (Tela 5)
function salvarRelatorio(event) {
    event.preventDefault(); // Impede o recarregamento da página
    alert('Relatório salvo com sucesso!');
    mudarTela('tela6'); // Avança para a tela de fluência
}

// Reinicia o percurso voltando para a tela de boas-vindas
function reiniciarPainel() {
    alert('Parabéns! Você concluiu todo o percurso informativo.');
    mudarTela('tela2');
}

// Configura a tela inicial assim que o arquivo carrega
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('tela1').classList.add('active');
});