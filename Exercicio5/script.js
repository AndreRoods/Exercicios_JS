// Verifique se a sua idade é maior do que a de algum parente
// Dependendo do resultado coloque no console 'É maior', 'É igual' ou 'É menor'

let minhaIdade = 23;
let parente = 45;

if (minhaIdade < parente) {
    console.log("É menor")
} else if (minhaIdade > parente) {
    console.log("É maior")
} else (console.log("É igual"))

// Qual valor é retornado na seguinte expressão?
var expressao = (5 - 2) && (5 - ' ') && (5 - 2);

console.log(expressao) //3

// Verifique se as seguintes variáveis são Truthy ou Falsy
var nome = 'Andre'; //true
var idade = 28; //true
var possuiDoutorado = false; //false
var empregoFuturo; //false
var dinheiroNaConta = 0; //true



// Compare o total de habitantes do Brasil com China (valor em milhões)
var brasil = 207;
var china = 1340;

let comparação = china - brasil 
console.log("A China tem" + " " +comparação +" "+ "milhões de habitantes, a mais que o Brasil")

// O que irá aparecer no console?
if(('Gato' === 'gato') && (5 > 2)) {
  console.log('Verdadeiro');
} else {
  console.log('Falso');
}

//falso

// O que irá aparecer no console?
if(('Gato' === 'gato') || (5 > 2)) {
  console.log('Gato' && 'Cão');
} else {
  console.log('Falso');
}

//Cão