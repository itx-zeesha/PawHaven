
// 1. FAQ ACCORDION - Toggle Questions
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-question i');

        answer.style.display = 'none';
        
        question.addEventListener('click', function() {
           
            if (answer.style.display === 'none') {
                faqItems.forEach(otherItem => {
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherIcon = otherItem.querySelector('.faq-question i');
                    if (otherAnswer !== answer) {
                        otherAnswer.style.display = 'none';
                        otherIcon.classList.remove('fa-chevron-up');
                        otherIcon.classList.add('fa-chevron-down');
                    }
                });
                
                answer.style.display = 'block';
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            } else {
                answer.style.display = 'none';
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        });
    });
});


// 2. SMOOTH SCROLL FOR NAV LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#' || href === '') return;
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            e.preventDefault();
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            const menuToggle = document.getElementById('menu-toggle');
            if (menuToggle && menuToggle.checked) {
                menuToggle.checked = false;
            }
        }
    });
});


// 3. COUNTER ANIMATION ON SCROLL
function animateCounters() {
    const counters = document.querySelectorAll('.counter-number');
    
    counters.forEach(counter => {
        const target = counter.getAttribute('data-count');
        if (!target) return;
        
        
        const rect = counter.getBoundingClientRect();
        const isVisible = rect.top <= window.innerHeight && rect.bottom >= 0;
        
        if (isVisible && !counter.classList.contains('animated')) {
            counter.classList.add('animated');
            
          
            if (target.includes('.')) {
                counter.textContent = target;
                return;
            }
            
            const targetNum = parseInt(target);
            let current = 0;
            const increment = Math.ceil(targetNum / 50);
            const duration = 2000;
            const stepTime = duration / 50;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= targetNum) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = current + '+';
                }
            }, stepTime);
        }
    });
}

window.addEventListener('scroll', animateCounters);
window.addEventListener('load', animateCounters);


// 4. NAVBAR SCROLL EFFECT

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});


// 5. ACTIVE NAV LINK HIGHLIGHT
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});


// 6. MOBILE MENU - Close on outside click
document.addEventListener('click', function(e) {
    const menuToggle = document.getElementById('menu-toggle');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (!menuToggle || !hamburger || !navLinks) return;

    if (menuToggle.checked) {
        const isClickInsideMenu = navLinks.contains(e.target);
        const isClickOnHamburger = hamburger.contains(e.target);
        
        if (!isClickInsideMenu && !isClickOnHamburger) {
            menuToggle.checked = false;
        }
    }
});

// 7. BACK TO TOP BUTTON
if (!document.querySelector('.back-to-top')) {
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #f8b84a;
        color: #1e1e2a;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(248, 184, 74, 0.4);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    document.body.appendChild(backToTop);
    
  
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// 8. RESPONSIVE IMAGE HANDLING
function handleResponsiveImages() {
    const width = window.innerWidth;
    const heroImage = document.querySelector('.hero-image img');
    
    if (heroImage) {
        if (width < 768) {
            heroImage.style.minHeight = '200px';
            heroImage.style.objectFit = 'cover';
        } else {
            heroImage.style.minHeight = 'auto';
            heroImage.style.objectFit = 'contain';
        }
    }
}

window.addEventListener('resize', handleResponsiveImages);
window.addEventListener('load', handleResponsiveImages);

// ============================================
// 9. CONSOLE WELCOME (Optional fun)
// ============================================
console.log('%c🐾 PawHaven', 'font-size: 20px; font-weight: bold; color: #f8b84a;');
console.log('%cPremium Pet Care Services', 'font-size: 12px; color: #1e1e2a;');
console.log('%c📱 Fully Responsive Website', 'font-size: 12px; color: #666;');

// ============================================
// 10. IMAGE LAZY LOADING (Performance)
// ============================================
document.querySelectorAll('img').forEach(img => {
    if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
    }
});

// ============================================
// 11. NAVBAR HIDE/SHOW ON SCROLL (Mobile)
// ============================================
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    // Only for mobile devices
    if (window.innerWidth <= 768) {
        let currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        if (currentScroll > lastScrollTop && currentScroll > 200) {
            // Scrolling down - hide navbar
            navbar.style.transform = 'translateY(-100%)';
            navbar.style.transition = 'transform 0.3s ease';
        } else {
            // Scrolling up - show navbar
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    } else {
        // Reset for desktop
        navbar.style.transform = 'translateY(0)';
    }
});

console.log('✅ PawHaven - Responsive Website Loaded Successfully!');