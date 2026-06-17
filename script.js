// Matriz global 8x8. Letras MAIÚSCULAS = Brancas | minúsculas = Pretas
const tabuleiro = [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];

// Mapeamento de texto para o símbolo visual da peça
const unicodePecas = {
    'r': '♜', 'n': '♞', 'b': '♝', 'q': '♛', 'k': '♚', 'p': '♟',
    'R': '♖', 'N': '♘', 'B': '♗', 'Q': '♕', 'K': '♔', 'P': '♙'
};

let casaSelecionada = null;
let turno = 'BRANCAS';

// Função principal que desenha a matriz na tela do navegador
function renderizarTabuleiro() {
    const elementoTabuleiro = document.getElementById('tabuleiro');
    elementoTabuleiro.innerHTML = ''; // Limpa o HTML antigo antes de redesenhar

    for (let linha = 0; linha < 8; linha++) {
        for (let coluna = 0; column < 8; coluna++) {
            const casa = document.createElement('div');
            casa.classList.add('casa');

            // Define se a casa é clara ou escura com base na posição
            if ((linha + coluna) % 2 === 0) {
                casa.classList.add('clara');
            } else {
                casa.classList.add('escura');
            }

            // Se houver uma peça nessa posição da matriz, adiciona o símbolo
            const peca = tabuleiro[linha][coluna];
            if (peca) {
                casa.innerText = unicodePecas[peca];
            }

            // Salva as coordenadas direto no HTML (fundamental para os cliques)
            casa.dataset.linha = linha;
            casa.dataset.coluna = coluna;

            // Escuta o clique do usuário
            casa.addEventListener('click', gerenciarClique);

            elementoTabuleiro.appendChild(casa);
        }
    }
}

// Função temporária de clique (apenas para ver se o código está respondendo)
function gerenciarClique(evento) {
    const l = evento.currentTarget.dataset.linha;
    const c = evento.currentTarget.dataset.coluna;
    console.log(`Você clicou na linha ${l}, coluna ${c}`);
}

// Executa a função assim que a página carrega
renderizarTabuleiro();