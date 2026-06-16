function converterTempo() {
    const minutosInput = document.getElementById('minutos').value;
    const divResultado = document.getElementById('resultado');

    // Validação básica caso o usuário clique com o campo vazio
    if (minutosInput === '') {
        divResultado.innerHTML = '<span class="erro">Por favor, insira um valor!</span>';
        return;
    }

    const minutos = parseFloat(minutosInput);
    
    // Regra de conversão (1 minuto = 60 segundos)
    const segundos = minutos * 60;

    // Exibe o resultado de forma elegante na tela
    divResultado.innerHTML = `<strong>${minutos} min</strong> equivalem a <br><span class="destaque">${segundos} segundos</span>`;
}