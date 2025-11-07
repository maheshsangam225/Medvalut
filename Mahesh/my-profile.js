document.addEventListener('DOMContentLoaded', () => {
    if (typeof TOKEN === 'undefined') return;

    const profileInfo = document.getElementById('profile-info');
    const role = USER_ROLE; // saved during login

    // Choose correct API endpoint based on role
    const profileEndpoint = role === 'ROLE_DOCTOR'
        ? `${API_BASE_URL}/doctors/profile`
        : `${API_BASE_URL}/patients/profile`;


        const dashboardLink = document.getElementById('dashboard-link');
if (USER_ROLE === 'ROLE_DOCTOR') {
    dashboardLink.href = 'doctor-dashboard.html';
} else {
    dashboardLink.href = 'patient-dashboard.html';
}




    async function fetchProfile() {
        try {
            const response = await fetch(profileEndpoint, {
                headers: { 'Authorization': `Bearer ${TOKEN}` }
            });

            if (!response.ok) throw new Error(await response.text());
            const data = await response.json();

            renderProfile(data);
        } catch (err) {
            // profileInfo.innerHTML = <p class="error-message">Error: `${err.message}`</p>;
        }
    }

    function renderProfile(data) {
        let html = `
            <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Gender:</strong> ${data.gender}</p>
            <p><strong>Date of Birth:</strong> ${data.dateOfBirth}</p>
        `;

        if (role === 'ROLE_DOCTOR') {
            html += `
                <p><strong>Specialization:</strong> ${data.specialisation}</p>
                <p><strong>License No:</strong> ${data.licenseNo}</p>
                <p><strong>Hospital Name:</strong> ${data.hospitalName}</p>
            `;
        } else if (role === 'ROLE_PATIENT') {
            html += `
                <p><strong>Address:</strong> ${data.address}</p>
                <p><strong>Phone:</strong> ${data.phoneNumber}</p>
                <p><strong>Emergency Contact:</strong> ${data.emergencyContact}</p>
            `;
        }

        profileInfo.innerHTML = html;
    }

    fetchProfile();
});