// je recupere le bouton
let burger = document.getElementById("burger")
// je recupere la barre laterale
let lateral = document.querySelector(".lateral")
// au clic sur le bouton : 

burger.addEventListener("click",()=>{
    // j'ouvre le menu lateral (je lui donne la classe lateral-opened si il l'a pas), je le ferme si il l'a (je lui enleve)
    lateral.classList.toggle("lateral-opened")
})

