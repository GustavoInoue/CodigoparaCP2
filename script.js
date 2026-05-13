// alert("Hello, World!");
// prompt("Qual é seu nome?");
// confirm("Você gosta de JavaScript?");

// console.log("Isso é um log no console.");

// let nome = "João";
// const pi = 3.1415;
// // alert("Olá, " + nome + "!");

// let idade = 

// console.log(1/0)
// console.log(2 * "n")
// console.log(idade)

// let LUCAGAY = 1

// console.log(typeof LUCAGAY)

// let nome = prompt("Qual é seu nome?");
// let idade = prompt("Qual é sua idade?");

// console.log(`Olá, ${nome}! Você tem ${idade} anos.`)

// let nome = prompt("Qual é seu nome?");
// let idade = prompt("Qual é sua idade?");
// let curso = prompt("Qual é seu curso?");

// alert("Olá, " + nome + "! Você tem " + idade + " anos e estuda " + curso + ".") 

// let metros = prompt("Quantos metros você deseja converter?");
// let centimetros = metros * 100;

// alert(metros + " metros equivalem a " + centimetros + " centímetros.");

// let altura = prompt("Qual sua altura em Metros?: ");
// let peso = prompt("Qual seu peso em KG?: ");

// let imc = peso / (altura * altura);
// alert("Seu IMC é: " + imc.toFixed(2));



// let operacao = prompt("Digite a operação que deseja realizar (soma, subtração, multiplicação, divisão):");
// let numero1 = parseFloat(prompt("Digite o primeiro número:"));
// let numero2 = parseFloat(prompt("Digite o segundo número:"));
// let resultado = (numero1) + (numero2);

// if(numero1 === "" || numero2 === "" || operacao === "") {
//     alert("Erro: Todos os campos devem ser preenchidos.");
// }
// if(isNaN(numero1) || isNaN(numero2)) {
//     alert("Erro: Por favor, insira números válidos.");
// }

// if(número1 === null || número2 === null) {
//     alert("Erro: Operação cancelada.");
// }

// if(operacao === "soma") {
//     let resultado = numero1 + numero2;

//     alert(`O resultado é ${resultado.toFixed(2)}`);
// }
// else if(operacao === "subtração") {
//     let resultado = numero1 - numero2;
//     alert(`O resultado é ${resultado.toFixed(2)}`);
// }
// else if(operacao === "multiplicação") {
//     let resultado = numero1 * numero2;
//     alert(`O resultado é ${resultado.toFixed(2)}`);
// }
// else if(operacao === "divisão") {
//     if(numero2 !== 0) {
//         let resultado = numero1 / numero2;
//         alert(`O resultado é ${resultado.toFixed(2)}`);
//     } else {
//         alert("Erro: Divisão por zero não é permitida.");
//     }
// }
// else {
//     alert("Operação inválida. Por favor, escolha entre soma, subtração, multiplicação ou divisão.");
// }


// let login = prompt("Digite seu login: ");
// let senha = prompt("Digite sua senha: ");

// if(login === "" || senha === "") {
// alert("Erro: Todos os campos devem ser preenchidos.");}



// if(login === "1234" && senha === "1234"){
//     alert("Login bem-sucedido!");
//     window.location.href = "home.html";
// }
// else{
//     alert("Login ou senha incorretos. Tente novamente.");}

// function saudacao(nome, periodo = "dia") {
//   return "Olá, " + nome + "! Boa " + periodo + "!"
// }

// let frase = saudacao("Caio", "dia")

// alert (frase);
// saudacao("Maria", "tarde");
// saudacao("Carlos", "noite");


// let n1 = prompt("Digite o primeiro número: ");
// let n2 = prompt("Digite o segundo número: ");

// numeros(n1, n2)

// function numeros(a, b) {

//     if (a > b) {
//         return "O maior número é: " + a;
//     }
//     if (a < b) {
//         return "O maior número é: " + b;
//     }
//     return "Os números são iguais.";
// }
// alert(numeros(2, 10));





// function texto(texto) {
//     return texto.toUpperCase();
//     return texto.trim();
// }

// alert (texto("       Olá, Mundo!        "));



// function texto(texto) {
//     return texto.trim().toUpperCase();
// }
// alert(texto("       Olá, Mundo!        "));



// let numero = prompt("Digite um número de 1 a 10: ");

// function numero(numero) {
//     return Math.floor(Math.random() * 10) + 1;
// }

// alert("O número sorteado é: " + numero());



// function contagemRegressiva(numero) {

//     while (numero >= 1) {
//         console.log(numero);
//         numero--;
//     }
// }

// const numero = Number(prompt("Digite um número:"));
// contagemRegressiva(numero);


// let nome;
// let idade;
// let salario;
// let genero;
// let estadoCivil;

// do {
//     nome = prompt("Digite seu nome: ");
//     if (nome.length < 3) {
//         alert("O nome deve conter pelo menos 3 caracteres. Tente novamente.");} 
//     } while (nome.length < 3);


// do {    idade = parseInt(prompt("Digite sua idade: "));
//     if (isNaN(idade) || idade < 0 || idade > 150) {
//         alert("Idade inválida. Por favor, insira um número entre 0 e 150.");}

//     } while (isNaN(idade) || idade < 0 || idade > 150);


// do {    salario = parseFloat(prompt("Digite seu salário: "));
//     if (isNaN(salario) || salario <= 0) {
//         alert("Salário inválido. Por favor, insira um número positivo.");}
//     } while (isNaN(salario) || salario <= 0);


// do {    genero = prompt("Digite seu gênero (M/F): ").toUpperCase();
//     if (genero !== "M" && genero !== "F") {
//         alert("Gênero inválido. Por favor, insira M, F.");}
//     } while (genero !== "M" && genero !== "F");

// do {    estadoCivil = prompt("Digite seu estado civil (S/C/V/D): ").toUpperCase();
//     if (estadoCivil !== "S" && estadoCivil !== "C" && estadoCivil !== "V" && estadoCivil !== "D") {
//         alert("Estado civil inválido. Por favor, insira S, C, V ou D.");}
//     } while (estadoCivil !== "S" && estadoCivil !== "C" && estadoCivil !== "V" && estadoCivil !== "D");


// alert("Dados válidos! Obrigado por preencher o formulário.");


let numero = parseInt(prompt("Digite um número para a tabuada: "));

for (let i = 1; i <= 10; i++) {
    console.log(`${numero} * ${i} = ${numero * i}`);
    alert(`A tabuada desse número é: ${numero} x ${i} = ${numero * i}`);
}
