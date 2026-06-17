# ♟️ Xadrez Avançado com IA Nativa em JavaScript

Um jogo de xadrez totalmente funcional desenvolvido do zero no navegador, utilizando **JavaScript Puro (Vanilla JS)**. Este projeto foi construído para demonstrar conceitos avançados de lógica de programação, estruturas de dados complexas e manipulação direta do DOM sem a dependência de frameworks.

🚀 **[Clique aqui para jogar o jogo ao vivo no seu navegador](https://GAbrielSantMAc.github.io/xadrez_ia/)**

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica da aplicação.
* **CSS3 (com Grid Layout):** Renderização responsiva do tabuleiro de xadrez $8 \times 8$ e efeitos visuais.
* **JavaScript (ES6+):** Lógica de negócios pura, validação de matrizes e engine de inteligência artificial.

---

## 🧠 Desafios Técnicos Superados (O que este projeto prova?)

Construir um jogo de xadrez do zero exige muito mais do que empilhar blocos de código. Durante o desenvolvimento, resolvi os seguintes desafios de engenharia de software:

### 1. Modelagem do Estado Global através de Matrizes
O tabuleiro é gerenciado na memória do computador através de uma **matriz bidimensional $8 \times 8$**. Cada movimento do jogador exige uma atualização síncrona entre o estado na memória e a árvore de elementos (DOM) renderizada na tela para o usuário.

### 2. Algoritmo de Varredura e Caminho Livre
Para peças de longo alcance (como a Torre, o Bispo e a Rainha), implementei um algoritmo de varredura que calcula vetores de direção (`passoLinha` e `passoColuna`). Ele verifica recursivamente se existem peças aliadas ou inimigas bloqueando o caminho antes de autorizar a jogada.

### 3. UX Baseada em Eventos de Clique
Em vez de utilizar bibliotecas pesadas de terceiros para *Drag and Drop*, a interface gerencia estados de clique encadeados. O sistema sabe diferenciar se o usuário está selecionando uma peça própria, trocando a seleção ou executando uma captura.

---

## 🚀 Como Rodar o Projeto Localmente

Se quiser clonar este projeto e rodar na sua máquina, você não precisa instalar nenhuma dependência:

1. Clone o repositório:
   ```bash
   git clone [https://github.com/GAbrielSantMAc/xadrez_ia.git](https://github.com/GAbrielSantMAc/xadrez_ia.git)
