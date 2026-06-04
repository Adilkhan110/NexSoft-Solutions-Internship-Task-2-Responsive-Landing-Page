/* script.js - NexFlow Interactive Functionality & Animations */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Sticky Navigation Scroll Effect ---
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loads scrolled down

  // --- 2. Mobile Hamburger Menu Toggle ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', !expanded);
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      
      // Prevent body scrolling when mobile menu is open
      document.body.style.overflow = !expanded ? 'hidden' : 'auto';
    });

    // Close menu when clicking navigation links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
      });
    });
  }

  // --- 3. Spotlight Card Glow Effect ---
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });

  // --- 4. Interactive Feature Showcase Tabs ---
  const tabButtons = document.querySelectorAll('.showcase-tab');
  const tabPanes = document.querySelectorAll('.showcase-pane');
  const barChartBars = document.querySelectorAll('.bar');

  const triggerBarChartAnimation = () => {
    barChartBars.forEach(bar => {
      // Temporarily drop to 0, then restore height to trigger CSS transition
      const targetHeight = bar.style.height || '0%';
      bar.style.height = '0%';
      setTimeout(() => {
        if (bar.classList.contains('bar-1')) bar.style.height = '60%';
        else if (bar.classList.contains('bar-2')) bar.style.height = '85%';
        else if (bar.classList.contains('bar-3')) bar.style.height = '40%';
        else if (bar.classList.contains('bar-4')) bar.style.height = '100%';
        else if (bar.classList.contains('bar-5')) bar.style.height = '75%';
        else {
          // Fallback if classes not present
          bar.style.height = bar.getAttribute('style').match(/height:\s*(\d+)%/)[0];
        }
      }, 50);
    });
  };

  // Add specific identifier classes to chart bars for programming them
  barChartBars.forEach((bar, index) => {
    bar.classList.add(`bar-${index + 1}`);
  });

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetPaneId = button.getAttribute('data-target');
      
      // Update active button classes
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Update active pane visibility
      tabPanes.forEach(pane => {
        if (pane.id === targetPaneId) {
          pane.classList.add('active');
          if (targetPaneId === 'pane-design') {
            triggerBarChartAnimation();
          }
        } else {
          pane.classList.remove('active');
        }
      });
    });
  });

  // --- 5. Pricing Toggle Logic ---
  const billingSwitch = document.getElementById('billing-switch');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');
  
  const priceBasic = document.getElementById('price-basic');
  const pricePro = document.getElementById('price-pro');
  const priceEnterprise = document.getElementById('price-enterprise');

  // Plan values
  const pricingData = {
    monthly: { basic: '19', pro: '49', enterprise: '149' },
    yearly: { basic: '15', pro: '39', enterprise: '119' }
  };

  if (billingSwitch) {
    billingSwitch.addEventListener('click', () => {
      const isYearly = billingSwitch.classList.toggle('active');
      
      // Update active classes for labels
      if (isYearly) {
        labelMonthly.classList.remove('active');
        labelYearly.classList.add('active');
        updatePrices('yearly');
      } else {
        labelMonthly.classList.add('active');
        labelYearly.classList.remove('active');
        updatePrices('monthly');
      }
    });
  }

  const updatePrices = (planType) => {
    const data = pricingData[planType];
    
    // Smooth transition numbers
    animatePriceChange(priceBasic, data.basic);
    animatePriceChange(pricePro, data.pro);
    animatePriceChange(priceEnterprise, data.enterprise);
  };

  const animatePriceChange = (element, targetValue) => {
    if (!element) return;
    
    // Quick fade out/in animation for premium look
    element.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
    element.style.opacity = '0';
    element.style.transform = 'translateY(-5px)';
    
    setTimeout(() => {
      element.textContent = targetValue;
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }, 150);
  };

  // --- 6. FAQ Accordion Functionality ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question-btn');
    const answer = item.querySelector('.faq-answer');

    if (questionBtn && answer) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQs for clean clean layout
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            otherItem.querySelector('.faq-answer').style.maxHeight = null;
            otherItem.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current FAQ
        item.classList.toggle('active');
        if (!isActive) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
          questionBtn.setAttribute('aria-expanded', 'true');
        } else {
          answer.style.maxHeight = null;
          questionBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  // --- 7. Scroll Reveal Animations (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Trigger animation once
      }
    });
  }, {
    threshold: 0.15, // Trigger when 15% of element is visible
    rootMargin: '0px 0px -50px 0px' // Adjust trigger offset slightly
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- 8. Newsletter Form Submission Simulated Response ---
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = newsletterForm.querySelector('button[type="submit"]');
      const input = newsletterForm.querySelector('.newsletter-input');
      const originalText = submitBtn.innerHTML;

      // Disable inputs during submission simulation
      submitBtn.disabled = true;
      input.disabled = true;
      submitBtn.innerHTML = '<span>Connecting...</span>';

      setTimeout(() => {
        // Change button layout to reflect success
        submitBtn.classList.remove('btn-primary');
        submitBtn.classList.add('btn-secondary');
        submitBtn.style.borderColor = 'rgba(34, 197, 94, 0.4)';
        submitBtn.style.color = '#4ade80';
        submitBtn.innerHTML = '<span>⚡ Access Granted!</span>';
        input.value = '';

        // Reset state after a delay
        setTimeout(() => {
          submitBtn.disabled = false;
          input.disabled = false;
          submitBtn.classList.remove('btn-secondary');
          submitBtn.classList.add('btn-primary');
          submitBtn.style.borderColor = '';
          submitBtn.style.color = '';
          submitBtn.innerHTML = originalText;
        }, 3500);

      }, 1500);
    });
  }
});
