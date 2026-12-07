// je vais recuperer le header dans le document
let header  = document.querySelector("header")
// je vais avoir besoin de recuperer la baniere
let ban = document.querySelector(".hero")
// j'ecoute l'utilisateur qui en train de scroller 
window.addEventListener("scroll",()=>{
    //console.log("j'ai scrollé")
    // si tu as scrollé au dela de la hauteur de la baniere (en dessous du hero)
    if(window.scrollY > ban.clientHeight ){
        // je rajoute une classe de bg au header
        header.classList.add("header-color")
    }else{
        // SINON je retire la classe qui colore le header
        header.classList.remove("header-color")
    }
    
})

   