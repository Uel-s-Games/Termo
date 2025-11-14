const palavras = ["CASAS", "TERMO", "MOUSE", "MACACO", "LIMAO", "VERDE", "FOCOS", "LIVRO"];
const palavra = palavras[Math.floor(Math.random() * palavras.length)];
console.log("Palavra Secreta:", palavra);

const tabuleiro = document.getElementById("tabuleiro");
const teclado = document.getElementById("teclado");
const modal = document.getElementById("modal");
const mensagem = document.getElementById("mensagem");
const btnRestart = document.getElementById("btn-restart");

let tentativa = 0;
let posicaoLetra = 0;
const maxTentativas = 6;
const palavraSize = 5;
for (let i = 0; i < maxTentativas * palavraSize; i++) {
    let cel = document.createElement("div");
    cel.classList.add("celula");
    tabuleiro.appendChild(cel);
}


const teclas = [
    ..."QWERTYUIOP".split(""),
    ..."ASDFGHJKL".split(""),
    ..."ZXCVBNM".split(""),
    "⌫", "ENTER"
];

teclas.forEach(k => {
    let key = document.createElement("div");
    key.classList.add("key");
    key.innerText = k;
    key.onclick = () => pressionarTecla(k);
    teclado.appendChild(key);
});

function pressionarTecla(tecla) {
    if (modal.style.display === "flex") return;

    if (/^[A-Z]$/.test(tecla)) {
        inserirLetra(tecla);
    } else if (tecla === "⌫") {
        apagarLetra();
    } else if (tecla === "ENTER") {
        enviarTentativa();
    }
}

function inserirLetra(letra) {
    if (posicaoLetra < palavraSize) {
        const cel = tabuleiro.children[tentativa * palavraSize + posicaoLetra];
        cel.textContent = letra;
        posicaoLetra++;
    }
}

function apagarLetra() {
    if (posicaoLetra > 0) {
        posicaoLetra--;
        const cel = tabuleiro.children[tentativa * palavraSize + posicaoLetra];
        cel.textContent = "";
    }
}

function enviarTentativa() {
    if (posicaoLetra < palavraSize) {
        linhaAtual().classList.add("shake");
        setTimeout(() => linhaAtual().classList.remove("shake"), 300);
        return;
    }

    const tentativaStr = getPalavra();

    for (let i = 0; i < palavraSize; i++) {
        const cel = linhaAtual().children[i];
        const letra = tentativaStr[i];

        if (letra === palavra[i]) {
            cel.classList.add("correct");
        } else if (palavra.includes(letra)) {
            cel.classList.add("semi");
        } else {
            cel.classList.add("wrong");
        }
    }

    if (tentativaStr === palavra) {
        fimDeJogo(true);
        return;
    }

    tentativa++;
    posicaoLetra = 0;

    if (tentativa >= maxTentativas) {
        fimDeJogo(false);
    }
}

function linhaAtual() {
    const inicio = tentativa * palavraSize;
    const fim = inicio + palavraSize;
    return {
        children: [...tabuleiro.children].slice(inicio, fim)
    };
}

function getPalavra() {
    return linhaAtual().children.map(c => c.textContent).join("");
}

function fimDeJogo(win) {
    modal.style.display = "flex";
    mensagem.innerText = win ?
        "🎉 Você acertou!" :
        `❌ Você perdeu! Palavra: ${palavra}`;
}

btnRestart.onclick = () => {
    location.reload();
};

document.addEventListener("keydown", e => {
    let key = e.key.toUpperCase();
    if (/^[A-Z]$/.test(key)) pressionarTecla(key);
    if (e.key === "Backspace") pressionarTecla("⌫");
    if (e.key === "Enter") pressionarTecla("ENTER");
});
