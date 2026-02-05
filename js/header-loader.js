// Header Loader - Dynamically loads common header on all pages
document.addEventListener('DOMContentLoaded', function() {
    // Load header component
    fetch('components/header.html')
        .then(response => response.text())
        .then(html => {
            // Find the first header element and replace it
            const existingHeader = document.querySelector('header');
            if (existingHeader) {
                existingHeader.outerHTML = html;
            }
            
            // Re-initialize mobile menu functionality after header load
            initializeMobileMenu();
        })
        .catch(error => {
            console.error('Error loading header:', error);
        });
});

// Mobile Menu Functionality
function initializeMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');

    if (mobileMenuToggle && mobileMenu && mobileMenuOverlay) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            mobileMenuOverlay.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });

        mobileMenuOverlay.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    }
}
