
// VARIÁVEIS

let tempo = 0;
let tempoInicial = 0;
let intervalo = null;
let pausado = false;

// SELETORES HTML

const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const campoTempo = document.querySelector("#tempoInicial");

const botaoIniciar = document.querySelector("#iniciar");
const botaoPausar = document.querySelector("#pausar");
const botaoReiniciar = document.querySelector("#reiniciar");

const progresso = document.querySelector("#progresso");

// FUNÇÃO PARA INICIAR

botaoIniciar.addEventListener("click", function() {

    // DESAFIO 1:
    // Verificar se o tempo informado é válido.
  if (
        campoTempo.value.trim() === "" ||
        !Number.isInteger(Number(campoTempo.value)) ||
        Number(campoTempo.value) <= 0)
   {
        alert("Digite um tempo inteiro maior que zero!");
        return;
    }
    // DESAFIO 2:
    // Impedir que existam vários intervalos.
   if (intervalo !== null) {
        alert("A contagem já está em andamento!");
        return;
    }

    tempo = Number(campoTempo.value);

    mensagem.textContent = "Contagem em andamento!";
    contador.textContent = tempo;
    // DESAFIO 3:
    // Criar a contagem utilizando setInterval().

});

// FUNÇÃO PARA PAUSAR

botaoPausar.addEventListener("click", function() {

    // DESAFIO 4:
    // Interromper temporariamente a contagem.
clearInterval(intervalo);
intervalo = null;
});

// FUNÇÃO PARA REINICIAR

botaoReiniciar.addEventListener("click", function() {
clearInterval(intervalo);

    intervalo = null;

    contador.classList.remove("pulsar");

    if (tempoInicial > 0) {

        tempo = tempoInicial;

        contador.className = "";

        document.body.style.background =
            "linear-gradient(135deg, #101827, #243b55)";

        mensagem.textContent = "Contagem reiniciada!";

        atualizarContador();

    } else {
// DESAFIO 5:
    // Parar a contagem e recuperar o tempo inicial.
        tempo = 0;

        contador.textContent = "00:00";

        progresso.style.width = "0%";

        mensagem.textContent =
            "Informe um tempo para começar!";

    }

});
    



// FUNÇÃO DE ATUALIZAÇÃO

function atualizarContador() {

    // DESAFIO 6:
    // Atualizar o número apresentado na página.
    document.getElementById("contador").innerText = tempo;
    // DESAFIO 7:
    // Atualizar a barra de progresso.
    let progresso = (tempo / tempoInicial) * 100;
    document.getElementById("barra").style.width = progresso + "%";

    // DESAFIO 8:
    // Verificar se o tempo chegou a zero.
   if (tempo <= 0) {
        clearInterval(intervalo);
        intervalo = null;
    // DESAFIO 9:
    // Apresentar a mensagem final.
       document.getElementById("mensagem").innerText = "Tempo esgotado!";
    }
}

