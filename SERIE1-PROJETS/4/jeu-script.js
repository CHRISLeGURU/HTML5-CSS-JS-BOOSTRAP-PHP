// Variables globales du jeu
let secretNumber = 0;
let attempts = 0;
let gameHistory = [];
let gameStats = {
    gamesPlayed: 0,
    bestScore: null
};

// Éléments DOM
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitGuess');
const gameMessage = document.getElementById('gameMessage');
const attemptsDisplay = document.getElementById('attempts');
const bestScoreDisplay = document.getElementById('bestScore');
const gamesPlayedDisplay = document.getElementById('gamesPlayed');
const historySection = document.getElementById('guessHistory');
const historyList = document.getElementById('historyList');
const playAgainBtn = document.getElementById('playAgain');

// Initialisation du jeu
document.addEventListener('DOMContentLoaded', function() {
    loadGameStats();
    initializeGame();
    setupEventListeners();
});

// Charger les statistiques depuis le localStorage
function loadGameStats() {
    const savedStats = localStorage.getItem('guessGameStats');
    if (savedStats) {
        gameStats = JSON.parse(savedStats);
        updateStatsDisplay();
    }
}

// Sauvegarder les statistiques
function saveGameStats() {
    localStorage.setItem('guessGameStats', JSON.stringify(gameStats));
}

// Initialiser une nouvelle partie
function initializeGame() {
    secretNumber = generateRandomNumber();
    attempts = 0;
    gameHistory = [];
    
    // Réinitialiser l'interface
    updateAttemptsDisplay();
    hideHistory();
    hidePlayAgainButton();
    enableInput();
    
    // Message de démarrage
    showMessage('🤔', 'Prêt à jouer ?', 'Entrez votre première supposition ci-dessous', '');
    
    console.log('Nombre secret (pour debug):', secretNumber); // À supprimer en production
}

// Générer un nombre aléatoire entre 1 et 500
function generateRandomNumber() {
    return Math.floor(Math.random() * 500) + 1;
}

// Configuration des événements
function setupEventListeners() {
    // Soumission du formulaire
    submitBtn.addEventListener('click', handleGuess);
    
    // Entrée clavier
    guessInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleGuess();
        }
    });
    
    // Validation en temps réel
    guessInput.addEventListener('input', function() {
        const value = parseInt(this.value);
        if (value < 1 || value > 500 || isNaN(value)) {
            this.style.borderColor = 'rgba(244, 67, 54, 0.5)';
        } else {
            this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }
    });
    
    // Bouton rejouer
    playAgainBtn.addEventListener('click', function() {
        initializeGame();
        guessInput.focus();
    });
    
    // Focus automatique sur l'input
    guessInput.focus();
}

// Gérer une supposition
function handleGuess() {
    const userGuess = parseInt(guessInput.value);
    
    // Validation de l'entrée
    if (!validateInput(userGuess)) {
        return;
    }
    
    attempts++;
    updateAttemptsDisplay();
    
    // Ajouter à l'historique
    addToHistory(userGuess);
    
    // Comparer avec le nombre secret
    const result = compareGuess(userGuess, secretNumber);
    
    // Afficher le résultat
    displayResult(result, userGuess);
    
    // Vérifier si le jeu est terminé
    if (result === 'correct') {
        endGame(true);
    } else {
        // Vider l'input pour la prochaine tentative
        guessInput.value = '';
        guessInput.focus();
    }
}

// Valider l'entrée utilisateur
function validateInput(guess) {
    if (isNaN(guess) || guess === '') {
        showMessage('❌', 'Erreur de saisie', 'Veuillez entrer un nombre valide', 'error');
        animateElement(guessInput, 'animate-bounce');
        return false;
    }
    
    if (guess < 1 || guess > 500) {
        showMessage('⚠️', 'Nombre hors limites', 'Le nombre doit être entre 1 et 500', 'error');
        animateElement(guessInput, 'animate-bounce');
        return false;
    }
    
    // Vérifier si le nombre a déjà été essayé
    if (gameHistory.some(item => item.guess === guess)) {
        showMessage('🔄', 'Déjà essayé', `Vous avez déjà essayé le nombre ${guess}`, 'hint');
        animateElement(guessInput, 'animate-bounce');
        return false;
    }
    
    return true;
}

// Comparer la supposition avec le nombre secret
function compareGuess(guess, secret) {
    if (guess === secret) {
        return 'correct';
    } else if (guess < secret) {
        return 'too-low';
    } else {
        return 'too-high';
    }
}

// Afficher le résultat de la supposition
function displayResult(result, guess) {
    switch (result) {
        case 'correct':
            showMessage('🎉', 'Félicitations !', `Vous avez trouvé le nombre ${secretNumber} en ${attempts} essai${attempts > 1 ? 's' : ''} !`, 'success');
            break;
        case 'too-low':
            showMessage('📈', 'Plus grand !', `${guess} est trop petit. Le nombre secret est plus grand.`, 'hint');
            break;
        case 'too-high':
            showMessage('📉', 'Plus petit !', `${guess} est trop grand. Le nombre secret est plus petit.`, 'hint');
            break;
    }
    
    // Animation du message
    animateElement(gameMessage, 'animate-pulse');
}

// Ajouter une tentative à l'historique
function addToHistory(guess) {
    const result = compareGuess(guess, secretNumber);
    gameHistory.push({ guess, result, attempt: attempts });
    updateHistoryDisplay();
}

// Mettre à jour l'affichage de l'historique
function updateHistoryDisplay() {
    if (gameHistory.length === 0) {
        hideHistory();
        return;
    }
    
    historySection.style.display = 'block';
    historyList.innerHTML = '';
    
    gameHistory.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = `history-item ${item.result}`;
        
        let symbol = '';
        switch (item.result) {
            case 'too-low':
                symbol = '↗️';
                break;
            case 'too-high':
                symbol = '↘️';
                break;
            case 'correct':
                symbol = '✅';
                break;
        }
        
        historyItem.textContent = `${item.guess} ${symbol}`;
        historyList.appendChild(historyItem);
    });
}

// Terminer le jeu
function endGame(won) {
    if (won) {
        // Mettre à jour les statistiques
        gameStats.gamesPlayed++;
        
        if (gameStats.bestScore === null || attempts < gameStats.bestScore) {
            gameStats.bestScore = attempts;
            showMessage('🏆', 'Nouveau record !', `Félicitations ! Vous avez battu votre record avec ${attempts} essai${attempts > 1 ? 's' : ''} !`, 'success');
        }
        
        saveGameStats();
        updateStatsDisplay();
    }
    
    // Désactiver l'input et afficher le bouton rejouer
    disableInput();
    showPlayAgainButton();
}

// Afficher un message
function showMessage(icon, title, text, type = '') {
    const messageIcon = gameMessage.querySelector('.message-icon');
    const messageTitle = gameMessage.querySelector('.message-text h3');
    const messageText = gameMessage.querySelector('.message-text p');
    
    messageIcon.textContent = icon;
    messageTitle.textContent = title;
    messageText.textContent = text;
    
    // Supprimer les anciennes classes de type
    gameMessage.classList.remove('success', 'hint', 'error');
    
    // Ajouter la nouvelle classe de type
    if (type) {
        gameMessage.classList.add(type);
    }
}

// Mettre à jour l'affichage des tentatives
function updateAttemptsDisplay() {
    attemptsDisplay.textContent = attempts;
}

// Mettre à jour l'affichage des statistiques
function updateStatsDisplay() {
    bestScoreDisplay.textContent = gameStats.bestScore || '-';
    gamesPlayedDisplay.textContent = gameStats.gamesPlayed;
}

// Masquer l'historique
function hideHistory() {
    historySection.style.display = 'none';
}

// Afficher le bouton rejouer
function showPlayAgainButton() {
    playAgainBtn.style.display = 'block';
    animateElement(playAgainBtn, 'animate-bounce');
}

// Masquer le bouton rejouer
function hidePlayAgainButton() {
    playAgainBtn.style.display = 'none';
}

// Désactiver l'input
function disableInput() {
    guessInput.disabled = true;
    submitBtn.disabled = true;
    guessInput.style.opacity = '0.6';
    submitBtn.style.opacity = '0.6';
}

// Activer l'input
function enableInput() {
    guessInput.disabled = false;
    submitBtn.disabled = false;
    guessInput.style.opacity = '1';
    submitBtn.style.opacity = '1';
    guessInput.value = '';
}

// Animer un élément
function animateElement(element, animationClass) {
    element.classList.add(animationClass);
    setTimeout(() => {
        element.classList.remove(animationClass);
    }, 600);
}

// Fonction pour donner des indices avancés
function getAdvancedHint(guess, secret, attempts) {
    const difference = Math.abs(guess - secret);
    
    if (attempts > 5) {
        if (difference <= 10) {
            return 'Vous êtes très proche ! 🔥';
        } else if (difference <= 25) {
            return 'Vous vous rapprochez ! 👍';
        } else if (difference <= 50) {
            return 'Vous êtes dans la bonne direction 🎯';
        } else {
            return 'Vous êtes encore loin... 🌊';
        }
    }
    
    return '';
}

// Raccourcis clavier
document.addEventListener('keydown', function(e) {
    // R pour rejouer
    if (e.key.toLowerCase() === 'r' && playAgainBtn.style.display === 'block') {
        playAgainBtn.click();
    }
    
    // Échap pour réinitialiser l'input
    if (e.key === 'Escape') {
        guessInput.value = '';
        guessInput.focus();
    }
});

// Fonction de triche (pour les tests) - À supprimer en production
window.cheat = function() {
    console.log('Nombre secret:', secretNumber);
    return secretNumber;
};

// Gestion des erreurs
window.addEventListener('error', function(e) {
    console.error('Erreur dans le jeu:', e.error);
    showMessage('❌', 'Erreur', 'Une erreur est survenue. Veuillez recharger la page.', 'error');
});