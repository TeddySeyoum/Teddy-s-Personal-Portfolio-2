        // Mobile menu toggle functionality
        const toggleBtn = document.getElementById('mobileMenuToggle');
        const navLinks = document.getElementById('navLinks');
        
        if (toggleBtn && navLinks) {
            toggleBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                // Optional: toggle icon between bars and times
                const icon = toggleBtn.querySelector('i');
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        }

        // Close mobile menu when clicking on a nav link (smooth)
        const allNavLinks = document.querySelectorAll('.nav-links a');
        allNavLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    const icon = toggleBtn.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
                // smooth scrolling for anchor links
                const targetId = link.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    e.preventDefault();
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        // update URL hash without jumping
                        history.pushState(null, null, targetId);
                    }
                }
            });
        });

        // Contact form simple submission simulation (prevent default and show message)
        const contactForm = document.getElementById('contactForm');
        const feedbackDiv = document.getElementById('formFeedback');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('nameInput').value.trim();
                const email = document.getElementById('emailInput').value.trim();
                const msg = document.getElementById('messageInput').value.trim();
                if (!name || !email || !msg) {
                    feedbackDiv.innerHTML = '<span style="color:#e11d48;">❌ Please fill all fields.</span>';
                    setTimeout(() => { feedbackDiv.innerHTML = ''; }, 3000);
                    return;
                }
                if (!email.includes('@') || !email.includes('.')) {
                    feedbackDiv.innerHTML = '<span style="color:#e11d48;">❌ Enter a valid email address.</span>';
                    setTimeout(() => { feedbackDiv.innerHTML = ''; }, 3000);
                    return;
                }
                feedbackDiv.innerHTML = '<span style="color:#16a34a;">✅ Thank you, ' + name + '! I’ll get back to you soon.</span>';
                contactForm.reset();
                setTimeout(() => { feedbackDiv.innerHTML = ''; }, 4000);
            });
        }

        // Additional effect for dropdown active state on mobile (just to preserve UX)
        // Also ensure any external dropdown click not breaking
        document.querySelectorAll('.dropdown > a').forEach(dropToggle => {
            dropToggle.addEventListener('click', function(e) {
                if (window.innerWidth <= 850) {
                    e.preventDefault();
                    const parent = this.closest('.dropdown');
                    const menu = parent.querySelector('.dropdown-menu');
                    if (menu) {
                        // toggle visibility for mobile friendly
                        if (menu.style.display === 'block') {
                            menu.style.display = 'none';
                        } else {
                            // close any other open dropdowns
                            document.querySelectorAll('.dropdown-menu').forEach(m => m.style.display = 'none');
                            menu.style.display = 'block';
                        }
                    }
                }
            });
        });
        // reset dropdown display on resize for desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth > 850) {
                document.querySelectorAll('.dropdown-menu').forEach(menu => menu.style.display = '');
            } else {
                // ensure default hidden for mobile but we rely on display override via click
                document.querySelectorAll('.dropdown-menu').forEach(menu => menu.style.display = 'none');
            }
        });
        // small fix: after load ensure dropdown menus are hidden on mobile initial
        if (window.innerWidth <= 850) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.style.display = 'none');
        } else {
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.style.display = '');
        }




        // Theme Toggle Functionality (Dark Purple ↔ White)
(function() {
    const themeBtn = document.getElementById('themeToggleBtn');
    if (!themeBtn) return;

    // Check for saved theme preference
    let isDarkPurple = localStorage.getItem('themeMode') === 'dark-purple';

    // Apply theme based on state
    function applyTheme(darkPurple) {
        if (darkPurple) {
            document.documentElement.style.setProperty('--bg-primary', '#0f0f1a');
            document.documentElement.style.setProperty('--bg-secondary', '#1a1a2e');
            document.documentElement.style.setProperty('--text-primary', '#e0e0ff');
            document.documentElement.style.setProperty('--text-secondary', '#b8b8e0');
            document.documentElement.style.setProperty('--card-bg', '#16213e');
            document.documentElement.style.setProperty('--border-color', '#2a2a4a');
            document.documentElement.style.setProperty('--accent', '#9b59b6');
            document.documentElement.style.setProperty('--accent-hover', '#8e44ad');
            
            // Apply to body and elements
            document.body.style.backgroundColor = '#0f0f1a';
            document.body.style.color = '#e0e0ff';
            
            // Navbar
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                navbar.style.backgroundColor = '#1a1a2e';
                navbar.style.borderBottomColor = '#2a2a4a';
            }
            
            // Cards and sections
            document.querySelectorAll('.resume-card, .service-card, .portfolio-item, .hero-visual').forEach(el => {
                el.style.backgroundColor = '#16213e';
                el.style.borderColor = '#2a2a4a';
            });
            
            // Buttons
            document.querySelectorAll('.btn-primary').forEach(btn => {
                btn.style.backgroundColor = '#9b59b6';
                btn.style.boxShadow = '0 4px 12px rgba(155,89,182,0.3)';
            });
            
            document.querySelectorAll('.btn-primary:hover').forEach(btn => {
                btn.style.backgroundColor = '#8e44ad';
            });
            
            // Dropdown menu
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.style.backgroundColor = '#16213e';
                menu.style.borderColor = '#2a2a4a';
            });
            
            // Input fields
            document.querySelectorAll('input, textarea').forEach(input => {
                input.style.backgroundColor = '#1a1a2e';
                input.style.borderColor = '#2a2a4a';
                input.style.color = '#e0e0ff';
            });
            
            // Footer
            const footer = document.querySelector('footer');
            if (footer) {
                footer.style.backgroundColor = '#0f0f1a';
                footer.style.borderTopColor = '#2a2a4a';
            }
            
            themeBtn.innerHTML = '☀️ Light Mode';
            themeBtn.style.backgroundColor = '#9b59b6';
            localStorage.setItem('themeMode', 'dark-purple');
        } else {
            // Reset to original light theme
            document.body.style.backgroundColor = '';
            document.body.style.color = '';
            
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                navbar.style.backgroundColor = '';
                navbar.style.borderBottomColor = '';
            }
            
            document.querySelectorAll('.resume-card, .service-card, .portfolio-item, .hero-visual').forEach(el => {
                el.style.backgroundColor = '';
                el.style.borderColor = '';
            });
            
            document.querySelectorAll('.btn-primary').forEach(btn => {
                btn.style.backgroundColor = '';
                btn.style.boxShadow = '';
            });
            
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.style.backgroundColor = '';
                menu.style.borderColor = '';
            });
            
            document.querySelectorAll('input, textarea').forEach(input => {
                input.style.backgroundColor = '';
                input.style.borderColor = '';
                input.style.color = '';
            });
            
            const footer = document.querySelector('footer');
            if (footer) {
                footer.style.backgroundColor = '';
                footer.style.borderTopColor = '';
            }
            
            themeBtn.innerHTML = '🌙 Dark Purple Mode';
            themeBtn.style.backgroundColor = '#2563eb';
            localStorage.setItem('themeMode', 'light');
        }
    }

    // Initialize theme on page load
    if (isDarkPurple) {
        applyTheme(true);
    }

    // Toggle on button click
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            isDarkPurple = !isDarkPurple;
            applyTheme(isDarkPurple);
        });
    }
})();


const themeBtn = document.getElementById('themeToggleBtn');

// (Glowish Red)
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('glow-red-theme');
    
    if (document.body.classList.contains('glow-red-theme')) {
        themeBtn.innerHTML = '☀️ Light Mode';
        themeBtn.style.background = '#ff4d4d';
        themeBtn.style.boxShadow = '0 0 15px #ff4d4d';
    } else {
        themeBtn.innerHTML = '🔴 Red Glow Mode';
        themeBtn.style.background = '#2563eb';
        themeBtn.style.boxShadow = 'none';
    }
});

// (Draggable)
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

function dragStart(e) {
    if (e.type === "touchstart") {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
    } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
    }
    if (e.target === themeBtn) { isDragging = true; }
}

function dragEnd() {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
}

function drag(e) {
    if (isDragging) {
        e.preventDefault();
        if (e.type === "touchmove") {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }
        xOffset = currentX;
        yOffset = currentY;
        setTranslate(currentX, currentY, themeBtn);
    }
}

function setTranslate(xPos, yPos, el) {
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
}

// Event Listeners for movement
document.addEventListener("mousedown", dragStart);
document.addEventListener("mouseup", dragEnd);
document.addEventListener("mousemove", drag);

document.addEventListener("touchstart", dragStart);
document.addEventListener("touchend", dragEnd);
document.addEventListener("touchmove", drag);