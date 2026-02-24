// ===== LAUNDROMAN - PREMIUM LAUNDRY SERVICE =====
// Design quality should be strong enough to be sold as a premium UI kit

// ===== BOOTSTRAP NAVBAR ENHANCEMENTS =====
class BootstrapNavbar {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.lastScrollY = window.scrollY;
    this.ticking = false;
    
    this.init();
  }
  
  init() {
    if (this.navbar) {
      window.addEventListener('scroll', () => this.onScroll());
      
      // Set active nav link based on current page
      this.setActiveNavLink();
      
      // Handle navbar collapse on mobile after link click
      this.handleMobileNavClick();
    }
  }
  
  onScroll() {
    if (!this.ticking) {
      requestAnimationFrame(() => this.updateNavbar());
      this.ticking = true;
    }
  }
  
  updateNavbar() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
      this.navbar.style.background = 'rgba(255, 255, 255, 0.98)';
      this.navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
    } else {
      this.navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      this.navbar.style.boxShadow = 'none';
    }
    
    this.lastScrollY = currentScrollY;
    this.ticking = false;
  }
  
  setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    // Remove all active classes first
    navLinks.forEach(link => {
      link.classList.remove('active');
    });
    
    mobileNavLinks.forEach(link => {
      link.classList.remove('active');
    });
    
    // Function to add active class to matching links
    const addActiveClass = (links) => {
      links.forEach(link => {
        const href = link.getAttribute('href');
        
        // Handle exact match
        if (href === currentPage) {
          link.classList.add('active');
          return;
        }
        
        // Handle root/index page
        if ((currentPage === '' || currentPage === 'index.html') && href === 'index.html') {
          link.classList.add('active');
          return;
        }
        
        // Handle pages without extension (some servers serve without .html)
        const currentPageWithoutExt = currentPage.replace('.html', '');
        const hrefWithoutExt = href.replace('.html', '');
        
        if (currentPageWithoutExt === hrefWithoutExt && hrefWithoutExt !== '') {
          link.classList.add('active');
          return;
        }
      });
    };
    
    // Add active class to both desktop and mobile nav
    addActiveClass(navLinks);
    addActiveClass(mobileNavLinks);
  }
  
  handleMobileNavClick() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const collapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        // Close mobile menu after clicking a link
        if (window.innerWidth < 992 && collapse) {
          const bsCollapse = new bootstrap.Collapse(collapse, {
            toggle: false
          });
          bsCollapse.hide();
        }
      });
    });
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

// ===== EXPORT FOR EXTERNAL USE =====
window.Laundroman = {
  BootstrapNavbar,
  FormValidation,
  Tabs,
  Modal,
  ScrollToTop,
  Utils
};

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
  new BootstrapNavbar();
  new SmoothScroll();
  Utils.initMobileMenu();
  new ScrollAnimations();
  new ScrollToTop();
  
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

// ===== SCROLL TO TOP BUTTON =====
class ScrollToTop {
  constructor() {
    this.button = null;
    this.threshold = 300;
    this.init();
  }
  
  init() {
    this.createButton();
    this.bindEvents();
  }
  
  createButton() {
    this.button = document.createElement('button');
    this.button.className = 'scroll-to-top';
    this.button.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 15l-6-6-6 6"/>
      </svg>
    `;
    this.button.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(this.button);
  }
  
  bindEvents() {
    // Show/hide button on scroll
    window.addEventListener('scroll', () => this.toggleButton());
    
    // Scroll to top on click
    this.button.addEventListener('click', () => this.scrollToTop());
    
    // Keyboard support
    this.button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.scrollToTop();
      }
    });
  }
  
  toggleButton() {
    if (window.scrollY > this.threshold) {
      this.button.classList.add('show');
    } else {
      this.button.classList.remove('show');
    }
  }
  
  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}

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

  // Mobile Menu functionality
  initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.navbar-toggler');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');

    if (mobileMenuToggle && mobileMenuOverlay && mobileMenu && mobileMenuClose) {
      mobileMenuToggle.addEventListener('click', () => {
        mobileMenuOverlay.classList.add('show');
        mobileMenu.classList.add('show');
        document.body.style.overflow = 'hidden';
      });

      mobileMenuClose.addEventListener('click', () => {
        mobileMenuOverlay.classList.remove('show');
        mobileMenu.classList.remove('show');
        document.body.style.overflow = '';
      });

      // Close menu when clicking on overlay
      mobileMenuOverlay.addEventListener('click', () => {
        mobileMenuOverlay.classList.remove('show');
        mobileMenu.classList.remove('show');
        document.body.style.overflow = '';
      });

      // Close menu when clicking on links
      const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
      mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
          mobileMenuOverlay.classList.remove('show');
          mobileMenu.classList.remove('show');
          document.body.style.overflow = '';
        });
      });
    }
  },
  
  // Check if desktop
  isDesktop() {
    return this.getViewportWidth() >= 1024;
  }
};
