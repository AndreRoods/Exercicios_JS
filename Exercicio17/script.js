// Quando o usuário clicar nos links internos do site,
// adicione a classe ativo ao item clicado e remova dos
// demais itens caso eles possuam a mesma. Previna
// o comportamento padrão desses links

const links = document.querySelectorAll('a[href^="#"')

function handleLink(event) {
    event.preventDefault(); 
    links.forEach((item) => {
        item.classList.remove('ativo')
    })
    event.currentTarget.classList.add('ativo');
    
}

links.forEach((links) => {
    links.addEventListener('click', handleLink)

})


// Selecione todos os elementos do site começando a partir do body,
// ao clique mostre exatamente quais elementos estão sendo clicados

const elementos = document.querySelectorAll('*')

// elementos.forEach((item) => {
//     item.addEventListener('click', function(event) {
//         console.log(event.currentTarget)
//     })
// })


// Utilizando o código anterior, ao invés de mostrar no console,
// remova o elemento que está sendo clicado, o método remove() remove um elemento

// function handleRemove(event) {
//     event.target.remove()
// }

// elementos.forEach((item) => {
//     item.addEventListener('click', handleRemove)
// })


// Se o usuário clicar na tecla (t), aumente todo o texto do site. 

function handleClickT(event){
    console.log(event.key)
    if(event.key === "t") {
        document.documentElement.classList.add('textomaior')
    }
}

window.addEventListener('keydown', handleClickT)