let paragrafi = document.querySelectorAll('p');
let cambiocolore = document.querySelector('#cambiocolore');
let grassetto = document.querySelector('#grassetto');
let noparagrafi = document.querySelector('#noparagrafi');

cambiocolore.addEventListener('click', ()=>{
    paragrafi.forEach(paragrafo => {
        let r = Math.floor(Math.random()* 256)
        let g = Math.floor(Math.random()* 256)
        let b = Math.floor(Math.random()* 256)
        paragrafo.style.color = `rgb(${r}, ${g}, ${b})`
    });
})

grassetto.addEventListener('click', ()=>{
    paragrafi.forEach(paragrafo =>{
        paragrafo.style.fontWeight = `bold`
    })
})


// noparagrafi.addEventListener('click', ()=>{
//     paragrafi.forEach(paragrafo => {
//             if(paragrafo.style.display == `block`){
//                 paragrafo.style.display = `none`
//             }else{
//                 paragrafo.style.display == `block`
//             }
//         })
// })

// Questo sopra è il codice uguale a quello del video self ma non mi funziona.


noparagrafi.addEventListener('click', () => {
  paragrafi.forEach(paragrafo => {
    if (paragrafo.style.display === 'none') {
      paragrafo.style.display = 'block';
    } else {
      paragrafo.style.display = 'none';
    }
  });
});
