# Documentation - Système de Mode Sombre

## Vue d'ensemble
Ce projet implémente un système complet de basculement entre mode clair et mode sombre avec persistance des préférences utilisateur et détection automatique des préférences système.

## Structure des fichiers
```
SERIE1-PROJETS/9/
├── index.html          # Structure HTML de la page
├── style.css           # Styles CSS avec variables de thème
├── script.js           # Logique JavaScript pour le mode sombre
└── README.md           # Cette documentation
```

## Fonctionnalités principales

### 1. Variables CSS (Custom Properties)
Le système utilise des variables CSS pour définir les couleurs des thèmes :

#### Thème clair (par défaut)
- `--bg-primary`: #ffffff (arrière-plan principal)
- `--bg-secondary`: #f8f9fa (arrière-plan secondaire)
- `--bg-card`: #ffffff (arrière-plan des cartes)
- `--text-primary`: #212529 (texte principal)
- `--text-secondary`: #6c757d (texte secondaire)
- `--accent-color`: #007bff (couleur d'accent)
- `--border-color`: #dee2e6 (couleur des bordures)
- `--shadow`: rgba(0, 0, 0, 0.1) (ombres)

#### Thème sombre
- `--bg-primary`: #1a1a1a (arrière-plan principal sombre)
- `--bg-secondary`: #2d2d2d (arrière-plan secondaire sombre)
- `--bg-card`: #333333 (arrière-plan des cartes sombre)
- `--text-primary`: #ffffff (texte principal clair)
- `--text-secondary`: #b0b0b0 (texte secondaire clair)
- `--accent-color`: #4dabf7 (couleur d'accent adaptée)
- `--border-color`: #404040 (couleur des bordures sombre)
- `--shadow`: rgba(0, 0, 0, 0.3) (ombres plus prononcées)

### 2. Détection des préférences système
Le système utilise `prefers-color-scheme` pour détecter automatiquement les préférences de l'utilisateur :

```css
@media (prefers-color-scheme: dark) {
    :root:not(.light-theme) {
        /* Variables du thème sombre */
    }
}
```

### 3. Persistance avec localStorage
Les préférences utilisateur sont sauvegardées dans le navigateur :
- Clé de stockage : `preferred-theme`
- Valeurs possibles : `'dark'` ou `'light'`
- Priorité : Préférence sauvegardée > Préférence système

### 4. Classe ThemeManager (JavaScript)
Une classe complète gère toute la logique du thème :

#### Méthodes principales :
- `init()` : Initialise le gestionnaire
- `setInitialTheme()` : Définit le thème au chargement
- `toggleTheme()` : Bascule entre les thèmes
- `applyTheme(theme)` : Applique un thème spécifique
- `saveTheme(theme)` : Sauvegarde dans localStorage
- `getSavedTheme()` : Récupère le thème sauvegardé
- `getSystemTheme()` : Détecte les préférences système
- `watchSystemTheme()` : Écoute les changements système

## Logique de fonctionnement

### 1. Initialisation
1. Le script se charge après le DOM
2. Vérifie s'il y a un thème sauvegardé
3. Si oui, l'applique
4. Sinon, utilise les préférences système
5. Configure les écouteurs d'événements

### 2. Basculement manuel
1. L'utilisateur clique sur le bouton
2. Le thème actuel est détecté
3. Le thème opposé est appliqué
4. La préférence est sauvegardée
5. L'interface est mise à jour

### 3. Changement système
1. Le système détecte un changement de préférence
2. Si aucun thème n'est explicitement sauvegardé
3. Le nouveau thème système est appliqué automatiquement

## Accessibilité
- Bouton avec `aria-label` descriptif
- Transitions fluides pour réduire la fatigue oculaire
- Contrastes respectant les standards WCAG
- Support clavier complet

## Responsive Design
- Grid CSS adaptatif
- Breakpoints pour mobile
- Interface optimisée pour tous les écrans

## Transitions et animations
- Transitions CSS de 0.3s pour tous les changements
- Animation du bouton au clic
- Classe temporaire `.theme-transition` pour les transitions fluides

## Utilisation

### Basculement manuel
Cliquez sur le bouton 🌙/🌞 dans la navigation pour basculer entre les thèmes.

### Réinitialisation
Pour réinitialiser les préférences (développement) :
```javascript
window.themeManager.resetTheme();
```

### Vérification du thème actuel
```javascript
const currentTheme = window.themeManager.getCurrentTheme();
console.log(currentTheme); // 'dark' ou 'light'
```

## Compatibilité navigateurs
- Chrome/Edge : Support complet
- Firefox : Support complet
- Safari : Support complet
- IE11 : Support partiel (pas de variables CSS)

## Améliorations possibles
1. Animation de transition plus sophistiquée
2. Plus de variantes de thèmes (sépia, contraste élevé)
3. Synchronisation entre onglets
4. API pour développeurs tiers
5. Thèmes personnalisés par l'utilisateur

## Dépannage

### Le thème ne se sauvegarde pas
Vérifiez que localStorage est activé dans le navigateur.

### Les transitions sont saccadées
Assurez-vous que `transition: var(--transition)` est appliqué aux éléments concernés.

### Le thème système n'est pas détecté
Vérifiez le support de `matchMedia` dans le navigateur.