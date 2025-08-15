// Configuration de la galerie
const images = [
    'images/WhatsApp Image 2025-08-07 at 14.51.12 (2).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.12 (3).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.12 (4).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.12 (5).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.13 (1).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.13 (2).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.13 (3).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.13 (4).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.13 (5).jpeg',
    'images/WhatsApp Image 2025-08-07 at 14.51.13.jpeg'
];

// Variables globales
let currentImageIndex = 0;
const mainImage = document.getElementById('mainImage');
const currentIndexSpan = document.getElementById('currentIndex');
const totalImagesSpan = document.getElementById('totalImages');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const thumbnails = document.querySelectorAll('.thumbnail');
const thumbnailsWrapper = document.getElementById('thumbnailsWrapper');

// Initialisation
function initGallery() {
    // Mettre à jour le nombre total d'images
    totalImagesSpan.textContent = images.length;
    
    // Ajouter les événements aux miniatures
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', () => {
            changeImage(index);
        });
        
        // Effet de survol amélioré
        thumbnail.addEventListener('mouseenter', () => {
            if (!thumbnail.classList.contains('active')) {
                thumbnail.style.transform = 'translateY(-8px) scale(1.08)';
            }
        });
        
        thumbnail.addEventListener('mouseleave', () => {
            if (!thumbnail.classList.contains('active')) {
                thumbnail.style.transform = '';
            }
        });
    });
    
    // Ajouter les événements aux boutons de navigation
    prevBtn.addEventListener('click', () => {
        changeImage(currentImageIndex - 1);
    });
    
    nextBtn.addEventListener('click', () => {
        changeImage(currentImageIndex + 1);
    });
    
    // Navigation au clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            changeImage(currentImageIndex - 1);
        } else if (e.key === 'ArrowRight') {
            changeImage(currentImageIndex + 1);
        }
    });
    
    // Initialiser la première image
    updateDisplay();
}

// Fonction pour changer d'image
function changeImage(newIndex) {
    // Gérer la navigation circulaire
    if (newIndex < 0) {
        newIndex = images.length - 1;
    } else if (newIndex >= images.length) {
        newIndex = 0;
    }
    
    currentImageIndex = newIndex;
    updateDisplay();
    scrollToActiveThumbnail();
}

// Mettre à jour l'affichage
function updateDisplay() {
    // Changer l'image principale avec effet de transition
    mainImage.style.opacity = '0';
    
    setTimeout(() => {
        mainImage.src = images[currentImageIndex];
        mainImage.style.opacity = '1';
    }, 150);
    
    // Mettre à jour le compteur
    currentIndexSpan.textContent = currentImageIndex + 1;
    
    // Mettre à jour les miniatures actives
    thumbnails.forEach((thumbnail, index) => {
        if (index === currentImageIndex) {
            thumbnail.classList.add('active');
        } else {
            thumbnail.classList.remove('active');
        }
    });
}

// Faire défiler vers la miniature active
function scrollToActiveThumbnail() {
    const activeThumbnail = thumbnails[currentImageIndex];
    const containerWidth = thumbnailsWrapper.clientWidth;
    const thumbnailWidth = activeThumbnail.offsetWidth + 15; // 15px pour le gap
    const scrollPosition = (activeThumbnail.offsetLeft) - (containerWidth / 2) + (thumbnailWidth / 2);
    
    thumbnailsWrapper.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
    });
}

// Auto-play optionnel (décommenté si souhaité)
function startAutoPlay() {
    setInterval(() => {
        changeImage(currentImageIndex + 1);
    }, 5000); // Change d'image toutes les 5 secondes
}

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', () => {
    scrollToActiveThumbnail();
});

// Gestion du glissement tactile pour mobile
let startX = 0;
let endX = 0;

mainImage.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
});

mainImage.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe vers la gauche - image suivante
            changeImage(currentImageIndex + 1);
        } else {
            // Swipe vers la droite - image précédente
            changeImage(currentImageIndex - 1);
        }
    }
}

// Préchargement des images pour une meilleure performance
function preloadImages() {
    images.forEach((imageSrc) => {
        const img = new Image();
        img.src = imageSrc;
    });
}

// Initialiser la galerie quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    initGallery();
    preloadImages();
    
    // Décommenter la ligne suivante pour activer l'auto-play
    // startAutoPlay();
});

// Gestion des erreurs de chargement d'images
mainImage.addEventListener('error', () => {
    console.error('Erreur de chargement de l\'image:', images[currentImageIndex]);
    // Optionnel: afficher une image par défaut ou passer à l'image suivante
});

// Animation d'entrée pour les miniatures
function animateThumbnails() {
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.style.opacity = '0';
        thumbnail.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            thumbnail.style.transition = 'all 0.5s ease';
            thumbnail.style.opacity = '1';
            thumbnail.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Lancer l'animation des miniatures après le chargement
window.addEventListener('load', () => {
    setTimeout(animateThumbnails, 500);
});