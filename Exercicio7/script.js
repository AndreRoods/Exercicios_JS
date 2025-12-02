// Crie um objeto com os seus dados pessoais
// Deve possui pelo menos duas propriedades nome e sobrenome

var dados = {
  nome: "Andre",
  sobremome: "Rodrigues",
  idade: 23,
  }

console.log(dados)


// Crie um método no objeto anterior, que mostre o seu nome completo

dados.nomeCompleto = function() {
  return `${this.nome} ${this.sobremome}`
}



// Modifique o valor da propriedade preco para 3000
var carro = {
  preco: 1000,
  portas: 4,
  marca: 'Audi',
}

carro.preco = 3000;

console.log(carro)

// Crie um objeto de um cachorro que represente um labrador,
// preto com 10 anos, que late ao ver um homem

var cachorro = {
  nome: "Thor",
  raça: "Labrador",
  cor: "preto",
  idade: 10,
  latir(pessoa) {
    if (pessoa == "homem"){
      console.log("latir")
    }else console.log("não latir")
  }
}