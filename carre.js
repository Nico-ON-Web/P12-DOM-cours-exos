// Je vais chercher TOUS les carres dans le document

// je les stocke 

let divs = document.querySelectorAll(".carre")
console.log(divs)

//j'attrape les divs une par une : 
// pour chque div : 
divs.forEach(div=>{
    //   * je lui pose un ecouteur //d'evenement clik
    div.addEventListener("click",()=>{
        // si il y en a deja une qui a la classe bg-green:
        let selectionnee = document.querySelector(".bg-green")
        if(selectionnee){
              // je lui enleve
            selectionnee.classList.remove('bg-green')
        }
      

        // a cette etape div représente la div sur laquelle j'ai cliqué
        div.classList.toggle("bg-green")
        console.log(div)
    })
    /*    * au click : je te donne la classe bg-green si tu ne l'a pas et je te l'enleve si tu l'as*/
})
