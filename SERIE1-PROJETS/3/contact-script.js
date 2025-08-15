// Configuration et variables globales
const form = document.getElementById('contactForm');
const submitBtn = document.querySelector('.submit-btn');
const btnText = document.querySelector('.btn-text');
const btnLoading = document.querySelector('.btn-loading');
const successMessage = document.getElementById('successMessage');
const generalError = document.getElementById('generalError');

// Éléments du formulaire
const nomInput = document.getElementById('nom');
const emailInput = document.getElementById('email');
const sujetInput = document.getElementById('sujet');
const messageInput = document.getElementById('message');

// Messages d'erreur
const nomError = document.getElementById('nomError');
const emailError = document.getElementById('emailError');
const sujetError = document.getElementById('sujetError');
const messageError = document.getElementById('messageError');

// Regex pour validation email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
});

function initializeForm() {
    // Ajouter les événements de validation en temps réel
    nomInput.addEventListener('blur', () => validateField('nom'));
    emailInput.addEventListener('blur', () => validateField('email'));
    sujetInput.addEventListener('blur', () => validateField('sujet'));
    messageInput.addEventListener('blur', () => validateField('message'));
    
    // Nettoyer les erreurs quand l'utilisateur tape
    nomInput.addEventListener('input', () => clearFieldError('nom'));
    emailInput.addEventListener('input', () => clearFieldError('email'));
    sujetInput.addEventListener('input', () => clearFieldError('sujet'));
    messageInput.addEventListener('input', () => clearFieldError('message'));
    
    // Gérer la soumission du formulaire
    form.addEventListener('submit', handleFormSubmit);
}

// Fonction principale de validation d'un champ
function validateField(fieldName) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(fieldName + 'Error');
    const formGroup = field.closest('.form-group');
    
    let isValid = true;
    let errorMessage = '';
    
    // Validation selon le type de champ
    switch(fieldName) {
        case 'nom':
            if (!field.value.trim()) {
                errorMessage = 'Le nom est obligatoire';
                isValid = false;
            } else if (field.value.trim().length < 2) {
                errorMessage = 'Le nom doit contenir au moins 2 caractères';
                isValid = false;
            }
            break;
            
        case 'email':
            if (!field.value.trim()) {
                errorMessage = 'L\'adresse email est obligatoire';
                isValid = false;
            } else if (!emailRegex.test(field.value.trim())) {
                errorMessage = 'Veuillez saisir une adresse email valide';
                isValid = false;
            }
            break;
            
        case 'sujet':
            if (!field.value.trim()) {
                errorMessage = 'Le sujet est obligatoire';
                isValid = false;
            } else if (field.value.trim().length < 3) {
                errorMessage = 'Le sujet doit contenir au moins 3 caractères';
                isValid = false;
            }
            break;
            
        case 'message':
            if (!field.value.trim()) {
                errorMessage = 'Le message est obligatoire';
                isValid = false;
            } else if (field.value.trim().length < 10) {
                errorMessage = 'Le message doit contenir au moins 10 caractères';
                isValid = false;
            }
            break;
    }
    
    // Afficher ou masquer l'erreur
    if (!isValid) {
        showFieldError(formGroup, errorElement, errorMessage);
    } else {
        hideFieldError(formGroup, errorElement);
    }
    
    return isValid;
}

// Afficher une erreur sur un champ
function showFieldError(formGroup, errorElement, message) {
    formGroup.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Masquer l'erreur d'un champ
function hideFieldError(formGroup, errorElement) {
    formGroup.classList.remove('error');
    errorElement.classList.remove('show');
    setTimeout(() => {
        if (!errorElement.classList.contains('show')) {
            errorElement.textContent = '';
        }
    }, 300);
}

// Nettoyer l'erreur d'un champ quand l'utilisateur tape
function clearFieldError(fieldName) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(fieldName + 'Error');
    const formGroup = field.closest('.form-group');
    
    if (formGroup.classList.contains('error')) {
        hideFieldError(formGroup, errorElement);
    }
}

// Valider tout le formulaire
function validateForm() {
    const nomValid = validateField('nom');
    const emailValid = validateField('email');
    const sujetValid = validateField('sujet');
    const messageValid = validateField('message');
    
    return nomValid && emailValid && sujetValid && messageValid;
}

// Gérer la soumission du formulaire
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Masquer les messages précédents
    hideMessages();
    
    // Valider le formulaire
    const isValid = validateForm();
    
    if (!isValid) {
        showGeneralError();
        return;
    }
    
    // Simuler l'envoi du formulaire
    submitForm();
}

// Simuler l'envoi du formulaire
function submitForm() {
    // Désactiver le bouton et afficher le loading
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';
    
    // Simuler un délai d'envoi (2 secondes)
    setTimeout(() => {
        // Réactiver le bouton
        submitBtn.disabled = false;
        btnText.style.display = 'block';
        btnLoading.style.display = 'none';
        
        // Afficher le message de succès
        showSuccessMessage();
        
        // Réinitialiser le formulaire
        resetForm();
        
    }, 2000);
}

// Afficher le message de succès
function showSuccessMessage() {
    successMessage.style.display = 'flex';
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Masquer le message après 5 secondes
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
}

// Afficher l'erreur générale
function showGeneralError() {
    generalError.style.display = 'flex';
    generalError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Masquer le message après 5 secondes
    setTimeout(() => {
        generalError.style.display = 'none';
    }, 5000);
}

// Masquer tous les messages
function hideMessages() {
    successMessage.style.display = 'none';
    generalError.style.display = 'none';
}

// Réinitialiser le formulaire
function resetForm() {
    form.reset();
    
    // Nettoyer toutes les erreurs
    const formGroups = document.querySelectorAll('.form-group');
    const errorMessages = document.querySelectorAll('.error-message');
    
    formGroups.forEach(group => group.classList.remove('error'));
    errorMessages.forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
}

// Validation en temps réel améliorée
function setupRealTimeValidation() {
    const inputs = [nomInput, emailInput, sujetInput, messageInput];
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Validation en temps réel après que l'utilisateur ait commencé à taper
            if (this.value.length > 0) {
                setTimeout(() => {
                    validateField(this.id);
                }, 500); // Délai pour éviter la validation trop fréquente
            }
        });
    });
}

// Gestion des raccourcis clavier
document.addEventListener('keydown', function(e) {
    // Ctrl + Enter pour soumettre le formulaire
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        form.dispatchEvent(new Event('submit'));
    }
    
    // Échap pour fermer les messages
    if (e.key === 'Escape') {
        hideMessages();
    }
});

// Animation d'entrée pour les champs du formulaire
function animateFormFields() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'all 0.5s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Validation des caractères spéciaux dans le nom
function validateName(name) {
    const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    return nameRegex.test(name);
}

// Validation avancée de l'email
function validateEmailAdvanced(email) {
    // Vérifications supplémentaires
    if (email.length > 254) return false;
    if (email.startsWith('.') || email.endsWith('.')) return false;
    if (email.includes('..')) return false;
    
    return emailRegex.test(email);
}

// Compteur de caractères pour le message
function setupCharacterCounter() {
    const maxLength = 500;
    const counter = document.createElement('div');
    counter.className = 'character-counter';
    counter.style.cssText = `
        text-align: right;
        font-size: 0.8rem;
        opacity: 0.7;
        margin-top: 5px;
    `;
    
    messageInput.parentNode.appendChild(counter);
    
    messageInput.addEventListener('input', function() {
        const remaining = maxLength - this.value.length;
        counter.textContent = `${this.value.length}/${maxLength} caractères`;
        
        if (remaining < 50) {
            counter.style.color = '#ff6b6b';
        } else {
            counter.style.color = 'rgba(255, 255, 255, 0.7)';
        }
    });
}

// Initialiser les fonctionnalités avancées
window.addEventListener('load', function() {
    setTimeout(() => {
        animateFormFields();
        setupRealTimeValidation();
        setupCharacterCounter();
    }, 500);
});