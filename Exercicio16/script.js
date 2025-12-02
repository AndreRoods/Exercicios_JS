// Verifique a distância da primeira imagem
// em relação ao topo da página

const imagem = document.querySelector('img')
imagemTop = imagem.offsetTop;

console.log(imagemTop)

// Retorne a soma da largura de todas as imagens

const imagens = document.querySelectorAll('img')

function somarImagens () {
    const imagens = document.querySelectorAll('img');
    let soma = 0
    imagens.forEach((imagem) => {
        soma += imagem.offsetWidth;
})
    console.log(soma)
}

window.onload = function () {
    somarImagens()
}

// Verifique se os links da página possuem
// o mínimo recomendado para telas utilizadas
// com o dedo. (48px/48px de acordo com o google)

const links = document.querySelectorAll('a')

links.forEach((link) =>{
    const linkWidth = link.offsetWidth
    const linkHeight = link.offsetHeight;

    if(linkHeight > 48 && linkWidth > 48){
        console.log(link, "Possui acessibilidade")
    } else {
        console.log(link, "Não possui acessibilidade")
    }
})

// Se o browser for menor que 720px,
// adicione a classe menu-mobile ao menu

const browserSmall = window.matchMedia('(max-width: 720px)').matches;

if(browserSmall) {
    const menu = document.querySelector('.menu');
    menu.classList.add("menu-mobile")
}