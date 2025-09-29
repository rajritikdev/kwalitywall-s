// ================================
// Mobile Menu Toggle Logic
// ================================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links'); // Ensure this matches your HTML
const menuIcon = document.getElementById('menuIcon');   // <i id="menuIcon" class="fa fa-bars"></i>

function toggleMenu() {
    navLinks.classList.toggle('active');

    const isExpanded = navLinks.classList.contains('active');
    if (isExpanded) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
}

if (menuToggle && navLinks && menuIcon) {
    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
}

// ================================
// Quiz Functionality
// ================================
let selectedOption = null;

function selectOption(element) {
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.classList.remove('selected');
    });
    element.classList.add('selected');
    selectedOption = element;
}

function showResult() {
    if (!selectedOption) {
        alert('Please select an option first!');
        return;
    }

    const resultElement = document.getElementById('quizResult');
    const optionText = selectedOption.textContent;
    let flavor, description;

    if (optionText.includes('Adventurous')) {
        flavor = 'Mint Chocolate Chip 🌿🍫';
        description = 'refreshing, bold, and full of surprises';
    } else if (optionText.includes('Sweet')) {
        flavor = 'Fresh Strawberry 🍓💖';
        description = 'sweet, romantic, and irresistibly delightful';
    } else if (optionText.includes('Classic')) {
        flavor = 'Classic Vanilla 🍦✨';
        description = 'timeless, reliable, and always satisfying';
    } else {
        flavor = 'Cookies & Cream 🍪🎉';
        description = 'fun, playful, and full of delightful surprises';
    }

    resultElement.innerHTML = `You're a <span id="flavorMatch">${flavor}</span>! ${description}.`;
    resultElement.style.display = 'block';
}

// ================================
// Newsletter Form Submission
// ================================
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('.newsletter-input').value;
        alert(`Thank you for subscribing with ${email}! You'll receive our sweet deals soon.`);
        this.reset();
    });
}

// ================================
// Smooth Scrolling for Anchors
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        // Close menu before scrolling on mobile
        if (navLinks.classList.contains('active')) {
            toggleMenu();
        }

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
