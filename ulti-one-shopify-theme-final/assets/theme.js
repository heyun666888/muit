/**
 * ULTI ONE - Shopify Theme JavaScript
 * Main theme functionality
 */

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  initScrollAnimations();
  initNavigation();
  initProductModal();
  initColorSwatches();
});

/**
 * Scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '-50px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Optional: Add stagger effect for grid items
        const siblings = entry.target.parentElement?.querySelectorAll('.fade-in');
        if (siblings) {
          siblings.forEach((sibling, index) => {
            setTimeout(() => {
              sibling.classList.add('visible');
            }, index * 100);
          });
        }
      }
    });
  }, observerOptions);

  // Observe all fade-in elements
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

/**
 * Header scroll behavior and mobile menu
 */
function initNavigation() {
  const header = document.getElementById('header');
  if (!header) return;

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // Mobile menu
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active');
    });
  }
}

/**
 * Product detail modal functionality
 */
function initProductModal() {
  const modal = document.getElementById('product-modal');
  const modalContent = document.getElementById('modal-content');

  if (!modal) return;

  // Product card click handlers
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function() {
      const productData = {
        name: this.querySelector('.product-name')?.textContent || '',
        price: this.querySelector('.product-price')?.textContent || '',
        description: this.querySelector('.product-description')?.textContent || ''
      };

      openProductModal(productData);
    });
  });

  // Close modal handlers
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeProductModal);
  }

  // Click outside to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeProductModal();
    }
  });

  // ESC key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
    }
  });
}

function openProductModal(data) {
  const modal = document.getElementById('product-modal');
  const modalBody = document.getElementById('modal-body');

  if (!modal || !modalBody) return;

  // Build modal content
  modalBody.innerHTML = `
    <div class="modal-grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
      <div class="modal-image space-y-2">
        <div class="aspect-[4/5] bg-brand-ice overflow-hidden max-h-[250px] md:max-h-none">
          <div class="w-full h-full flex items-center justify-center text-brand-slate">
            Product Image
          </div>
        </div>
        <div class="flex justify-center gap-3">
          <button class="color-dot selected" style="background-color: #1a1a1a;"></button>
          <button class="color-dot" style="background-color: #2c3e50;"></button>
          <button class="color-dot" style="background-color: #8B4513;"></button>
        </div>
      </div>
      <div class="modal-info flex flex-col justify-center">
        <h3 class="font-serif text-xl md:text-3xl text-brand-midnight mb-2 md:mb-4">
          ${data.name}
        </h3>
        <div class="w-8 md:w-10 h-px bg-brand-frost mb-2 md:mb-4"></div>
        <p class="font-sans text-xs md:text-sm text-brand-slate leading-relaxed mb-4 md:mb-6">
          ${data.description}
        </p>
        <p class="font-mono text-xl md:text-2xl text-brand-arctic mb-4 md:mb-6">
          ${data.price}
        </p>
        <div class="grid grid-cols-2 gap-2 md:gap-3 mb-4 md:mb-6">
          <div class="border border-brand-glacier p-2 md:p-3">
            <p class="font-mono text-[10px] md:text-xs text-brand-arctic mb-0.5 md:mb-1">Material</p>
            <p class="font-sans text-[10px] md:text-xs text-brand-midnight">Wide-Wale Corduroy</p>
          </div>
          <div class="border border-brand-glacier p-2 md:p-3">
            <p class="font-mono text-[10px] md:text-xs text-brand-arctic mb-0.5 md:mb-1">Fill</p>
            <p class="font-sans text-[10px] md:text-xs text-brand-midnight">High-Resilience Foam</p>
          </div>
          <div class="border border-brand-glacier p-2 md:p-3">
            <p class="font-mono text-[10px] md:text-xs text-brand-arctic mb-0.5 md:mb-1">Frame</p>
            <p class="font-sans text-[10px] md:text-xs text-brand-midnight">Solid Wood</p>
          </div>
          <div class="border border-brand-glacier p-2 md:p-3">
            <p class="font-mono text-[10px] md:text-xs text-brand-arctic mb-0.5 md:mb-1">Care</p>
            <p class="font-sans text-[10px] md:text-xs text-brand-midnight">Removable Covers</p>
          </div>
        </div>
        <button class="btn-primary w-full text-xs md:text-sm py-2 md:py-3">
          Inquire Now
        </button>
      </div>
    </div>
  `;

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

/**
 * Color swatch selection
 */
function initColorSwatches() {
  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', function(e) {
      e.stopPropagation();

      // Remove selected from siblings
      const siblings = this.parentElement.querySelectorAll('.color-dot');
      siblings.forEach(s => s.classList.remove('selected'));

      // Add selected to this
      this.classList.add('selected');
    });
  });
}

/**
 * Smooth scroll for anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

/**
 * Category tab switching
 */
window.switchCategory = function(category) {
  // Update active tab
  document.querySelectorAll('.products-tab').forEach(tab => {
    tab.classList.remove('active');
  });

  const activeTab = document.querySelector(`.products-tab${category === 'armchairs' ? ':first-child' : ':last-child'}`);
  if (activeTab) {
    activeTab.classList.add('active');
  }

  // Show/hide products
  document.querySelectorAll('.product-card').forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    if (cardCategory === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
};

/**
 * Mobile menu functions
 */
window.toggleMobileMenu = function() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('active');
  }
};

window.closeMobileMenu = function() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.remove('active');
  }
};

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    openProductModal,
    closeProductModal,
    switchCategory,
    toggleMobileMenu,
    closeMobileMenu
  };
}