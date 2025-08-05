// Enhanced Swiper Configuration with Error Handling
document.addEventListener('DOMContentLoaded', function() {
  try {
    // Initialize loading state
    const swiperContainer = document.querySelector('.watch-slider-contnr');
    if (swiperContainer) {
      swiperContainer.style.opacity = '0';
      swiperContainer.style.transition = 'opacity 0.5s ease';
    }

    // Enhanced Swiper initialization
    const swiper = new Swiper(".watch-slider-contnr", {
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
      centeredSlides: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      grabCursor: true,
      keyboard: {
        enabled: true,
        onlyInViewport: true,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '">' + (index + 1) + '</span>';
        },
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      on: {
        init: function() {
          // Show swiper after initialization
          if (swiperContainer) {
            swiperContainer.style.opacity = '1';
          }
          console.log('Swiper initialized successfully');
        },
        slideChange: function() {
          // Add analytics or tracking here if needed
          console.log('Slide changed to:', this.activeIndex);
        },
        error: function(error) {
          console.error('Swiper error:', error);
        }
      },
      breakpoints: {
        320: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        768: {
          slidesPerView: 1,
          spaceBetween: 15,
        },
        1024: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
      }
    });

    // Add loading animations for cards
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const cardObserver = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          cardObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all cards for scroll animations
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
      cardObserver.observe(card);
    });

    // Add smooth scroll for internal links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Add performance monitoring
    if ('performance' in window) {
      window.addEventListener('load', function() {
        setTimeout(function() {
          const perfData = performance.getEntriesByType('navigation')[0];
          console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
      });
    }

    // Add lazy loading for images
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      });

      const lazyImages = document.querySelectorAll('img[data-src]');
      lazyImages.forEach(img => imageObserver.observe(img));
    }

  } catch (error) {
    console.error('Error initializing application:', error);
    // Fallback: ensure content is still visible even if JS fails
    const swiperContainer = document.querySelector('.watch-slider-contnr');
    if (swiperContainer) {
      swiperContainer.style.opacity = '1';
    }
  }
});

// Add error handling for external resources
window.addEventListener('error', function(e) {
  console.error('Resource loading error:', e.filename, e.message);
});

// Add service worker registration for offline support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('/sw.js')
      .then(function(registration) {
        console.log('SW registered: ', registration);
      })
      .catch(function(registrationError) {
        console.log('SW registration failed: ', registrationError);
      });
  });
}
