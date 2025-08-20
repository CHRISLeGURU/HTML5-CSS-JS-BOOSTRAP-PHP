/**
 * Gestionnaire de thème pour le mode sombre/clair
 * Gère la persistance, la détection système et les transitions
 */
class ThemeManager {
    constructor() {
        this.themeToggleBtn = document.getElementById('theme-toggle-btn');
        this.themeIcon = document.querySelector('.toggle-icon');
        this.storageKey = 'preferred-theme';
        
        this.init();
    }

    /**
     * Initialise le gestionnaire de thème
     */
    init() {
        // Détecter le thème initial
        this.setInitialTheme();
        
        // Ajouter l'écouteur d'événement pour le bouton
        this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
        
        // Écouter les changements de préférences système
        this.watchSystemTheme();
        
        console.log('ThemeManager initialisé');
    }

    /**
     * Définit le thème initial basé sur les préférences
     */
    setInitialTheme() {
        const savedTheme = this.getSavedTheme();
        const systemTheme = this.getSystemTheme();
        
        let initialTheme;
        
        if (savedTheme) {
            // Utiliser le thème sauvegardé si disponible
            initialTheme = savedTheme;
            console.log(`Thème sauvegardé trouvé: ${savedTheme}`);
        } else {
            // Sinon, utiliser les préférences système
            initialTheme = systemTheme;
            console.log(`Utilisation du thème système: ${systemTheme}`);
        }
        
        this.applyTheme(initialTheme);
    }

    /**
     * Récupère le thème sauvegardé depuis localStorage
     * @returns {string|null} Le thème sauvegardé ou null
     */
    getSavedTheme() {
        return localStorage.getItem(this.storageKey);
    }

    /**
     * Sauvegarde le thème dans localStorage
     * @param {string} theme - Le thème à sauvegarder
     */
    saveTheme(theme) {
        localStorage.setItem(this.storageKey, theme);
        console.log(`Thème sauvegardé: ${theme}`);
    }

    /**
     * Détecte les préférences de thème du système
     * @returns {string} 'dark' ou 'light'
     */
    getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    /**
     * Écoute les changements de préférences système
     */
    watchSystemTheme() {
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            
            mediaQuery.addEventListener('change', (e) => {
                // Ne changer que si aucun thème n'est explicitement sauvegardé
                if (!this.getSavedTheme()) {
                    const newTheme = e.matches ? 'dark' : 'light';
                    this.applyTheme(newTheme);
                    console.log(`Changement de thème système détecté: ${newTheme}`);
                }
            });
        }
    }

    /**
     * Applique le thème spécifié
     * @param {string} theme - 'dark' ou 'light'
     */
    applyTheme(theme) {
        const body = document.body;
        
        // Nettoyer toutes les classes de thème
        body.classList.remove('dark-theme', 'light-theme');
        
        if (theme === 'dark') {
            body.classList.add('dark-theme');
            this.updateToggleButton('🌞', 'Passer en mode clair');
        } else {
            body.classList.add('light-theme');
            this.updateToggleButton('🌙', 'Passer en mode sombre');
        }
        
        // Ajouter une classe temporaire pour l'animation
        body.classList.add('theme-transition');
        setTimeout(() => {
            body.classList.remove('theme-transition');
        }, 300);
        
        console.log(`Thème appliqué: ${theme}, Classes body:`, body.className);
    }

    /**
     * Met à jour l'apparence du bouton de basculement
     * @param {string} icon - L'icône à afficher
     * @param {string} ariaLabel - Le label d'accessibilité
     */
    updateToggleButton(icon, ariaLabel) {
        this.themeIcon.textContent = icon;
        this.themeToggleBtn.setAttribute('aria-label', ariaLabel);
    }

    /**
     * Bascule entre les thèmes clair et sombre
     */
    toggleTheme() {
        const currentTheme = this.getCurrentTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        console.log(`Basculement: ${currentTheme} -> ${newTheme}`);
        
        this.applyTheme(newTheme);
        this.saveTheme(newTheme);
        
        // Feedback visuel
        this.themeToggleBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.themeToggleBtn.style.transform = 'scale(1)';
        }, 150);
    }

    /**
     * Détermine le thème actuellement actif
     * @returns {string} 'dark' ou 'light'
     */
    getCurrentTheme() {
        const body = document.body;
        if (body.classList.contains('dark-theme')) {
            return 'dark';
        } else if (body.classList.contains('light-theme')) {
            return 'light';
        } else {
            // Si aucune classe, utiliser les préférences système
            return this.getSystemTheme();
        }
    }

    /**
     * Réinitialise les préférences de thème
     */
    resetTheme() {
        localStorage.removeItem(this.storageKey);
        this.setInitialTheme();
        console.log('Préférences de thème réinitialisées');
    }
}

// Initialiser le gestionnaire de thème quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
});

// Ajouter des styles CSS pour les transitions fluides
const style = document.createElement('style');
style.textContent = `
    .theme-transition * {
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease !important;
    }
`;
document.head.appendChild(style);