// This script now safely handles all 3 auth pages
document.addEventListener('DOMContentLoaded', () => {
    
    // --- API Base URL ---
    const API_URL = `http://localhost:8080/api/auth`; // Your Spring Boot URL

    // Get all three possible forms
    const loginForm = document.getElementById('login-form');
    const patientRegisterForm = document.getElementById('patient-register-form');
    const doctorRegisterForm = document.getElementById('doctor-register-form');
    
    // --- 1. Handle Patient Registration ---
    // This 'if' block ensures this code ONLY runs on patient-register.html
    if (patientRegisterForm) {
        patientRegisterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const errorMessage = document.getElementById('error-message');
            
            // This DTO now collects all 9 fields from the new form
            const registerDTO = {
                firstName: document.getElementById('first-name').value,
                lastName: document.getElementById('last-name').value,
                gender: document.getElementById('gender').value,
                dateOfBirth: document.getElementById('dob').value,
                address: document.getElementById('address').value,
                email: document.getElementById('email').value,
                password: document.getElementById('password').value,
                phoneNumber: document.getElementById('phone').value,
                emergencyContact: document.getElementById('emergency-contact').value
            };

            const registerEndpoint = `${API_URL}/patient/register`;

            try {
                const response = await fetch(registerEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(registerDTO)
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText || 'Registration failed.');
                }

                alert('Registration successful! Please log in.');
                window.location.href = 'login.html'; // Redirect to login

            } catch (error) {
                showError(errorMessage, error.message);
            }
        });
    }

    // --- 2. Handle Doctor Registration ---
    // This 'if' block ensures this code ONLY runs on doctor-register.html
    if (doctorRegisterForm) {
        doctorRegisterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const errorMessage = document.getElementById('error-message');
            
            // This DTO now collects all 6 fields from the new form
            const registerDTO = {
                firstName: document.getElementById('first-name').value,
                lastName: document.getElementById('last-name').value,
                gender: document.getElementById('gender').value,
                dateOfBirth: document.getElementById('dob').value,
                email: document.getElementById('email').value,
                password: document.getElementById('password').value,
                specialisation: document.getElementById('specialisation').value,
                licenseNo: document.getElementById('licenceNo').value,
                hospitalName: document.getElementById('hospitalName').value
            };

            const registerEndpoint = `${API_URL}/doctor/register`;

            try {
                const response = await fetch(registerEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(registerDTO)
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText || 'Registration failed.');
                }

                alert('Registration successful! Please log in.');
                window.location.href = 'login.html'; // Redirect to login

            } catch (error) {
                showError(errorMessage, error.message);
            }
        });
    }

    // --- 3. Handle Login ---
    // This 'if' block ensures this code ONLY runs on login.html
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const errorMessage = document.getElementById('error-message');

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const loginDTO = { email, password };

            try {
                // Calls your /api/auth/login endpoint
                const response = await fetch(`${API_URL}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(loginDTO)
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText || 'Invalid email or password.');
                }

                const loginData = await response.json(); // This is your LoginResponseDTO

                // Save user info (token, role, username) to localStorage
                localStorage.setItem('token', loginData.token);
                localStorage.setItem('user', JSON.stringify({
                firstName: loginData.firstName,
                 role: loginData.role
                 }));

                // REDIRECT based on the ROLE from the server
                if (loginData.role === 'ROLE_PATIENT') {
                    window.location.href = 'patient-dashboard.html';
                } else if (loginData.role === 'ROLE_DOCTOR') {
                    window.location.href = 'doctor-dashboard.html';
                } else {
                    showError(errorMessage, 'Unknown user role.');
                }

            } catch (error) {
                showError(errorMessage, error.message);
            }
        });
    }

    // Helper function to show errors
    function showError(errorMessageElement, message) {
        if (errorMessageElement) {
            errorMessageElement.textContent = message;
            errorMessageElement.style.display = 'block';
        }
    }
});