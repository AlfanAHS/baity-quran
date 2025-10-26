// Mobile Menu Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  document.getElementById('albinaMobileMenuToggle').addEventListener('click', function() {
    document.querySelector('.albina-header-container').classList.toggle('active');
    document.getElementById('albinaMobileNav').classList.toggle('active');
  });

  // Services Accordion
  const serviceCards = document.querySelectorAll('.albina-service-card');
  
  serviceCards.forEach(card => {
    const header = card.querySelector('.albina-service-header');
    
    header.addEventListener('click', function() {
      // Close all cards first
      serviceCards.forEach(c => {
        if(c !== card) {
          c.classList.remove('active');
          c.querySelector('.albina-service-content').style.maxHeight = '0';
          c.querySelector('.albina-service-content').style.padding = '0 20px';
        }
      });
      
      // Toggle current card
      card.classList.toggle('active');
      const content = card.querySelector('.albina-service-content');
      
      if(card.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + 'px';
        content.style.padding = '0 20px 20px';
      } else {
        content.style.maxHeight = '0';
        content.style.padding = '0 20px';
      }
    });
  });
  
  // Activate first service by default
  if(serviceCards.length > 0) {
    serviceCards[0].classList.add('active');
    serviceCards[0].querySelector('.albina-service-content').style.maxHeight = 
      serviceCards[0].querySelector('.albina-service-content').scrollHeight + 'px';
    serviceCards[0].querySelector('.albina-service-content').style.padding = '0 20px 20px';
  }

  // Testimonial Slider
  const testimonialSwiper = new Swiper('.albina-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      waitForTransition: true,
    },
    speed: 800,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
      renderBullet: function (index, className) {
        return (
          '<span class="' +
          className +
          '" style="width: 12px; height: 12px; background: #ddd; opacity: 1; margin: 0 6px; border-radius: 6px; transition: all 0.3s;"></span>'
        );
      },
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });

  // Hover effects for testimonial cards
  const testimonialCards = document.querySelectorAll('.albina-testimonial-card');
  testimonialCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px)';
      this.style.boxShadow = '0 15px 40px rgba(0,0,0,0.1)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
    });
  });

  // Update copyright year
  document.querySelector('.copyright-year').textContent = new Date().getFullYear();
});