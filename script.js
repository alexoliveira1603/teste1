let jogadorAtual = "X";
let tabuleiro = Array(9).fill("");
let jogoAtivo = true;

let placarX = 0;
let placarO = 0;

const mensagem = document.getElementById("mensagem");
const xScore = document.getElementById("xScore");
const oScore = document.getElementById("oScore");

// Sons (seguros, não quebram o jogo)
function tocarSom(caminho) {
    const audio = new Audio(caminho);
    audio.play().catch(() => {});
}

const combinacoesVitoria = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function jogar(celula, index) {
    if (tabuleiro[index] !== "" || !jogoAtivo) return;

    tocarSom("sounds/click.mp3");

    tabuleiro[index] = jogadorAtual;
    celula.textContent = jogadorAtual;

    if (verificarVitoria()) {
        tocarSom("sounds/win.mp3");
        mensagem.textContent = `🎉 ${jogadorAtual} venceu!`;
        jogoAtivo = false;

        if (jogadorAtual === "X") {
            placarX++;
            xScore.textContent = placarX;
        } else {
            placarO++;
            oScore.textContent = placarO;
        }
        return;
    }

    if (!tabuleiro.includes("")) {
        tocarSom("sounds/draw.mp3");
        mensagem.textContent = "😐 Empate!";
        jogoAtivo = false;
        return;
    }

    jogadorAtual = jogadorAtual === "X" ? "O" : "X";
    mensagem.textContent = `Vez do jogador ${jogadorAtual}`;
}

function verificarVitoria() {
    return combinacoesVitoria.some(combinacao =>
        combinacao.every(i => tabuleiro[i] === jogadorAtual)
    );
}

function reiniciar() {
    tabuleiro.fill("");
    jogoAtivo = true;
    jogadorAtual = "X";
    mensagem.textContent = "Vez do jogador X";
    document.querySelectorAll(".celula").forEach(c => c.textContent = "");
}

function trocarTema() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}

mensagem.textContent = "Vez do jogador X";