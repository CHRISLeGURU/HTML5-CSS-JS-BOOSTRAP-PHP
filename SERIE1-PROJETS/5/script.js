//  UTILISATION DU SERVER URL POUR GENERER DES RANDOM ADVICE
const API_URL = "https://api.adviceslip.com/advice";

// UTILISATION DU DOM POUR ACCEDER AU BALISE HTML GERANT et affichant LE ADVICE ET LE AUTHOR
let quote = document.getElementById("quote");
let author = document.getElementById("author");

// FONCTION  ASYNCHRONE JS QUI S'OCCUPERA DE FAIRE LE FETCH
async function getRandomQuotes(url) {

    try {
        // Afficher un message de chargement
        quote.innerHTML = "Loading...";
        author.innerHTML = "Loading...";

        // creation d'une variable response qui contiendra le resultat du fetch
        const response = await fetch(url);

        // Vérifier si la réponse est OK
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        //creation d'une variable data qui va stocker le reponses contenu dans la variable response mais au format json()
        let data = await response.json();
        console.log(data); // pour tester et voir le resultat dans la console

        // L'API Advice Slip renvoie un objet avec une propriété 'slip'
        // La propriété 'slip' contient 'advice' pour le conseil et 'id' pour l'identifiant
        quote.innerHTML = data.slip.advice;
        author.innerHTML = `Advice #${data.slip.id}`; // Afficher l'ID du conseil
        let numero = data.slip.id;
        console.log(numero);
        
    }

    catch (error) {
        console.log(error);
        quote.innerHTML = "Oups!! Veuillez réessayer ou vérifiez votre connexion internet";
        author.innerHTML = "Quelque chose s'est mal passé";
    }
}

// APPEL DE LA FONCTION AU CHARGEMENT DE LA PAGE
getRandomQuotes(API_URL);


function Tweet(){
    window.open("https://x.com/intent/tweet?text=" + quote.innerHTML, "Tweet Window", "width=300,height=250");
}