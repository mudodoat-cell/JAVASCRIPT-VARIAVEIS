// ===============================
// DEFINIÇÃO DOS VALORES DAS MESAS
// ===============================

let valorPadrao = 50;
let valorVIP = 80;
let valorVaranda = 100;


// ===============================
// CLIENTE 1
// ===============================

let nome1 = prompt("Cliente 1 - Digite seu nome:");
let pessoas1 = parseInt(prompt("Quantas pessoas?"));
let tipoMesa1 = prompt("Escolha a mesa: Padrao / VIP / Varanda");

let consumo1;

if (tipoMesa1 == "Padrao") {
    consumo1 = valorPadrao;
} else if (tipoMesa1 == "VIP") {
    consumo1 = valorVIP;
} else {
    consumo1 = valorVaranda;
}

let total1 = consumo1 * pessoas1;


// ===============================
// CLIENTE 2
// ===============================

let nome2 = prompt("Cliente 2 - Digite seu nome:");
let pessoas2 = parseInt(prompt("Quantas pessoas?"));
let tipoMesa2 = prompt("Escolha a mesa: Padrao / VIP / Varanda");

let consumo2;

if (tipoMesa2 == "Padrao") {
    consumo2 = valorPadrao;
} else if (tipoMesa2 == "VIP") {
    consumo2 = valorVIP;
} else {
    consumo2 = valorVaranda;
}

let total2 = consumo2 * pessoas2;


// ===============================
// CLIENTE 3
// ===============================

let nome3 = prompt("Cliente 3 - Digite seu nome:");
let pessoas3 = parseInt(prompt("Quantas pessoas?"));
let tipoMesa3 = prompt("Escolha a mesa: Padrao / VIP / Varanda");

let consumo3;

if (tipoMesa3 == "Padrao") {
    consumo3 = valorPadrao;
} else if (tipoMesa3 == "VIP") {
    consumo3 = valorVIP;
} else {
    consumo3 = valorVaranda;
}

let total3 = consumo3 * pessoas3;


// ===============================
// EXIBIÇÃO DOS RESULTADOS
// ===============================

alert("Cliente: " + nome1 + " | Total: R$ " + total1);
alert("Cliente: " + nome2 + " | Total: R$ " + total2);
alert("Cliente: " + nome3 + " | Total: R$ " + total3);


// ===============================
// CONSUMO MÍNIMO DO RESTAURANTE
// ===============================

let consumoMinimoRestaurante = valorPadrao;

if (valorVIP < consumoMinimoRestaurante) {
    consumoMinimoRestaurante = valorVIP;
}

if (valorVaranda < consumoMinimoRestaurante) {
    consumoMinimoRestaurante = valorVaranda;
}

alert("Consumo mínimo do restaurante: R$ " + consumoMinimoRestaurante);





























