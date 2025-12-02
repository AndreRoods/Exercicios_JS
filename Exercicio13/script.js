// Retorne no console todas as imagens do site

const imgs = document.querySelectorAll('img')

console.log(imgs)

// Retorne no console apenas as imagens que começaram com a palavra imagem

const imagem2 = document.querySelectorAll('img[src^="img/imagem"]')

console.log(imagem2)

// Selecione todos os links internos (onde o href começa com #)

const href = document.querySelectorAll('a[href^="#"]')

console.log(href)

// Selecione o primeiro h2 dentro de .animais-descricao

const animais = document.querySelector('.animais-descricao h2')

console.log(animais)

// Selecione o último p do site

const paragrafos = document.querySelectorAll('p')

console.log(paragrafos[paragrafos.length -1])
