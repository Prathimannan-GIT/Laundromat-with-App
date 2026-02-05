// ===== LAUNDROMAT APP - PREMIUM LAUNDRY SERVICE =====
// Design quality should be strong enough to be sold as a premium UI kit

// ===== MOBILE MENU =====
class MobileMenu {
  constructor() {
    this.toggle = document.querySelector('.mobile-menu-toggle');
    this.menu = document.querySelector('.mobile-menu');
    this.overlay = document.querySelector('.mobile-menu-overlay');
    this.isOpen = false;
    
    this.init();
  }
  
  init() {
    if (this.toggle) {
      this.toggle.addEventListener('click', () => this.toggleMenu());
    }
    
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.closeMenu());
    }
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.closeMenu();
      }
    });
    
    // Prevent body scroll when menu is open
    this.updateBodyScroll();
  }
  
  toggleMenu() {
    this.isOpen ? this.closeMenu() : this.openMenu();
  }
  
  openMenu() {
    this.isOpen = true;
    this.menu.classList.add('active');
    this.overlay.classList.add('active');
    this.toggle.classList.add('active');
    this.updateBodyScroll();
  }
  
  closeMenu() {
    this.isOpen = false;
    this.menu.classList.remove('active');
    this.overlay.classList.remove('active');
    this.toggle.classList.remove('active');
    this.updateBodyScroll();
  }
  
  updateBodyScroll() {
    document.body.style.overflow = this.isOpen ? 'hidden' : '';
  }
}

// ===== SMOOTH SCROLL =====
class SmoothScroll {
  constructor() {
    this.init();
  }
  
  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// ===== HEADER SCROLL EFFECT =====
class HeaderScroll {
  constructor() {
    this.header = document.querySelector('.header');
    this.lastScrollY = window.scrollY;
    this.ticking = false;
    
    this.init();
  }
  
  init() {
    if (this.header) {
      window.addEventListener('scroll', () => this.onScroll());
    }
  }
  
  onScroll() {
    if (!this.ticking) {
      requestAnimationFrame(() => this.updateHeader());
      this.ticking = true;
    }
  }
  
  updateHeader() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
      this.header.style.background = 'rgba(255, 255, 255, 0.98)';
      this.header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    } else {
      this.header.style.background = 'rgba(255, 255, 255, 0.95)';
      this.header.style.boxShadow = 'none';
    }
    
    this.lastScrollY = currentScrollY;
    this.ticking = false;
  }
}

// ===== FORM VALIDATION =====
class FormValidation {
  constructor(form) {
    this.form = form;
    this.init();
  }
  
  init() {
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
      
      // Real-time validation
      this.form.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
        field.addEventListener('input', () => this.clearError(field));
      });
    }
  }
  
  handleSubmit(e) {
    e.preventDefault();
    
    if (this.validateForm()) {
      this.submitForm();
    }
  }
  
  validateForm() {
    let isValid = true;
    this.form.querySelectorAll('input, textarea').forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    return isValid;
  }
  
  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const isRequired = field.hasAttribute('required');
    
    // Clear previous errors
    this.clearError(field);
    
    // Required validation
    if (isRequired && !value) {
      this.showError(field, 'This field is required');
      return false;
    }
    
    // Email validation
    if (type === 'email' && value && !this.isValidEmail(value)) {
      this.showError(field, 'Please enter a valid email address');
      return false;
    }
    
    // Phone validation
    if (type === 'tel' && value && !this.isValidPhone(value)) {
      this.showError(field, 'Please enter a valid phone number');
      return false;
    }
    
    return true;
  }
  
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  isValidPhone(phone) {
    return /^[\d\s\-\+\(\)]+$/.test(phone) && phone.replace(/\D/g, '').length >= 10;
  }
  
  showError(field, message) {
    field.classList.add('error');
    
    let errorElement = field.parentNode.querySelector('.error-message');
    if (!errorElement) {
      errorElement = document.createElement('span');
      errorElement.className = 'error-message';
      field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
  }
  
  clearError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
      errorElement.remove();
    }
  }
  
  submitForm() {
    // Show loading state
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
      submitBtn.textContent = 'Success!';
      submitBtn.classList.add('success');
      
      // Reset form
      setTimeout(() => {
        this.form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.remove('success');
      }, 2000);
    }, 1500);
  }
}

// ===== ANIMATION ON SCROLL =====
class ScrollAnimations {
  constructor() {
    this.elements = document.querySelectorAll('.animate-fade-in');
    this.observer = null;
    this.init();
  }
  
  init() {
    if (this.elements.length > 0) {
      this.observer = new IntersectionObserver(
        (entries) => this.handleIntersection(entries),
        { threshold: 0.1 }
      );
      
      this.elements.forEach(element => {
        this.observer.observe(element);
      });
    }
  }
  
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }
}

// ===== TAB FUNCTIONALITY =====
class Tabs {
  constructor(container) {
    this.container = container;
    this.tabs = container.querySelectorAll('[data-tab]');
    this.panels = container.querySelectorAll('[data-panel]');
    this.init();
  }
  
  init() {
    this.tabs.forEach(tab => {
      tab.addEventListener('click', () => this.switchTab(tab));
    });
  }
  
  switchTab(activeTab) {
    const targetPanel = activeTab.dataset.tab;
    
    // Update tabs
    this.tabs.forEach(tab => {
      tab.classList.remove('active');
      tab.setAttribute('aria-selected', 'false');
    });
    activeTab.classList.add('active');
    activeTab.setAttribute('aria-selected', 'true');
    
    // Update panels
    this.panels.forEach(panel => {
      if (panel.dataset.panel === targetPanel) {
        panel.classList.add('active');
        panel.setAttribute('aria-hidden', 'false');
      } else {
        panel.classList.remove('active');
        panel.setAttribute('aria-hidden', 'true');
      }
    });
  }
}

// ===== MODAL FUNCTIONALITY =====
class Modal {
  constructor(trigger) {
    this.trigger = trigger;
    this.modal = document.querySelector(trigger.dataset.modal);
    this.closeBtn = this.modal?.querySelector('.modal-close');
    this.isOpen = false;
    this.init();
  }
  
  init() {
    if (this.trigger && this.modal) {
      this.trigger.addEventListener('click', () => this.open());
      
      if (this.closeBtn) {
        this.closeBtn.addEventListener('click', () => this.close());
      }
      
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.close();
        }
      });
      
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isOpen) {
          this.close();
        }
      });
    }
  }
  
  open() {
    this.isOpen = true;
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  close() {
    this.isOpen = false;
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize components
  new MobileMenu();
  new SmoothScroll();
  new HeaderScroll();
  new ScrollAnimations();
  
  // Initialize forms
  document.querySelectorAll('form').forEach(form => {
    new FormValidation(form);
  });
  
  // Initialize tabs
  document.querySelectorAll('[data-tabs]').forEach(container => {
    new Tabs(container);
  });
  
  // Initialize modals
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    new Modal(trigger);
  });
});

// ===== UTILITY FUNCTIONS =====
const Utils = {
  // Debounce function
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
  
  // Throttle function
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
  
  // Get viewport width
  getViewportWidth() {
    return Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
  },
  
  // Check if mobile
  isMobile() {
    return this.getViewportWidth() < 768;
  },
  
  // Check if tablet
  isTablet() {
    return this.getViewportWidth() >= 768 && this.getViewportWidth() < 1024;
  },
  
  // Check if desktop
  isDesktop() {
    return this.getViewportWidth() >= 1024;
  }
};

// ===== EXPORT FOR EXTERNAL USE =====
window.LaundromatApp = {
  MobileMenu,
  FormValidation,
  Tabs,
  Modal,
  Utils
};
