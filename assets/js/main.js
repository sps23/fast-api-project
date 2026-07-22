// Main JavaScript for the Blog
// Handles interactivity and enhancements

document.addEventListener('DOMContentLoaded', function() {
    initializeMenuToggle();
    smoothScroll();
    copyCodeBlocks();
});

/**
 * Initialize mobile menu toggle
 */
function initializeMenuToggle() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');

    if (!toggle || !nav) return;

    const closeMenu = () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    };

    const toggleMenu = () => {
        const isOpen = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    };

    toggle.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMenu();
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('header')) {
            closeMenu();
        }
    });

    // Close menu on navigation
    nav.addEventListener('click', function(e) {
        if (e.target.tagName === 'A') {
            closeMenu();
        }
    });

    // Handle resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        }, 250);
    });
}

/**
 * Add copy button to code blocks
 */
function copyCodeBlocks() {
    const codeBlocks = document.querySelectorAll('pre');

    codeBlocks.forEach(function(block, index) {
        const button = document.createElement('button');
        button.className = 'copy-button';
        button.textContent = 'Copy';
        button.setAttribute('aria-label', 'Copy code');

        button.addEventListener('click', function() {
            const code = block.querySelector('code');
            const text = code ? code.textContent : block.textContent;

            navigator.clipboard.writeText(text).then(function() {
                button.textContent = 'Copied!';
                setTimeout(function() {
                    button.textContent = 'Copy';
                }, 2000);
            }).catch(function(err) {
                console.error('Failed to copy:', err);
            });
        });

        block.style.position = 'relative';
        block.appendChild(button);
    });
}

/**
 * Smooth scroll behavior for anchor links
 */
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update browser history
                window.history.pushState(null, null, href);
            }
        });
    });
}

/**
 * Search functionality (if search feature is added)
 */
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    if (!searchInput) return;

    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }

        // This would integrate with a search solution like Lunr.js
        console.log('Searching for:', query);
    });
}

/**
 * Add loading state to links
 */
function addLoadingState() {
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'A' && e.target.href.startsWith(window.location.origin)) {
            e.target.classList.add('loading');
        }
    });
}

/**
 * Utility: Format date
 */
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Add styles for copy button
 */
(function() {
    const style = document.createElement('style');
    style.textContent = `
        .copy-button {
            position: absolute;
            top: 10px;
            right: 10px;
            padding: 8px 12px;
            background-color: rgba(255, 255, 255, 0.1);
            color: #ecf0f1;
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            transition: all 150ms ease-in-out;
            z-index: 10;
        }
        
        .copy-button:hover {
            background-color: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.4);
        }
        
        .copy-button:active {
            transform: scale(0.95);
        }
    `;
    document.head.appendChild(style);
})();

// Initialize additional features on page load
window.addEventListener('load', function() {
    addLoadingState();
});

