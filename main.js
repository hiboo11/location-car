// ============ UTILITY FUNCTION - SHOW ALERTS ============
function showAlert(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============ MOBILE MENU TOGGLE ============
const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navbar?.classList.toggle('active');
    });
}

// ============ SMOOTH SCROLL FOR NAV LINKS ============
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            menuToggle?.classList.remove('active');
            navbar?.classList.remove('active');
        }
    });
});

// ============ FORM VALIDATION ============
const searchForm = document.getElementById('search-form');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const location = document.getElementById('location').value.trim();
        const startDate = document.getElementById('start-date').value;
        const returnDate = document.getElementById('return-date').value;
        
        if (!location) {
            showAlert('Please enter a location');
            return;
        }
        
        if (!startDate || !returnDate) {
            showAlert('Please select both pick-up and return dates');
            return;
        }
        
        const start = new Date(startDate);
        const end = new Date(returnDate);
        
        if (end <= start) {
            showAlert('Return date must be after pick-up date');
            return;
        }
        
        showAlert(`Searching for cars in ${location}...`);
    });
}

// ============ WISHLIST FUNCTIONALITY ============
const wishlistButtons = document.querySelectorAll('.wishlist-btn');
wishlistButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('liked');
        const isLiked = btn.classList.contains('liked');
        const action = isLiked ? 'Added to' : 'Removed from';
        showAlert(`${action} wishlist`);
    });
});

// ============ HEADER SCROLL EFFECT ============
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 10) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============ DATE VALIDATION - SET MINIMUM DATES ============
const startDateInput = document.getElementById('start-date');
const returnDateInput = document.getElementById('return-date');

if (startDateInput) {
    const today = new Date().toISOString().split('T')[0];
    startDateInput.min = today;
    
    startDateInput.addEventListener('change', () => {
        if (returnDateInput) {
            returnDateInput.min = startDateInput.value;
        }
    });
}

// ============ BOOKING DATE VALIDATION ============
const bookingStartDate = document.getElementById('booking-start-date');
const bookingEndDate = document.getElementById('booking-end-date');

if (bookingStartDate) {
    const today = new Date().toISOString().split('T')[0];
    bookingStartDate.min = today;
    
    bookingStartDate.addEventListener('change', () => {
        if (bookingEndDate) {
            bookingEndDate.min = bookingStartDate.value;
        }
    });
}

console.log('LuxeCars - Premium Car Rental Service loaded successfully');
