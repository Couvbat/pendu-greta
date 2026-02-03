// Initialisation
const mots = ['norman', 'barbecue', 'retard', 'kebab', 'scania', 'olivia', 'camion'];
const mot = mots[Math.floor(Math.random() * mots.length)];
let erreur = 0;
let lettresUtilisees = new Set();
console.log(mot);

// Initialisation de l'affichage
const motElement = document.getElementById("mot");
const couscous = Array(mot.length).fill('_');
motElement.textContent = couscous.join(' ');

// Fonction pour afficher les erreurs
function afficherErreur(niveau) {
    const elements = document.getElementsByClassName(`erreur${niveau}`);
    for (let i = 0; i < elements.length; i++) {
        elements[i].style.display = 'block';
    }
}

// Gestion du jeu
const letterInput = document.getElementById("letter");
const lettresDiv = document.getElementById('lettres');

letterInput.addEventListener("keyup", function() {
    const lettre = letterInput.value.toLowerCase().trim();
    
    if (!lettre || lettresUtilisees.has(lettre)) {
        letterInput.value = '';
        return;
    }
    
    lettresUtilisees.add(lettre);
    lettresDiv.textContent += lettre + " ";
    
    let lettrePresente = false;
    for (let i = 0; i < mot.length; i++) {
        if (mot[i] === lettre) {
            couscous[i] = lettre;
            lettrePresente = true;
        }
    }
    
    if (!lettrePresente) {
        erreur++;
        if (erreur <= 10) {
            afficherErreur(erreur);
        }
        if (erreur >= 10) {
            end(true);
        }
    }
    
    motElement.textContent = couscous.join(' ');
    letterInput.value = '';
    
    if (!couscous.includes('_')) {
        end(false);
    }
});

// Fin du jeu
const endMessage = document.getElementById('message');

function end(perdu) {
    if (perdu) {
        endMessage.innerText = `Perdu ! Le mot était : ${mot}`;
    } else {
        endMessage.innerText = "Bravo !";
    }
    letterInput.disabled = true;
    letterInput.style.display = "none";
}
