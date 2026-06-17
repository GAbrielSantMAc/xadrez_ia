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
        for (let coluna = 0; coluna < 8; coluna++) {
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

            // Salva as coordenadas direto no HTML
            casa.dataset.linha = linha;
            casa.dataset.coluna = coluna;

            // Escuta o clique do usuário
            casa.addEventListener('click', gerenciarClique);

            elementoTabuleiro.appendChild(casa);
        }
    }
}

// Controla as seleções e movimentos básicos no clique
function gerenciarClique(evento) {
    const casaElemento = evento.currentTarget;
    const l = parseInt(casaElemento.dataset.linha);
    const c = parseInt(casaElemento.dataset.coluna);
    const pecaClicada = tabuleiro[l][c];

    // Se nenhuma peça estava selecionada antes
    if (casaSelecionada === null) {
        // Verifica se clicou em uma peça sua (Brancas são Maiúsculas)
        if (pecaClicada && pecaClicada === pecaClicada.toUpperCase() && turno === 'BRANCAS') {
            casaSelecionada = { linha: l, coluna: c };
            renderizarTabuleiro(); // Limpa seleções anteriores
            document.querySelector(`[data-linha='${l}'][data-coluna='${c}']`).classList.add('selecionada');
        }
    } else {
        // Se já tinha uma peça selecionada, realiza o movimento livre por enquanto
        const lAntiga = casaSelecionada.linha;
        const cAntiga = casaSelecionada.coluna;

        // Executa o movimento na memória
        tabuleiro[l][c] = tabuleiro[lAntiga][cAntiga];
        tabuleiro[lAntiga][cAntiga] = null;

        // Reseta a seleção e redesenha a tela
        casaSelecionada = null;
        renderizarTabuleiro();

        // Passa o turno e simula a IA respondendo
        turno = 'PRETAS';
        document.getElementById('status').innerText = "IA pensando...";
        setTimeout(jogadaDaIA, 600);
    }
}

// Inteligência Artificial Simples (Movimenta blocos pretos à frente)
function jogadaDaIA() {
    let jogadaFeita = false;

    for (let l = 0; l < 8; l++) {
        for (let c = 0; c < 8; c++) {
            const peca = tabuleiro[l][c];
            // Se for uma peça preta (minúscula)
            if (peca && peca === peca.toLowerCase()) {
                // Tenta avançar uma linha para baixo se estiver limpo
                if (l + 1 < 8 && tabuleiro[l + 1][c] === null) {
                    tabuleiro[l + 1][c] = peca;
                    tabuleiro[l][c] = null;
                    jogadaFeita = true;
                    break;
                }
            }
        }
        if (jogadaFeita) break;
    }

    turno = 'BRANCAS';
    document.getElementById('status').innerText = "Turno: Brancas (Você)";
    renderizarTabuleiro();
}

// Inicializa o jogo pela primeira vez
renderizarTabuleiro();
