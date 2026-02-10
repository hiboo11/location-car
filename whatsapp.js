// ============ WHATSAPP WIDGET ============

class WhatsAppWidget {
    constructor() {
        this.toggle = document.getElementById('whatsapp-toggle');
        this.close = document.getElementById('whatsapp-close');
        this.chat = document.getElementById('whatsapp-chat');
        this.form = document.getElementById('whatsapp-form');
        this.input = document.getElementById('whatsapp-input');
        this.messages = document.getElementById('whatsapp-messages');
        this.init();
    }

    init() {
        this.toggle?.addEventListener('click', () => this.toggleChat());
        this.close?.addEventListener('click', () => this.closeChat());
        this.form?.addEventListener('submit', (e) => this.handleMessage(e));
    }

    toggleChat() {
        this.chat.classList.toggle('hidden');
        if (!this.chat.classList.contains('hidden')) {
            this.input.focus();
        }
    }

    closeChat() {
        this.chat.classList.add('hidden');
    }

    handleMessage(e) {
        e.preventDefault();
        const message = this.input.value.trim();
        
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        this.input.value = '';

        // Simulate bot response
        setTimeout(() => {
            const response = this.getBotResponse(message);
            this.addMessage(response, 'bot');
        }, 500);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `<p>${this.escapeHtml(text)}</p>`;
        this.messages.appendChild(messageDiv);
        this.messages.scrollTop = this.messages.scrollHeight;
    }

    getBotResponse(message) {
        const msg = message.toLowerCase();
        
        const responses = {
            hello: 'Hello! 👋 How can I help you today? You can ask about our cars, pricing, or booking! 🚗',
            hi: 'Hi there! 👋 What would you like to know about our car rental service?',
            price: 'Our prices range from 280 DH/day for compact cars to 650 DH/day for premium SUVs. Would you like to book a car? 💰',
            booking: 'Great! You can book a car by visiting our Rentals page and clicking "Book Now" on your preferred vehicle. You\'ll need to be logged in! 📅',
            support: 'We\'re here to help! You can reach us via WhatsApp (this chat), email, or visit our contact page for more info. 📞',
            thank: 'You\'re welcome! Feel free to ask if you need anything else. Happy to help! 😊',
            thanks: 'You\'re welcome! Feel free to ask if you need anything else. Happy to help! 😊',
            contact: 'You can contact us through WhatsApp, email, or phone. Visit our Contact page for all details! 📧',
            hours: 'We\'re available 24/7 for online bookings! Customer support is available during business hours. 🕐',
            cancel: 'You can cancel your booking up to 24 hours before your rental date for a full refund. ❌',
            damage: 'Our insurance covers most damages. Please check our Terms & Conditions page for details. 🛡️',
            insurance: 'Yes, we offer comprehensive insurance packages for all rental periods! Would you like more info? 🛡️',
        };

        // Check for keywords
        for (const [key, response] of Object.entries(responses)) {
            if (msg.includes(key)) {
                return response;
            }
        }

        // Default response
        return 'Thanks for reaching out! 😊 You can ask about our cars, prices, booking process, or anything else. What would you like to know?';
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new WhatsAppWidget();
});
