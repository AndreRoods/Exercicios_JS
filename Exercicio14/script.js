// Mostre no console cada parágrado do site

const paragrafos = document.querySelectorAll('p')

// Mostre o texto dos parágrafos no console

paragrafos.forEach(function(item) {
    console.log(item)
})

// Como corrigir os erros abaixo:


const imgs = document.querySelectorAll('img');

imgs.forEach((item) => {
  console.log(item);
});

let i = 0;
imgs.forEach(() => {
  console.log(i++);
});

imgs.forEach(() => i++);
