"use strict";

// Ecoute du chargement
window.addEventListener("load", () => {

    let jeu = document.getElementById("get");

    // Initialisation du tableau de cartes (paires)
    let cartes = [1,2,3,4,5,6,1,2,3,4,5,6];

    // Mélanger les cartes
    cartes.sort(() => Math.random() - 0.5);

    // Afficher les cartes
    afficher(cartes, jeu);

});

// Fonction pour afficher les cartes face cachée
function afficher(tableau, div) {
    for (let cpt = 0; cpt < tableau.length; cpt++) {
        let eltImage = document.createElement('img');

        // On affiche le dos au départ
        eltImage.setAttribute("src", "images/dos.jpg");
        eltImage.setAttribute("alt", tableau[cpt]); // on garde le nom/numéro dans alt

        // On ajoute l'image dans la div
        div.appendChild(eltImage);

        // Quand on clique, on retourne la carte
        eltImage.addEventListener("click", retournerCarte);
    }
}

// Fonction pour retourner la carte
function retournerCarte(event) {
    let eltImage = event.target;
    let nomImage = eltImage.getAttribute("alt");

    // Si on voit le dos → on montre la vraie image
    if (eltImage.getAttribute("src").includes("dos.jpg")) {
        eltImage.setAttribute("src", "images/" + nomImage + ".jpg");
    } 
    // Sinon → on remet le dos
    else {
        eltImage.setAttribute("src", "images/dos.jpg");
    }
}
