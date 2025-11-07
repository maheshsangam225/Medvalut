// This script runs ONLY on my-profile.html
document.addEventListener('DOMContentLoaded', () => {
    // These variables are loaded from the shared dashboard.js
    if (typeof TOKEN === 'undefined') return;

    // --- Get Elements ---
    const loadingEl = document.getElementById('profile-loading');
    const viewModeEl = document.getElementById('profile-view-mode');
    const editModeEl = document.getElementById('profile-edit-mode');

    const patientViewEl = document.getElementById('patient-view-fields');
    const doctorViewEl = document.getElementById('doctor-view-fields');
    const patientEditEl = document.getElementById('patient-edit-fields');
    const doctorEditEl = document.getElementById('doctor-edit-fields');

    const editProfileBtn = document.getElementById('edit-profile-btn');
    const cancelEditBtn = document.getElementById('cancel-edit-btn');
    
    const profileError = document.getElementById('profile-error');

    let currentUserData = null; // Store fetched user data

    // --- Helper to show/hide sections ---
    const showView = (mode) => {
        viewModeEl.style.display = (mode === 'view') ? 'grid' : 'none';
        editModeEl.style.display = (mode === 'edit') ? 'grid' : 'none';
        editProfileBtn.style.display = (mode === 'view') ? 'inline-flex' : 'none';
    };

    // --- Helper to set text in VIEW mode ---
    const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text || 'N/A';
    };

    // --- Helper to set value in EDIT mode ---
    const setValue = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.value = value || '';
    };

    // --- 1. Fetch and Display Profile ---
    async function fetchMyProfile() {
        try {
            const response = await fetch(`${API_BASE_URL}/profile/me`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${TOKEN}` }
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Could not fetch profile.');
            }

            currentUserData = await response.json(); // Save data
            renderProfile(currentUserData);

        } catch (error) {
            loadingEl.innerHTML = `<p style="color: red;">${error.message}</p>`;
        }
    }

    function renderProfile(data) {
        // Hide loading, show view mode
        loadingEl.style.display = 'none';
        showView('view');

        // --- Fill Common Fields ---
        setText('prof-first-name', data.firstName);
        setText('prof-last-name', data.lastName);
        setText('prof-email', data.email);
        setText('prof-dob', data.dob);
        setText('prof-gender', data.gender);

        // --- Show/Hide Role-Specific Sections ---
        if (data.role === 'ROLE_PATIENT') {
            patientViewEl.style.display = 'block';
            doctorViewEl.style.display = 'none';
            patientEditEl.style.display = 'block';
            doctorEditEl.style.display = 'none';
            
            setText('prof-phone', data.phone);
            setText('prof-emergency-contact', data.emergencyContact);
            setText('prof-address', data.address);
        } else if (data.role === 'ROLE_DOCTOR') {
            doctorViewEl.style.display = 'block';
            patientViewEl.style.display = 'none';
            doctorEditEl.style.display = 'block';
            patientEditEl.style.display = 'none';
            
            setText('prof-specialization', data.specialization);
            setText('prof-license-no', data.licenseNo);
            setText('prof-hospital-name', data.hospitalName);
        }
    }

    // --- 2. Handle "Edit" Button Click ---
    editProfileBtn.addEventListener('click', () => {
        // Populate the edit form with the current data
        setValue('edit-first-name', currentUserData.firstName);
        setValue('edit-last-name', currentUserData.lastName);
        setValue('edit-dob', currentUserData.dob);
        setValue('edit-gender', currentUserData.gender);

        if (currentUserData.role === 'ROLE_PATIENT') {
            setValue('edit-phone', currentUserData.phone);
            setValue('edit-emergency-contact', currentUserData.emergencyContact);
            setValue('edit-address', currentUserData.address);
        } else if (currentUserData.role === 'ROLE_DOCTOR') {
            // Some fields are readonly
            setValue('edit-specialization', currentUserData.specialization);
            setValue('edit-license-no', currentUserData.licenseNo);
            setValue('edit-hospital-name', currentUserData.hospitalName);
        }
        
        // Show the edit form
        showView('edit');
    });

    // --- 3. Handle "Cancel" Button Click ---
    cancelEditBtn.addEventListener('click', () => {
        profileError.style.display = 'none';
        showView('view'); // Just switch back to view mode
    });

    // --- 4. Handle "Save" Form Submission ---
    editModeEl.addEventListener('submit', async (e) => {
        e.preventDefault();
        profileError.style.display = 'none';
        
        // Collect updated data from the form
        let updatedData = {
            firstName: document.getElementById('edit-first-name').value,
            lastName: document.getElementById('edit-last-name').value,
            dob: document.getElementById('edit-dob').value,
            gender: document.getElementById('edit-gender').value,
        };

        if (currentUserData.role === 'ROLE_PATIENT') {
            updatedData.phone = document.getElementById('edit-phone').value;
            updatedData.emergencyContact = document.getElementById('edit-emergency-contact').value;
            updatedData.address = document.getElementById('edit-address').value;
        } else if (currentUserData.role === 'ROLE_DOCTOR') {
            updatedData.hospitalName = document.getElementById('edit-hospital-name').value;
            // Add other editable doctor fields if any
        }
        
        try {
            // Send the PUT request to the new backend endpoint
            const response = await fetch(`${API_BASE_URL}/profile/me`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${TOKEN}`
                },
                body: JSON.stringify(updatedData)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Failed to save profile.');
            }
            
            currentUserData = await response.json(); // Get the saved data back
            renderProfile(currentUserData); // Re-render the view mode
            showView('view'); // Switch to view mode

        } catch (error) {
            profileError.textContent = error.message;
            profileError.style.display = 'block';
        }
    });

    // --- Initial Load ---
    fetchMyProfile();
});