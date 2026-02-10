// ============ AUTHENTICATION SYSTEM ============

class AuthManager {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.adminPassword = 'admin123'; // Default admin password
        this.bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateUIState();
    }

    setupEventListeners() {
        // Auth modal
        const authBtn = document.getElementById('auth-btn');
        const authModal = document.getElementById('auth-modal');
        const modalClose = authModal?.querySelector('.modal-close');
        const toggleAuthLinks = document.querySelectorAll('.toggle-auth');

        if (authBtn) {
            authBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (this.currentUser) {
                    this.toggleUserMenu();
                } else {
                    this.openAuthModal();
                }
            });
        }

        modalClose?.addEventListener('click', () => this.closeAuthModal());

        toggleAuthLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleAuthForms();
            });
        });

        // Login form
        const loginForm = document.getElementById('login-input');
        loginForm?.addEventListener('submit', (e) => this.handleLogin(e));

        // Signup form
        const signupForm = document.getElementById('signup-input');
        signupForm?.addEventListener('submit', (e) => this.handleSignup(e));

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        logoutBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // User profile link
        const profileLink = document.getElementById('user-profile-link');
        profileLink?.addEventListener('click', (e) => {
            e.preventDefault();
            if (this.currentUser?.role === 'admin') {
                this.openAdminDashboard();
            }
        });

        // Close modals on background click
        document.addEventListener('click', (e) => {
            if (e.target.id === 'auth-modal') this.closeAuthModal();
            if (e.target.id === 'booking-modal') this.closeBookingModal();
            if (e.target.id === 'admin-dashboard') this.closeAdminDashboard();
        });
    }

    handleLogin(e) {
        e.preventDefault();
        const form = e.target;
        const email = form.querySelector('input[type="email"]').value;
        const password = form.querySelector('input[type="password"]').value;

        // Check if admin login
        if (email === 'admin@luxecars.com' && password === this.adminPassword) {
            this.currentUser = {
                id: 'admin-001',
                name: 'Admin',
                email: email,
                role: 'admin'
            };
        } else {
            // Check regular users
            const user = this.users.find(u => u.email === email && u.password === password);
            if (!user) {
                showAlert('Invalid email or password');
                return;
            }
            this.currentUser = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: 'customer'
            };
        }

        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        showAlert(`Welcome back, ${this.currentUser.name}!`);
        this.closeAuthModal();
        this.updateUIState();
    }

    handleSignup(e) {
        e.preventDefault();
        const form = e.target;
        const inputs = form.querySelectorAll('input');
        const name = inputs[0].value;
        const email = inputs[1].value;
        const password = inputs[2].value;
        const confirmPassword = inputs[3].value;

        if (password !== confirmPassword) {
            showAlert('Passwords do not match');
            return;
        }

        if (this.users.find(u => u.email === email)) {
            showAlert('Email already registered');
            return;
        }

        const newUser = {
            id: 'user-' + Date.now(),
            name: name,
            email: email,
            password: password
        };

        this.users.push(newUser);
        localStorage.setItem('users', JSON.stringify(this.users));
        
        // Auto-login after signup
        this.currentUser = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: 'customer'
        };
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

        showAlert(`Account created! Welcome, ${name}!`);
        this.closeAuthModal();
        this.updateUIState();
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.toggleUserMenu();
        showAlert('Logged out successfully');
        this.updateUIState();
    }

    openAuthModal() {
        document.getElementById('auth-modal').classList.remove('hidden');
    }

    closeAuthModal() {
        document.getElementById('auth-modal').classList.add('hidden');
        // Reset forms
        document.getElementById('login-input').reset();
        document.getElementById('signup-input').reset();
        document.getElementById('login-form').classList.add('active');
        document.getElementById('signup-form').classList.remove('active');
    }

    toggleAuthForms() {
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        loginForm.classList.toggle('active');
        signupForm.classList.toggle('active');
    }

    toggleUserMenu() {
        const userMenu = document.getElementById('user-menu');
        userMenu?.classList.toggle('hidden');
    }

    updateUIState() {
        const authBtn = document.getElementById('auth-btn');
        const userMenu = document.getElementById('user-menu');

        if (this.currentUser) {
            authBtn.style.background = 'var(--secondary-color)';
            authBtn.title = this.currentUser.name;
            userMenu?.classList.add('hidden');
        } else {
            authBtn.style.background = 'var(--primary-color)';
            authBtn.title = 'Login/Signup';
        }
    }

    openAdminDashboard() {
        this.loadBookings();
        document.getElementById('admin-dashboard').classList.remove('hidden');
        this.toggleUserMenu();
    }

    closeAdminDashboard() {
        document.getElementById('admin-dashboard').classList.add('hidden');
    }

    loadBookings() {
        const bookingsList = document.getElementById('bookings-list');
        this.bookings = JSON.parse(localStorage.getItem('bookings')) || [];

        if (this.bookings.length === 0) {
            bookingsList.innerHTML = '<p class="no-bookings">No booking requests yet</p>';
            return;
        }

        bookingsList.innerHTML = this.bookings.map((booking, index) => `
            <div class="booking-card">
                <h3>🚗 ${booking.car}</h3>
                <p><strong>Customer:</strong> ${booking.customerName}</p>
                <p><strong>Email:</strong> ${booking.customerEmail}</p>
                <p><strong>Phone:</strong> ${booking.customerPhone}</p>
                <p><strong>Pick-up:</strong> ${booking.startDate} to ${booking.endDate}</p>
                <p><strong>Request:</strong> ${booking.notes || 'No special requests'}</p>
                <p><strong>Time:</strong> ${new Date(booking.timestamp).toLocaleString()}</p>
                <div class="booking-actions">
                    <button class="approve-btn" onclick="authManager.approveBooking(${index})">✓ Approve</button>
                    <button class="reject-btn" onclick="authManager.rejectBooking(${index})">✗ Reject</button>
                </div>
            </div>
        `).join('');
    }

    approveBooking(index) {
        const booking = this.bookings[index];
        showAlert(`✓ Booking approved for ${booking.customerName}! Email sent.`);
        this.bookings.splice(index, 1);
        localStorage.setItem('bookings', JSON.stringify(this.bookings));
        this.loadBookings();
    }

    rejectBooking(index) {
        const booking = this.bookings[index];
        showAlert(`✗ Booking rejected for ${booking.customerName}.`);
        this.bookings.splice(index, 1);
        localStorage.setItem('bookings', JSON.stringify(this.bookings));
        this.loadBookings();
    }

    addBooking(booking) {
        booking.timestamp = new Date().toISOString();
        this.bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(this.bookings));
        showAlert(`✓ Booking request sent! Awaiting admin approval.`);
        // Notify admin
        console.log('🔔 New booking request:', booking);
    }
}

// ============ BOOKING SYSTEM ============

class BookingManager {
    constructor(authManager) {
        this.authManager = authManager;
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Book buttons
        const bookBtns = document.querySelectorAll('.book-btn');
        bookBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                if (!this.authManager.currentUser) {
                    showAlert('Please login to book a car');
                    this.authManager.openAuthModal();
                    return;
                }
                this.openBookingModal(btn.dataset.car);
            });
        });

        // Booking form
        const bookingForm = document.getElementById('booking-form');
        bookingForm?.addEventListener('submit', (e) => this.handleBooking(e));

        // Booking modal close
        const bookingModal = document.getElementById('booking-modal');
        const modalClose = bookingModal?.querySelector('.modal-close');
        modalClose?.addEventListener('click', () => this.closeBookingModal());
    }

    openBookingModal(carName) {
        const modal = document.getElementById('booking-modal');
        document.getElementById('car-name').value = carName;
        document.getElementById('customer-name').value = this.authManager.currentUser.name;
        document.getElementById('customer-email').value = this.authManager.currentUser.email;
        modal.classList.remove('hidden');
    }

    closeBookingModal() {
        document.getElementById('booking-modal').classList.add('hidden');
        document.getElementById('booking-form').reset();
    }

    handleBooking(e) {
        e.preventDefault();

        const booking = {
            car: document.getElementById('car-name').value,
            customerName: document.getElementById('customer-name').value,
            customerEmail: document.getElementById('customer-email').value,
            customerPhone: document.getElementById('customer-phone').value,
            startDate: document.getElementById('booking-start-date').value,
            endDate: document.getElementById('booking-end-date').value,
            notes: document.getElementById('booking-notes').value,
            userId: this.authManager.currentUser.id
        };

        // Validation
        const start = new Date(booking.startDate);
        const end = new Date(booking.endDate);
        if (end <= start) {
            showAlert('Return date must be after pick-up date');
            return;
        }

        this.authManager.addBooking(booking);
        this.closeBookingModal();

        // Alert admin
        setTimeout(() => {
            showAlert(`🔔 Admin: New booking from ${booking.customerName} for ${booking.car}!`);
        }, 500);
    }
}

// ============ INITIALIZE ============

let authManager;
let bookingManager;

document.addEventListener('DOMContentLoaded', () => {
    authManager = new AuthManager();
    bookingManager = new BookingManager(authManager);
});
