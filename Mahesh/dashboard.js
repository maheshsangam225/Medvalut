// This script runs on ALL dashboard pages (Patient and Doctor)

// --- API Base URL ---
// !! Make sure your Spring Boot app is running on this port
const API_BASE_URL = 'http://localhost:8080/api'; 

// Get user data from localStorage (saved during login)
const TOKEN = localStorage.getItem('medvault-token');
const USER_ROLE = localStorage.getItem('medvault-role');
const USER_NAME = localStorage.getItem('medvault-username');

// 1. AUTHENTICATION & REDIRECTION
(function checkAuth() {
    // 'expectedRole' is defined in an inline <script> on each dashboard HTML page.
    
    if (!TOKEN) {
        // 1. If no token exists, redirect to login.
        alert('You are not logged in. Redirecting to login page.');
        window.location.href = 'login.html';
        return;
    }

    if (USER_ROLE !== expectedRole) {
        // 2. If a token exists but the role is wrong, redirect to login.
        alert('Access Denied: You do not have the correct permissions.');
        // Clear bad data and send to login
        localStorage.clear();
        window.location.href = 'login.html';
        return;
    }

    // 3. Update all welcome messages
    const welcomeSpan = document.getElementById('welcome-message');
    const avatarDiv = document.getElementById('profile-avatar');
    const heroWelcome = document.getElementById('hero-welcome'); // NEW BANNER
    
    if (USER_NAME) {
        // THIS BLOCK IS UPDATED
        if (heroWelcome) heroWelcome.textContent = `Welcome, ${USER_NAME}!`;
        if (welcomeSpan) welcomeSpan.textContent = `Welcome, ${USER_NAME}!`;
        if (avatarDiv) avatarDiv.textContent = USER_NAME.charAt(0).toUpperCase();
    }
})();


// 2. LOGOUT & MOBILE MENU
document.addEventListener('DOMContentLoaded', () => {

    // --- Logout Button ---
    const logoutButton = document.querySelector('.logout-link'); 
    
    if (logoutButton) {
        logoutButton.addEventListener('click', (e) => {
            e.preventDefault(); // Stop link from navigating
            
            // Clear all user data from localStorage
            localStorage.clear();
            
            // Redirect back to the login page
            alert('You have been logged out.');
            window.location.href = 'login.html';
        });
    }

    // --- Mobile Menu Toggle ---
    const menuToggleButton = document.querySelector('.menu-toggle-btn');
    if (menuToggleButton) {
        menuToggleButton.addEventListener('click', () => {
            document.querySelector('.sidebar').classList.toggle('open');
        });
    }
});