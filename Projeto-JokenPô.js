// Mapeamento das opções do JokenPô: 0=Pedra, 1=Papel, 2=Tesoura
const opcoes = {
    pedra: 0,
    papel: 1,
    tesoura: 2
};

// Referências aos elementos HTML
const botoes = document.querySelectorAll('.botoes button');
const resultadoParagrafo = document.querySelector('.resultado');
const suaPontuacaoSpan = document.querySelector('#sua-pontuação span');
const pontuacaoMaquinaSpan = document.querySelector('#pontuação-maquina span');

// Variáveis para armazenar as pontuações
let suaPontuacao = 0;
let pontuacaoMaquina = 0;

/**
 * Função principal que é executada quando o jogador faz uma jogada.
 * @param {number} jogadaJogador - A jogada do jogador (0, 1 ou 2).
 */
function jogar(jogadaJogador) {
    // 1. Geração da jogada da máquina (número aleatório entre 0 e 2)
    const jogadaMaquina = Math.floor(Math.random() * 3);

    let resultadoTexto = "";
    let classeResultado = "";

    // 2. Lógica para determinar o vencedor
    // Se forem iguais, é empate
    if (jogadaJogador === jogadaMaquina) {
        resultadoTexto = "🤝 Empate!";
        classeResultado = "empate";
    }
    // Lógica das vitórias (Pedra(0) > Tesoura(2), Papel(1) > Pedra(0), Tesoura(2) > Papel(1))
    else if (
        (jogadaJogador === opcoes.pedra && jogadaMaquina === opcoes.tesoura) ||
        (jogadaJogador === opcoes.papel && jogadaMaquina === opcoes.pedra) ||
        (jogadaJogador === opcoes.tesoura && jogadaMaquina === opcoes.papel)
    ) {
        // Jogador venceu
        resultadoTexto = "🎉 Você Ganhou!";
        classeResultado = "vitoria";
        suaPontuacao++;
    } else {
        // Máquina venceu
        resultadoTexto = "😭 A Máquina Ganhou!";
        classeResultado = "derrota";
        pontuacaoMaquina++;
    }

    // 3. Atualiza o texto de resultado e o placar
    resultadoParagrafo.textContent = resultadoTexto;
    suaPontuacaoSpan.textContent = suaPontuacao;
    pontuacaoMaquinaSpan.textContent = pontuacaoMaquina;

    // Opcional: Adicionar uma classe para estilizar o resultado (vitória, derrota, empate)
    resultadoParagrafo.className = `resultado ${classeResultado}`;
}

// 4. Adiciona um "ouvinte de evento" (event listener) para cada botão
botoes.forEach(button => {
    button.addEventListener('click', () => {
        // Obtém o 'id' do botão clicado (pedra, papel ou tesoura)
        const idBotao = button.id;
        
        // Chama a função jogar passando o valor numérico da jogada (0, 1 ou 2)
        jogar(opcoes[idBotao]);
    });
});