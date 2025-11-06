// This script runs ONLY on doctor-dashboard.html

document.addEventListener('DOMContentLoaded', () => {
    // These variables are loaded from the shared dashboard.js
    if (typeof TOKEN === 'undefined') return;

    const appointmentsTbody = document.getElementById('appointments-tbody');

    // --- 1. Fetch and Display Doctor's Appointments ---
    async function fetchDoctorAppointments() {
        try {
            // Calls /api/appointments/doctor from your AppointmentController
            const response = await fetch(`${API_BASE_URL}/appointments/doctor`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${TOKEN}` // Send the JWT token
                }
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Could not fetch appointments.');
            }

            const appointments = await response.json();
            renderAppointments(appointments);

        } catch (error) {
            appointmentsTbody.innerHTML = `<tr><td colspan="5" style="color: red;">${error.message}</td></tr>`;
        }
    }

    function renderAppointments(appointments) {
        if (!appointments || appointments.length === 0) {
            appointmentsTbody.innerHTML = '<tr><td colspan="5">No appointments found.</td></tr>';
            return;
        }

        appointmentsTbody.innerHTML = ''; // Clear loading message
        appointments.forEach(app => {
            // This assumes your backend returns the full Patient object nested
            const patientName = (app.patient && app.patient.firstName) ? app.patient.firstName : 'N/A';
            const row = `
                <tr>
                    <td>${patientName}</td>
                    <td>${app.date || 'N/A'}</td>
                    <td>${app.time || 'N/A'}</td>
                    <td>${app.reason || 'N/A'}</td>
                    <td><span class="status status-${(app.status || 'pending').toLowerCase()}">${app.status || 'N/A'}</span></td>
                </tr>
            `;
            appointmentsTbody.innerHTML += row;
        });
    }

    // --- Initial Load ---
    fetchDoctorAppointments();
});