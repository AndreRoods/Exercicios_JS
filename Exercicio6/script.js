// Crie uma função para verificar se um valor é Truthy


// function éTrue (valor){
//     if(valor == true)
//     return console.log("É true")
// }

// console.log(éTrue(valor = true))

// Crie uma função matemática que retorne o perímetro de um quadrado
// lembrando: perímetro é a soma dos quatro lados do quadrado

const somaQuadrado = (a, b ) => {
    soma = (a*a) + (b*b)

    console.log(soma)
}


console.log(somaQuadrado(4, 4))

 
// Crie uma função que retorne o seu nome completo
// ela deve possuir os parâmetros: nome e sobrenome

const nomeCompleto = (nome, sobrenome) => {
    nomeComplet = nome + " " + sobrenome

    console.log(nomeComplet)
}

console.log(nomeCompleto("André", "Felipe Rodrigues"))
 
// Crie uma função que verifica se um número é par

const ehPar = (numero) => {
    teste = numero % 2
    if(teste === 0) {
        console.log("É par")
    } else console.log("É impar")
}

console.log(ehPar(12))

// Crie uma função que retorne o tipo de
// dado do argumento passado nela (typeof)

const valorArgumento = (argumento) => {
    console.log(typeof(argumento))
}

console.log(valorArgumento(true))

// addEventListener é uma função nativa do JavaScript
// o primeiro parâmetro é o evento que ocorre e o segundo o Callback
// utilize essa função para mostrar no console o seu nome completo
// quando o evento 'scroll' ocorrer.

const nomeC = document.addEventListener("scroll", () => {
    console.log("Andre Felipe Rodrigues")
})


// Corrija o erro abaixo

var totalPaises = 193;

function precisoVisitar(paisesVisitados) {
  return `Ainda faltam ${totalPaises - paisesVisitados} países para visitar`;
}
function jaVisitei(paisesVisitados) {
  return `Já visitei ${paisesVisitados} do total de ${totalPaises} países`;
}

console.log(precisoVisitar(20));
console.log(jaVisitei(20));