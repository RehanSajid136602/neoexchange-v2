/**
 * EARTH'S CORE EXPLORER - COMPREHENSIVE JAVASCRIPT
 * Handles all interactive functionality, animations, and accessibility features
 */

// ============================================
// PERFORMANCE AND ACCESSIBILITY UTILITIES
// ============================================

const Performance = {
  // Check for reduced motion preference
  prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  
  // Throttle function for performance
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Debounce function for performance
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Check if element is in viewport
  isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }
};

const Accessibility = {
  // Announce message to screen readers
  announce(message, priority = 'polite') {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', priority);
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  },

  // Focus management
  focusElement(element) {
    if (element && typeof element.focus === 'function') {
      element.focus();
    }
  },

  // Trap focus in modal or container
  trapFocus(container) {
    const focusableElements = container.querySelectorAll(
      'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    container.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            lastFocusable.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            firstFocusable.focus();
            e.preventDefault();
          }
        }
      }
    });
  }
};

// ============================================
// NAVIGATION CONTROLLER
// ============================================

class NavigationController {
  constructor() {
    this.nav = document.querySelector('.nav');
    this.navToggle = document.querySelector('.nav-toggle');
    this.navMenu = document.querySelector('.nav-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.contrastToggle = document.querySelector('.contrast-toggle');
    this.isMenuOpen = false;
    
    this.init();
  }

  init() {
    this.bindEvents();
    this.setupSmoothScrolling();
    this.setupHighContrastToggle();
    this.updateActiveNavLink();
  }

  bindEvents() {
    // Mobile menu toggle
    if (this.navToggle) {
      this.navToggle.addEventListener('click', () => this.toggleMobileMenu());
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (this.isMenuOpen && !this.nav.contains(e.target)) {
        this.closeMobileMenu();
      }
    });

    // Keyboard navigation for mobile menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isMenuOpen) {
        this.closeMobileMenu();
        Accessibility.focusElement(this.navToggle);
      }
    });

    // Scroll event for active nav link updates
    window.addEventListener('scroll', Performance.throttle(() => {
      this.updateActiveNavLink();
    }, 100));
  }

  toggleMobileMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    
    if (this.isMenuOpen) {
      this.openMobileMenu();
    } else {
      this.closeMobileMenu();
    }
  }

  openMobileMenu() {
    this.navMenu.classList.add('active');
    this.navToggle.setAttribute('aria-expanded', 'true');
    this.isMenuOpen = true;
    
    // Trap focus in mobile menu
    Accessibility.trapFocus(this.navMenu);
    
    // Focus first menu item
    const firstMenuItem = this.navMenu.querySelector('.nav-link');
    Accessibility.focusElement(firstMenuItem);
    
    Accessibility.announce('Navigation menu opened', 'assertive');
  }

  closeMobileMenu() {
    this.navMenu.classList.remove('active');
    this.navToggle.setAttribute('aria-expanded', 'false');
    this.isMenuOpen = false;
    Accessibility.announce('Navigation menu closed', 'polite');
  }

  setupSmoothScrolling() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
          e.preventDefault();
          this.smoothScrollTo(href);
          this.closeMobileMenu();
        }
      });
    });
  }

  smoothScrollTo(targetId) {
    const target = document.querySelector(targetId);
    if (target) {
      const headerHeight = this.nav.offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: Performance.prefersReducedMotion ? 'auto' : 'smooth'
      });
      
      // Focus target for accessibility
      setTimeout(() => {
        target.setAttribute('tabindex', '-1');
        Accessibility.focusElement(target);
        target.removeAttribute('tabindex');
      }, 500);
    }
  }

  updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const headerHeight = this.nav.offsetHeight;
    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 100;
      const sectionHeight = section.offsetHeight;
      
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    this.navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  setupHighContrastToggle() {
    if (this.contrastToggle) {
      this.contrastToggle.addEventListener('click', () => this.toggleHighContrast());
      
      // Check for saved preference
      const savedContrast = localStorage.getItem('high-contrast');
      if (savedContrast === 'true') {
        this.enableHighContrast();
      }
    }
  }

  toggleHighContrast() {
    const isHighContrast = document.documentElement.getAttribute('data-contrast') === 'high';
    
    if (isHighContrast) {
      this.disableHighContrast();
    } else {
      this.enableHighContrast();
    }
  }

  enableHighContrast() {
    document.documentElement.setAttribute('data-contrast', 'high');
    localStorage.setItem('high-contrast', 'true');
    Accessibility.announce('High contrast mode enabled', 'assertive');
  }

  disableHighContrast() {
    document.documentElement.removeAttribute('data-contrast');
    localStorage.setItem('high-contrast', 'false');
    Accessibility.announce('High contrast mode disabled', 'polite');
  }
}

// ============================================
// HERO ANIMATIONS CONTROLLER
// ============================================

class HeroAnimationsController {
  constructor() {
    this.hero = document.querySelector('.hero');
    this.heroBackground = document.querySelector('.hero-background');
    this.coreGlow = document.querySelector('.core-glow');
    this.earthLayers = document.querySelectorAll('.layer');
    
    this.init();
  }

  init() {
    if (!Performance.prefersReducedMotion) {
      this.setupParallax();
      this.setupCoreGlowAnimation();
      this.animateOnLoad();
    }
  }

  setupParallax() {
    const parallaxElements = [
      { element: this.heroBackground, speed: 0.3 },
      { element: this.coreGlow, speed: 0.6 }
    ];

    const parallaxUpdate = Performance.throttle(() => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;

      parallaxElements.forEach(({ element, speed }) => {
        if (element) {
          element.style.transform = `translateY(${scrolled * speed}px)`;
        }
      });
    }, 16);

    window.addEventListener('scroll', parallaxUpdate);
  }

  setupCoreGlowAnimation() {
    if (!this.coreGlow) return;

    let animationId;
    let startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = (elapsed % 4000) / 4000; // 4 second cycle

      // Pulsing glow effect
      const intensity = 0.5 + 0.3 * Math.sin(progress * Math.PI * 2);
      this.coreGlow.style.opacity = intensity;

      animationId = requestAnimationFrame(animate);
    };

    animate();
  }

  animateOnLoad() {
    // Staggered animation for earth layers
    this.earthLayers.forEach((layer, index) => {
      layer.style.opacity = '0';
      layer.style.transform = 'scale(0.8)';
      
      setTimeout(() => {
        layer.style.transition = 'all 1s ease-out';
        layer.style.opacity = '1';
        layer.style.transform = 'scale(1)';
      }, index * 200 + 500);
    });
  }
}

// ============================================
// CORE LAYER EXPLORER CONTROLLER
// ============================================

class CoreLayerExplorerController {
  constructor() {
    this.coreLayers = document.querySelectorAll('.core-layer');
    this.infoCards = document.querySelectorAll('.info-card');
    this.currentLayer = null;
    
    this.init();
  }

  init() {
    this.bindCoreLayerEvents();
    this.bindInfoCardEvents();
  }

  bindCoreLayerEvents() {
    this.coreLayers.forEach(layer => {
      // Mouse events
      layer.addEventListener('mouseenter', () => this.showLayerInfo(layer));
      layer.addEventListener('mouseleave', () => this.hideLayerInfo());
      
      // Keyboard events
      layer.addEventListener('focus', () => this.showLayerInfo(layer));
      layer.addEventListener('blur', () => this.hideLayerInfo());
      
      // Click events for mobile
      layer.addEventListener('click', () => this.showLayerInfo(layer));
    });
  }

  bindInfoCardEvents() {
    this.infoCards.forEach(card => {
      card.addEventListener('click', () => this.highlightCorrespondingLayer(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.highlightCorrespondingLayer(card);
        }
      });
    });
  }

  showLayerInfo(layer) {
    const layerName = layer.querySelector('.layer-label').textContent;
    const layerDetails = layer.querySelector('.layer-details').textContent;
    
    // Update info cards to show corresponding information
    this.infoCards.forEach(card => {
      const cardTitle = card.querySelector('.card-title').textContent;
      if (cardTitle === layerName) {
        card.style.transform = 'scale(1.02)';
        card.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
      } else {
        card.style.transform = '';
        card.style.boxShadow = '';
      }
    });
    
    this.currentLayer = layer;
    Accessibility.announce(`${layerName}: ${layerDetails}`, 'polite');
  }

  hideLayerInfo() {
    this.infoCards.forEach(card => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
    this.currentLayer = null;
  }

  highlightCorrespondingLayer(card) {
    const cardTitle = card.querySelector('.card-title').textContent;
    
    this.coreLayers.forEach(layer => {
      const layerName = layer.querySelector('.layer-label').textContent;
      if (layerName === cardTitle) {
        layer.focus();
        this.showLayerInfo(layer);
      }
    });
  }
}

// ============================================
// DATA VISUALIZATION CONTROLLER
// ============================================

class DataVisualizationController {
  constructor() {
    this.temperatureGauge = document.querySelector('.temperature-gauge');
    this.pressureGauge = document.querySelector('.pressure-gauge');
    this.depthSlider = document.getElementById('depth-slider');
    this.currentLayerElement = document.getElementById('current-layer');
    this.currentDepthElement = document.getElementById('current-depth');
    this.layerTempElement = document.getElementById('layer-temp');
    this.layerPressureElement = document.getElementById('layer-pressure');
    this.layerDensityElement = document.getElementById('layer-density');
    this.layerStateElement = document.getElementById('layer-state');
    
    // Earth layer data
    this.layerData = [
      {
        name: 'Surface',
        depth: 0,
        temp: 15,
        pressure: 0.1,
        density: 2.7,
        state: 'Solid',
        description: 'Solid rock and soil'
      },
      {
        name: 'Crust',
        depth: 35,
        temp: 1000,
        pressure: 1,
        density: 3.0,
        state: 'Solid',
        description: 'Solid rock layer'
      },
      {
        name: 'Upper Mantle',
        depth: 660,
        temp: 2000,
        pressure: 25,
        density: 4.5,
        state: 'Solid',
        description: 'Dense silicate rocks'
      },
      {
        name: 'Lower Mantle',
        depth: 2890,
        temp: 3000,
        pressure: 90,
        density: 5.5,
        state: 'Solid',
        description: 'Very dense silicate rocks'
      },
      {
        name: 'Outer Core',
        depth: 5150,
        temp: 5000,
        pressure: 135,
        density: 10.0,
        state: 'Liquid',
        description: 'Liquid iron-nickel'
      },
      {
        name: 'Inner Core',
        depth: 6371,
        temp: 5200,
        pressure: 360,
        density: 13.0,
        state: 'Solid',
        description: 'Solid iron-nickel sphere'
      }
    ];
    
    this.init();
  }

  init() {
    this.setupGauges();
    this.setupDepthExplorer();
    this.animateGauges();
  }

  setupGauges() {
    // Animate temperature gauge
    const tempFill = this.temperatureGauge?.querySelector('.temperature-fill');
    const pressureFill = this.pressureGauge?.querySelector('.pressure-fill');
    
    if (tempFill) {
      const targetTemp = 5200; // Inner core temperature
      const maxTemp = 6000;
      const percentage = (targetTemp / maxTemp) * 100;
      tempFill.style.width = `${percentage}%`;
    }
    
    if (pressureFill) {
      const targetPressure = 360; // Inner core pressure in GPa
      const maxPressure = 400;
      const percentage = (targetPressure / maxPressure) * 100;
      pressureFill.style.width = `${percentage}%`;
    }
  }

  setupDepthExplorer() {
    if (!this.depthSlider) return;
    
    this.depthSlider.addEventListener('input', (e) => {
      const depth = parseInt(e.target.value);
      this.updateDepthExplorer(depth);
    });
    
    // Initialize with surface
    this.updateDepthExplorer(0);
  }

  updateDepthExplorer(depth) {
    const layerInfo = this.getLayerInfoAtDepth(depth);
    
    if (layerInfo) {
      this.updateCurrentLayerDisplay(layerInfo);
      this.updateLayerInfo(layerInfo);
      this.updateCurrentDepthDisplay(depth);
      
      Accessibility.announce(
        `Depth ${depth} kilometers: ${layerInfo.name}, temperature ${layerInfo.temp} degrees Celsius, pressure ${layerInfo.pressure} gigapascals, state ${layerInfo.state}`,
        'polite'
      );
    }
  }

  getLayerInfoAtDepth(depth) {
    for (let i = this.layerData.length - 1; i >= 0; i--) {
      if (depth >= this.layerData[i].depth) {
        return this.layerData[i];
      }
    }
    return this.layerData[0]; // Surface
  }

  updateCurrentLayerDisplay(layerInfo) {
    if (!this.currentLayerElement) return;
    
    const nameElement = this.currentLayerElement.querySelector('.layer-name');
    const infoElement = this.currentLayerElement.querySelector('.layer-info');
    
    if (nameElement) nameElement.textContent = layerInfo.name;
    if (infoElement) infoElement.textContent = layerInfo.description;
    
    // Update color based on layer
    const colors = {
      'Surface': 'linear-gradient(135deg, #6B8E6B, #556B2F)',
      'Crust': 'linear-gradient(135deg, #6B8E6B, #556B2F)',
      'Upper Mantle': 'linear-gradient(135deg, #DAA520, #B8860B)',
      'Lower Mantle': 'linear-gradient(135deg, #B8860B, #8B7355)',
      'Outer Core': 'linear-gradient(135deg, #FF6A00, #FF4500)',
      'Inner Core': 'linear-gradient(135deg, #8B0000, #A00000)'
    };
    
    this.currentLayerElement.style.background = colors[layerInfo.name] || colors['Surface'];
  }

  updateLayerInfo(layerInfo) {
    if (this.layerTempElement) {
      this.layerTempElement.textContent = `${layerInfo.temp}°C`;
    }
    if (this.layerPressureElement) {
      this.layerPressureElement.textContent = `${layerInfo.pressure} GPa`;
    }
    if (this.layerDensityElement) {
      this.layerDensityElement.textContent = `${layerInfo.density} g/cm³`;
    }
    if (this.layerStateElement) {
      this.layerStateElement.textContent = layerInfo.state;
    }
  }

  updateCurrentDepthDisplay(depth) {
    if (!this.currentDepthElement) return;
    
    this.currentDepthElement.textContent = depth.toLocaleString();
    
    const description = document.getElementById('depth-description');
    if (description) {
      const layerInfo = this.getLayerInfoAtDepth(depth);
      description.innerHTML = `Current depth: <span id="current-depth">${depth.toLocaleString()}</span> km (${layerInfo.name})`;
    }
  }

  animateGauges() {
    // Staggered animation for gauges
    setTimeout(() => {
      this.temperatureGauge?.classList.add('animated');
    }, 1000);
    
    setTimeout(() => {
      this.pressureGauge?.classList.add('animated');
    }, 1500);
  }
}

// ============================================
// CONTACT FORM CONTROLLER
// ============================================

class ContactFormController {
  constructor() {
    this.form = document.getElementById('contact-form');
    this.submitButton = this.form?.querySelector('.submit-button');
    this.formStatus = document.getElementById('form-status');
    
    this.validationRules = {
      name: {
        required: true,
        minLength: 2,
        pattern: /^[a-zA-Z\s]+$/,
        message: 'Name must contain only letters and spaces'
      },
      email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Please enter a valid email address'
      },
      subject: {
        required: true,
        message: 'Please select a subject'
      },
      message: {
        required: true,
        minLength: 10,
        message: 'Message must be at least 10 characters long'
      },
      consent: {
        required: true,
        message: 'You must consent to data storage'
      }
    };
    
    this.init();
  }

  init() {
    if (!this.form) return;
    
    this.bindEvents();
    this.setupRealTimeValidation();
  }

  bindEvents() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    
    // Real-time validation on blur
    const inputs = this.form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
    });
  }

  setupRealTimeValidation() {
    const inputs = this.form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', Performance.deounce(() => {
        this.validateField(input);
      }, 300));
    });
  }

  validateField(field) {
    const fieldName = field.name;
    const value = field.type === 'checkbox' ? field.checked : field.value.trim();
    const rule = this.validationRules[fieldName];
    
    if (!rule) return true;
    
    let isValid = true;
    let errorMessage = '';
    
    // Required check
    if (rule.required && (!value || (field.type === 'checkbox' && !value))) {
      isValid = false;
      errorMessage = `${this.getFieldLabel(field)} is required`;
    }
    
    // Pattern validation
    if (isValid && rule.pattern && value) {
      if (!rule.pattern.test(value)) {
        isValid = false;
        errorMessage = rule.message;
      }
    }
    
    // Min length validation
    if (isValid && rule.minLength && value && value.length < rule.minLength) {
      isValid = false;
      errorMessage = `${this.getFieldLabel(field)} must be at least ${rule.minLength} characters`;
    }
    
    // Display error
    this.displayFieldError(field, isValid ? '' : errorMessage);
    
    return isValid;
  }

  getFieldLabel(field) {
    const label = this.form.querySelector(`label[for="${field.id}"]`);
    return label ? label.textContent.replace('*', '').trim() : field.name;
  }

  displayFieldError(field, message) {
    const errorElement = document.getElementById(`${field.name}-error`);
    
    if (errorElement) {
      errorElement.textContent = message;
      
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', `${field.name}-error`);
      } else {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      }
    }
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const inputs = this.form.querySelectorAll('input, select, textarea');
    let isFormValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });
    
    if (!isFormValid) {
      this.showFormStatus('Please fix the errors above', 'error');
      Accessibility.announce('Form submission failed. Please check the errors.', 'assertive');
      return;
    }
    
    // Show loading state
    this.setLoadingState(true);
    
    try {
      // Simulate form submission (replace with actual API call)
      await this.submitForm();
      
      this.showFormStatus('Thank you! Your message has been sent successfully.', 'success');
      this.form.reset();
      Accessibility.announce('Form submitted successfully!', 'assertive');
      
    } catch (error) {
      this.showFormStatus('Sorry, there was an error sending your message. Please try again.', 'error');
      Accessibility.announce('Form submission failed. Please try again.', 'assertive');
      console.error('Form submission error:', error);
    } finally {
      this.setLoadingState(false);
    }
  }

  async submitForm() {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });
  }

  setLoadingState(loading) {
    if (this.submitButton) {
      if (loading) {
        this.submitButton.classList.add('loading');
        this.submitButton.disabled = true;
      } else {
        this.submitButton.classList.remove('loading');
        this.submitButton.disabled = false;
      }
    }
  }

  showFormStatus(message, type) {
    if (this.formStatus) {
      this.formStatus.textContent = message;
      this.formStatus.className = `form-status ${type}`;
    }
  }
}

// ============================================
// TIMELINE ANIMATION CONTROLLER
// ============================================

class TimelineController {
  constructor() {
    this.timelineItems = document.querySelectorAll('.timeline-item');
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    this.init();
  }

  init() {
    if (!Performance.prefersReducedMotion) {
      this.setupScrollAnimations();
    }
  }

  setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateTimelineItem(entry.target);
        }
      });
    }, this.observerOptions);
    
    this.timelineItems.forEach(item => {
      observer.observe(item);
    });
  }

  animateTimelineItem(item) {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'all 0.6s ease-out';
    
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, 100);
  }
}

// ============================================
// SCROLL ANIMATIONS CONTROLLER
// ============================================

class ScrollAnimationsController {
  constructor() {
    this.sections = document.querySelectorAll('.section');
    this.cards = document.querySelectorAll('.info-card, .significance-card');
    
    this.init();
  }

  init() {
    if (!Performance.prefersReducedMotion) {
      this.setupScrollAnimations();
    }
  }

  setupScrollAnimations() {
    // Animate sections on scroll
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
        }
      });
    }, { threshold: 0.1 });
    
    this.sections.forEach(section => {
      section.classList.add('section-hidden');
      sectionObserver.observe(section);
    });
    
    // Animate cards with stagger
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCards(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    this.cards.forEach(card => {
      card.classList.add('card-hidden');
      cardObserver.observe(card);
    });
  }

  animateCards(container) {
    const cards = container.querySelectorAll('.info-card, .significance-card');
    
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.remove('card-hidden');
        card.classList.add('card-visible');
      }, index * 100);
    });
  }
}

// ============================================
// PERFORMANCE MONITORING
// ============================================

class PerformanceMonitor {
  constructor() {
    this.metrics = {
      loadTime: 0,
      scrollEvents: 0,
      animationFrames: 0
    };
    
    this.init();
  }

  init() {
    this.measureLoadTime();
    this.monitorScrollEvents();
    this.optimizeForPerformance();
  }

  measureLoadTime() {
    window.addEventListener('load', () => {
      this.metrics.loadTime = performance.now();
      console.log(`Page loaded in ${Math.round(this.metrics.loadTime)}ms`);
    });
  }

  monitorScrollEvents() {
    let scrollTimeout;
    window.addEventListener('scroll', () => {
      this.metrics.scrollEvents++;
      
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (this.metrics.scrollEvents > 50) {
          console.warn('High scroll event frequency detected');
        }
        this.metrics.scrollEvents = 0;
      }, 1000);
    });
  }

  optimizeForPerformance() {
    // Defer non-critical animations
    setTimeout(() => {
      this.initializeSecondaryAnimations();
    }, 1000);
  }

  initializeSecondaryAnimations() {
    // Initialize any secondary animations that aren't critical
    const decorativeElements = document.querySelectorAll('.decorative-animation');
    decorativeElements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add('animate');
      }, index * 200);
    });
  }
}

// ============================================
// GLOBAL UTILITY FUNCTIONS
// ============================================

// Smooth scroll to section function (called from HTML)
function scrollToSection(sectionId) {
  const target = document.querySelector(`#${sectionId}`);
  if (target) {
    const header = document.querySelector('.header');
    const headerHeight = header ? header.offsetHeight : 70;
    const targetPosition = target.offsetTop - headerHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: Performance.prefersReducedMotion ? 'auto' : 'smooth'
    });
  }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all controllers
  new NavigationController();
  new HeroAnimationsController();
  new CoreLayerExplorerController();
  new DataVisualizationController();
  new ContactFormController();
  new TimelineController();
  new ScrollAnimationsController();
  new PerformanceMonitor();
  
  // Add loading animation
  document.body.classList.add('loaded');
  
  // Announce page load to screen readers
  Accessibility.announce('Earth\'s Core Explorer page loaded successfully', 'polite');
});

// Handle visibility change for performance
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when page is hidden
    document.body.classList.add('page-hidden');
  } else {
    // Resume animations when page is visible
    document.body.classList.remove('page-hidden');
  }
});

// Error handling
window.addEventListener('error', (e) => {
  console.error('JavaScript error:', e.error);
  Accessibility.announce('A technical error occurred. Please refresh the page if you experience issues.', 'assertive');
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
  e.preventDefault();
});

// Export for testing purposes
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    NavigationController,
    DataVisualizationController,
    ContactFormController,
    Performance,
    Accessibility
  };
}