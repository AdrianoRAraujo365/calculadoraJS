const display = document.getElementById("result");

const numeros = document.querySelectorAll(".numero");
const operadores = document.querySelectorAll(".operador");

const igual = document.getElementById("igual");
const limpar = document.getElementById("limpar");

let operacao = "";

// adicionar números
numeros.forEach(botao => {
    botao.addEventListener("click", function() {
        operacao += this.innerText;
        display.value = operacao;
    });
});

// adicionar operadores
operadores.forEach(botao => {
    botao.addEventListener("click", function() {
        operacao += this.innerText;
        display.value = operacao;
    });
});

// calcular resultado
igual.addEventListener("click", function() {

    try {
        operacao = eval(operacao);
        display.value = operacao;
    }
    catch {
        display.value = "Erro";
    }

});

// limpar tela
limpar.addEventListener("click", function() {

    operacao = "";
    display.value = "";

});