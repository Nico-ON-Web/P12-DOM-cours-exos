
// recuperer un element par son id : bouton par son id "bouton"
let monBouton = document.getElementById("bouton")
console.log(monBouton)

// on peut modifier le style css à la volée
monBouton.style.backgroundColor="black"
monBouton.style.color="white"

// javascript peut ajouter ou enlever des classes CSS a un element : on aimerait donner la classe CSS "titre" au h1

let titre = document.getElementById("monTitre")
console.log(titre)
// ajoute la classe css 'titre' a mon h1
titre.classList.add("titre")

// enlever une classe CSS a un element :
titre.classList.remove("titre")

// enlever une classe si l'element l'a deja et la donner si il ne l'a pas : 
titre.classList.toggle("titre")

// une autre facon d'aller chercher dans le document: 
// on peut utiliser le querySelector ou querySelectorAll
let paragraphes = document.querySelectorAll("p")
console.log(paragraphes)

// Pour chacun des p , je lui donne la classe titre
paragraphes.forEach(p=>{
    p.classList.add("titre")
})

// recupere tous les elements du DOM qui ont la classe titre
let elements = document.querySelectorAll(".titre")
console.log(elements)

// on peut changer le contenu d'un element : 
titre.innerHTML ="Ceci est le titre changé par JS"

// Role :cacher un element (en lui donnant une classe CSS)
// Parametre : id , l'id de l'element que je veux cacher (string)
// Retour rien, aucun
function hideItem(id){
    // je vais attraper la balise par son id 
    let balise = document.getElementById(id)
    // j'ajoute la classe d-none
    balise.classList.add("d-none")

}


//Role : masque un element si il est affiché et l'affiche si il est masqué
// parametres: id, l'id de l'element en question 
// retour : aucun

function toggleItem(id){
    // va chercher l'element dans le document par son id
    let balise = document.getElementById(id)
    // on lui donne classe d-none si il l'a pas et onl'enleve si il l'a deja
    balise.classList.toggle("d-none")
}


//je vais poser un petit micro sur mon bouton et ecouter le moment ou l'utilisateur va cliquer dessus

// lorsque je clique sur monBouton
monBouton.addEventListener("click",()=>{
    // jaffiche ou je masque monTitre
    toggleItem("monTitre")
})

// Exercice de Sacha :
// 1. creer un bonton spécial ouvrir une popup
// 2. au clic sur le bouton une popup s'ouvre et dit: 
// "Attention, derière toi !"

// je vais chercher le bouton special dans le DOM 
let leboutonSpecial = document.getElementById("special")
// je pose un petit micro : 
leboutonSpecial.addEventListener("click",()=>{
    alert("Attention! derriere toi ")
})


// Je veux faire en sorte que le rond vert suive ma souris
// Je vais chercher mon rond dans le DOM 

let rond = document.getElementById("rond")

document.addEventListener("mousemove",(e)=>{
    //dconsole.log(e)
    // la position de ma souris est ici recuperable avec
    // e.clientX
    //e.clientY
    rond.style.top = e.clientY +"px"
    rond.style.left = e.clientX +"px"
})