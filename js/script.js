let numero = [1, 2, 3, 4]
let fruta = ["banana", "kiwi", "usa", "maçã", "limão"]

// function listaNumero() {
//     let container = document.querySelector('.container')
//     for (let i = 0; i < numero.length; i++) {
//         // console.log(fruta[i])
//         container.innerHTML += `<li>${numero[i]}</li>`
//     }
// }
// listaNumero()


// let container = document.querySelector('.lista')
// for (let i = 0; i < fruta.length; i++) {
//     container.innerHTML += `<li>${fruta[i]}</li>`
// }


// let containerImagem = document.querySelector('.imagens')
// for (let i = 0; i < imagens.length; i++) {
//     containerImagem.innerHTML += `<li><img src=../img/${imagens[i]}></li>`
//     console.log(imagens[i])
// }



// function caixa() {
//     let cardContainer = document.querySelector('.cardContainer')


//     let card = document.createElement('div')
//     card.className = "card"

//     let imagem = document.createElement('img')
//     imagem.src = `../img/imageCopy.png`

//     let texto = document.createElement('p')
//     texto.textContent = `Pinguins são aves marinhas não voadoras da família Spheniscidae, 
//     altamente adaptadas à vida aquática e exclusivas do Hemisfério Sul.`

//     card.appendChild(imagem)
//     card.appendChild(texto)

//     cardContainer.appendChild(card)

//     console.log(cardContainer)

//     card.innerHTML = `<img src="">`
//     card.innerHTML += `<div class="oi"><p></p></div>`
//     card.innerHTML += `<button>Pinguin</button>`
// }
// caixa()



// numero.forEach((oi)=>{
//      console.log(oi)
// })
let imagens = ["imageCopy2.png", "image.png", "imageCopy.png"]
let paragrafos = ["Pinguins são aves marinhas não voadoras da família Spheniscidae, altamente adaptadas à vida aquática e exclusivas do Hemisfério Sul.",
    "A Lua é o único satélite natural da Terra e o quinto maior do Sistema Solar.",
    "O Lenovo Yoga é uma linha de notebooks premium e versáteis, focada em produtividade e criatividade"
]


function caixa() {
    let cardContainer = document.querySelector('.cardContainer')
    for (let i =0; i < imagens.length; i++) {
        cardContainer.innerHTML += ` <div class="card">
            <img src="../img/${imagens[i]}">
            <p>${paragrafos[i]}</p>
            <button>Pinguin</button>
        </div>`
    }

}
caixa()

