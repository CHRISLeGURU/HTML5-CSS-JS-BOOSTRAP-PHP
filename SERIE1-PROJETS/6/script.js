// New Gallery JavaScript

// Initialize new gallery functionality
function initNewGGallery() {
  // Gallery carousel
  initNewGGalleryCarousel();
  
  // Lightbox for gallery items
  initNewGLightbox();
}

// Gallery carousel functionality
function initNewGGalleryCarousel() {
  const carousel = document.querySelector('.newG-container-slides');
  const slides = document.querySelectorAll('.newG-slide');
  const dotsContainer = document.querySelector('.newG-dots');
  const prevBtn = document.querySelector('.newG-prev');
  const nextBtn = document.querySelector('.newG-next');
  
  if (!carousel || !slides.length) return;
  
  let currentSlide = 0;
  let autoplayInterval;
  
  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = `newG-dot${index === 0 ? ' active' : ''}`;
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
  
  const dots = document.querySelectorAll('.newG-dot');
  
  function updateSlidePosition() {
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update dots
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }
  
  function goToSlide(index) {
    currentSlide = index;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    if (currentSlide >= slides.length) currentSlide = 0;
    updateSlidePosition();
    resetAutoplay();
  }
  
  function nextSlide() {
    goToSlide(currentSlide + 1);
  }
  
  function prevSlide() {
    goToSlide(currentSlide - 1);
  }
  
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 4000);
  }
  
  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }
  
  // Event listeners
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
  // Pause autoplay on hover
  const galleryCarousel = document.querySelector('.newG-carousel');
  if (galleryCarousel) {
    galleryCarousel.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    galleryCarousel.addEventListener('mouseleave', startAutoplay);
  }
  
  // Touch events for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  carousel.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  });
  
  carousel.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].clientX;
    handleSwipe();
  });
  
  function handleSwipe() {
    const swipeDistance = touchEndX - touchStartX;
    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance > 0) {
        prevSlide();
      } else {
        nextSlide();
      }
    }
  }
  
  // Initialize
  updateSlidePosition();
  startAutoplay();
}

// Lightbox functionality for gallery images
function initNewGLightbox() {
  const galleryItems = document.querySelectorAll('.newG-item, .newG-slide');
  
  if (!galleryItems.length) return;
  
  // Create lightbox elements
  const lightbox = document.createElement('div');
  lightbox.className = 'newG-lightbox';
  
  const lightboxContent = document.createElement('div');
  lightboxContent.className = 'newG-lightbox-content';
  
  const lightboxImg = document.createElement('img');
  lightboxImg.className = 'newG-lightbox-img';
  
  const lightboxClose = document.createElement('span');
  lightboxClose.className = 'newG-lightbox-close';
  lightboxClose.innerHTML = '&times;';
  
  const lightboxCaption = document.createElement('div');
  lightboxCaption.className = 'newG-lightbox-caption';
  
  // Append elements
  lightboxContent.appendChild(lightboxImg);
  lightboxContent.appendChild(lightboxClose);
  lightboxContent.appendChild(lightboxCaption);
  lightbox.appendChild(lightboxContent);
  document.body.appendChild(lightbox);
  
  // Add click event to gallery items
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const overlay = item.querySelector('.newG-overlay, .newG-item-overlay');
      
      lightboxImg.src = img.src;
      if (overlay) {
        const title = overlay.querySelector('h3, h4');
        const description = overlay.querySelector('p');
        lightboxCaption.innerHTML = `
          ${title ? `<h3>${title.textContent}</h3>` : ''}
          ${description ? `<p>${description.textContent}</p>` : ''}
        `;
      }
      lightbox.classList.add('active');
      
      // Prevent scrolling when lightbox is open
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Close lightbox when clicking close button or outside
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Close lightbox with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
  
  // Close lightbox function
  function closeLightbox() {
    lightbox.classList.remove('active');
    
    // Re-enable scrolling
    document.body.style.overflow = '';
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initNewGGallery();
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initNewGGallery };
}