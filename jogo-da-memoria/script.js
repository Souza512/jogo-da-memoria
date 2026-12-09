
// Imagens do jogo
const symbols = [
    {
        name: "Coração",
        image: "coracao.png"
    },
    {
        name: "Moeda",
        image: "moeda.png"
    },
    {
        name: "Estrela",
        image: "estrela.png"
    },
    {
        name: "Cogumelo",
        image: "cogumelo.png"
    },
    {
        name: "Poção",
        image: "pocao.png"
    },
    {
        name: "Joystick",
        image: "joystick.png"
    }
];

// Elementos da página
const gameBoard = document.getElementById("game-board");
const attemptsDisplay = document.getElementById("attempts");
const restartButton = document.getElementById("restart");
const message = document.getElementById("message");

// Variáveis do jogo
let firstCard = null;
let secondCard = null;
let attempts = 0;
let locked = false;
let matchedPairs = 0;

// Embaralhar as cartas
function shuffleCards(cards) {

    for (let i = cards.length - 1; i > 0; i--) {

        const randomIndex =
            Math.floor(Math.random() * (i + 1));

        [cards[i], cards[randomIndex]] =
            [cards[randomIndex], cards[i]];
    }

    return cards;
}

// Criar o tabuleiro
function createBoard() {

    gameBoard.innerHTML = "";

    // Cada imagem aparece duas vezes
    const cards = shuffleCards([
        ...symbols,
        ...symbols
    ]);

    cards.forEach((symbol) => {

        const card = document.createElement("button");

        card.classList.add("card");
        card.type = "button";

        card.setAttribute(
            "aria-label",
            "Carta fechada"
        );

        card.innerHTML = `
            <span class="card-inner">

                <span class="card-front">
                    ?
                </span>

                <span class="card-back">
                    <img
                        src="imagens/${symbol.image}"
                        alt="${symbol.name}"
                    >
                </span>

            </span>
        `;

        card.dataset.symbol = symbol.name;

        card.addEventListener("click", () => {
            flipCard(card);
        });

        gameBoard.appendChild(card);
    });
}

// Virar uma carta
function flipCard(card) {

    if (
        locked ||
        card === firstCard ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    card.classList.add("flipped");

    card.setAttribute(
        "aria-label",
        "Carta revelada"
    );

    // Primeira carta escolhida
    if (firstCard === null) {

        firstCard = card;
        return;
    }

    // Segunda carta escolhida
    secondCard = card;

    attempts++;

    attemptsDisplay.textContent = attempts;

    checkMatch();
}

// Verificar se encontrou um par
function checkMatch() {

    const firstSymbol = firstCard.dataset.symbol;
    const secondSymbol = secondCard.dataset.symbol;

    // Se as cartas forem iguais
    if (firstSymbol === secondSymbol) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        firstCard.disabled = true;
        secondCard.disabled = true;

        matchedPairs++;

        resetTurn();

        // Verificar vitória
        if (matchedPairs === symbols.length) {

            message.textContent =
                `Parabéns! Você venceu em ${attempts} tentativas!`;
        }

    } else {

        // Bloquear novas jogadas temporariamente
        locked = true;

        setTimeout(() => {

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.setAttribute(
                "aria-label",
                "Carta fechada"
            );

            secondCard.setAttribute(
                "aria-label",
                "Carta fechada"
            );

            resetTurn();

        }, 1000);
    }
}

// Preparar próxima jogada
function resetTurn() {

    firstCard = null;
    secondCard = null;
    locked = false;
}

// Reiniciar o jogo
function restartGame() {

    firstCard = null;
    secondCard = null;

    attempts = 0;
    matchedPairs = 0;
    locked = false;

    attemptsDisplay.textContent = "0";
    message.textContent = "";

    createBoard();
}

// Evento do botão reiniciar
restartButton.addEventListener(
    "click",
    restartGame
);

// Iniciar o jogo
createBoard();
