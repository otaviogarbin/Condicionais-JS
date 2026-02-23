// 1- Verifique se um número é positivo ou negativo
let numero = 5;

if (numero > 0) {
    console.log("O número é positivo!");
} else if (numero < 0) {
    console.log("O número é negativo!");
} else {
    console.log("O número é zero!");
}

// 2 - Maior de idade
let idade = 18;
if (idade >= 18) {
    console.log("Você é maior de idade!");
}

// 3 - Número par ou ímpar
let numero2 = 4;

if (numero2 % 2 === 0) {
    console.log("O número é par!");
} else {
    console.log("O número é ímpar!");
}

//4- Situação do aluno

let nota = 7;

if (nota >= 5) {
    console.log("Aprovado! ✅");
} else {
    console.log("Reprovado! 🚫");
}

// 5-Pode votar?
let idade2 = 16;

if (idade2 >= 18) {
    console.log("Você pode votar!");
} else {
    console.log("Você não pode votar!");
}

// 6- Senha correta

let senha = "123456";

if (senha === "123456") {
    console.log("Acesso permitido! ✅");
} else {
    console.log("Acesso negado! 🚫");
}


// 7- Temperatura do dia

let temperatura = 25;

if (temperatura > 30) {
    console.log("Está calor! 🥵");
} else if (temperatura < 15) {
    console.log("Está frio! ❄️");
} else {
    console.log("Está agradável! 😊");
}

// 8- Altura para brinquedo

let altura = 1.5;

if (altura >= 1.2) {
    console.log("Você pode brincar no brinquedo!");
} else {
    console.log("Você não pode brincar no brinquedo!");
}

// 9- Número positivo, negativo ou zero

let numero3 = -2;

if (numero3 > 0) {
    console.log("O número é positivo!");
} else if (numero3 < 0) {
    console.log("O número é negativo!");
} else {
    console.log("O número é zero!");
}

// 10- Classificação de nota
let nota2 = 8;

if (nota2 >= 9) {
    console.log("Nota A");
} else if (nota2 >= 7) {
    console.log("Nota B");
} else if (nota2 >= 5) {
    console.log("Nota C");
} else {
    console.log("Nota D");
}

// 11- Pode dirigir?

let idade3 = 17;
let cnh = true;

if (idade3 >= 18 && cnh) {
    console.log("Você pode dirigir!");
} else {
    console.log("Você não pode dirigir!");
}
// 12- Desconto na compra

let valorCompra = 100;
let desconto = 0;
if (valorCompra >= 100) {
    desconto = 10;
} else (valorCompra =< 100) {
    desconto = 0;
}

console.log(`Valor da compra: R$${valorCompra}`);
console.log(`Desconto: ${desconto}%`);
console.log(`Valor final: R$${valorCompra - (valorCompra * desconto / 100)}`);

// 13- Login do sistema
let usuario = "admin";
let senha2 = "123";

if (usuario === "admin" && senha2 === "123") {
    console.log("Login bem-sucedido! ✅");
}

// 14- Classificação de filme (Filme permitido para maiores de 16 anos e Verifique se a pessoa pode assistir.)
let idade4 = 15;

if (idade4 >= 16) {
    console.log("Você pode assistir ao filme!");
} else {
    console.log("Você não pode assistir ao filme!");
}



// 15- Semáforo

let corSemaforo = "verde";
if (corSemaforo === "verde") {
    console.log("Pode atravessar! 🟢");
} else if (corSemaforo === "amarelo") {
    console.log("Atenção! 🟡");
} else if (corSemaforo === "vermelho") {
    console.log("Pare! 🔴");
}





