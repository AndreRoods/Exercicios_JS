
// Adicione a classe ativo a todos os itens do menu

const menus = document.querySelectorAll('.menu a')

menus.forEach((item) => [
  item.classList.add('ativos')
] )


// Remove a classe ativo de todos os itens do menu e mantenha apenas no primeiro

menus.forEach((item) => [
  item.classList.remove('ativos')
] )

menus[0].classList.add('ativo')

// Verifique se as imagens possuem o atributo alt

const imagens = document.querySelectorAll('img')

imagens.forEach((item) => {
  item.classList.toggle('alt')
})

// Modifique o href do link externo no menu

const href = document.querySelector('a[href^="http"]')

href.classList.add('ativo')



