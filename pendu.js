// Initialisation
// Liste des mots à trouver
const mots = ['norman','barbecue','retard','kebab','scania','olivia','camion'];
// On sélectionne un mot au hasard (code Renaud)
let erreur = 0; // On démarre les erreurs à 0;
// On génère un nombre aléatoire pour appeler un mot au hasard
function randomNumber() {
    return Math.floor(Math.random() * mots.length);
}
// On définit que le mot à trouver est égal au nombre généré aléatoirement
let mot = mots[randomNumber()];
console.log(mot);

// Boucle pour afficher des _ à la place des lettres du mot (Serge, PDG éxécutif de Best Food, & Kevin)
const pwet = document.getElementById("mot");
let couscous = [];
for (let i = 0; i<mot.length; i++) {
    // Je fais un push dans couscous pour ajouter des _
    couscous.push('_');
    if (i == (mot.length - 1)) {
        pwet.textContent += '_';
    } else {
        pwet.textContent += '_ ';
    }
}

// Démarrage du jeu

// Cédric, Chloé, Serge (mon chouchou qui aime le Grand PSG)
// Ajouter un écouteur sur le champ #letter
// Récupérer la lettre saisie et l'afficher dans la div #lettres
// Faire une boucle qui parcourt le mot et vérifier si la lettre est dans ce dernier
// Afficher la lettre à la place du _ (modification du code de Kevin)

// Je récupère l'élément sur le DOM HTML
let letter = document.getElementById("letter");

// J'écoute la rélève de la touche (keyup) sur l'élément
letter.addEventListener("keyup",function(){
    console.log(letter.value);
    // Pour récupérer la valeur de letter on fait letter.value
// Je récupère la DIV qui va contenir les lettres saisies
let lettres = document.getElementById('lettres');
    if (letter.value != ""){
        // J'affiche la lettre saisie dans la div correspondante
        lettres.textContent += (letter.value + " ");
        for (let b = 0; b < mot.length; b++) {
            if (letter.value == mot[b]) {
                // Je remplace le _ du tab couscous par la lettre
                couscous[b] = letter.value;
            }
            else{
                // Si la lettre n'est pas dans le mot
                let erreurs1 = document.getElementsByClassName('erreur1');  
                let erreurs2 = document.getElementsByClassName('erreur2');                 
                let erreurs3 = document.getElementsByClassName('erreur3');
                let erreurs4 = document.getElementsByClassName('erreur4');
                let erreurs5 = document.getElementsByClassName('erreur5');
                let erreurs6 = document.getElementsByClassName('erreur6');  
                let erreurs7 = document.getElementsByClassName('erreur7');                 
                let erreurs8 = document.getElementsByClassName('erreur8');
                let erreurs9 = document.getElementsByClassName('erreur9');
                let erreurs10 = document.getElementsByClassName('erreur10');
                if(erreur == 1)
                    {
                    for(let i=0;i<erreurs1.length;i++){
                        erreurs1[i].style.display = 'block';
                    }
                }
                else if(erreur == 2){
                    for(let i=0;i<erreurs2.length;i++){
                        erreurs2[i].style.display = 'block';
                    }
                }    
                    else if(erreur == 3){
                    for(let i=0;i<erreurs3.length;i++){
                        erreurs3[i].style.display = 'block';
                    }
                    } 

                     else if(erreur == 4){
                    for(let i=0;i<erreurs4.length;i++){
                        erreurs4[i].style.display = 'block';
                    }
                    } 
                     else if(erreur == 5){
                    for(let i=0;i<erreurs5.length;i++){
                        erreurs5[i].style.display = 'block';
                    }
                    } 
                     else if(erreur == 6){
                     for(let i=0;i<erreurs6.length;i++){
                        erreurs6[i].style.display = 'block';
                    }
                    } 
                     else if(erreur == 7){
                     for(let i=0;i<erreurs7.length;i++){
                        erreurs7[i].style.display = 'block';
                    }
                    } 
                     else if(erreur == 8){
                     for(let i=0;i<erreurs8.length;i++){
                        erreurs8[i].style.display = 'block';
                    }
                    } 
                     else if(erreur == 9){
                     for(let i=0;i<erreurs9.length;i++){
                        erreurs9[i].style.display = 'block';
                    }
                    } 
                     else if(erreur == 10){
                     for(let i=0;i<erreurs10.length;i++){
                        erreurs10[i].style.display = 'block';
                     
                    } 
                }              
            end();
        }
        letter.value = ''; // Je vide le champs
        console.log(couscous);
        pwet.textContent = couscous.join('');
    }
    }
});

let endMessage = document.getElementById('message');
let maxError = false;

function end() {
    if (couscous.join() === mot) {
        endMessage.innerText = "Bravo !";
        letter.style.display = "none";
    } else if (maxError === true) {
        endMessage.innerText = "Perdu !";
        letter.style.display = "none";
    }
}
