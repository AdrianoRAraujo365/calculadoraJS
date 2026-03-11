##PRofessor: Adriano R Araujo
##atividade: calculadora javascript
##HTML5
<!DOCTYPE html>
<html lang="pt-br">

<head>
<meta charset="UTF-8">
<title>Calculadora JavaScript</title>
<link rel="stylesheet" href="estilos.css">
</head>

<body>

<div class="calculadora-grilla">

    <div class="output">
        <input type="text" id="result" class="display" placeholder="0" readonly>
    </div>

    <button class="numero">7</button>
    <button class="numero">8</button>
    <button class="numero">9</button>
    <button class="operador">/</button>

    <button class="numero">4</button>
    <button class="numero">5</button>
    <button class="numero">6</button>
    <button class="operador">*</button>

    <button class="numero">1</button>
    <button class="numero">2</button>
    <button class="numero">3</button>
    <button class="operador">-</button>

    <button id="limpar">C</button>
    <button class="numero">0</button>
    <button id="igual">=</button>
    <button class="operador">+</button>

</div>

<script src="calc.js"></script>

</body>
</html>

##CSS estilos.css
body {
    padding: 0;
    margin: 0;
    background: linear-gradient(to right, #00AAFF, #00FF6C);
}

.calculadora-grilla {
    display: grid;
    justify-content: center;
    align-content: center;
    min-height: 100vh;
    grid-template-columns: repeat(4, 100px);
    grid-template-rows: minmax(120px, auto) repeat(5, 100px);
}

.calculadora-grilla > button {
    cursor: pointer;
    font-size: 2rem;
    border: 1px solid white;
    outline: none;
    background-color: rgba(255, 255, 255, .75);
}

.output {
    grid-column: 1 / -1;
    background-color: rgba(0, 0, 0, .75);
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    flex-direction: column;
    padding: 10px;
    word-wrap: break-word;
    word-break: break-all;
}

.output .display {
    color: black;
    font-size: 1.85rem;
    text-align: right;
}

.calculadora-grilla > button:hover {
    background-color: rgba(255, 255, 255, .9);
}

##javascript calc.js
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
