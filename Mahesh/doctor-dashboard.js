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
            const appointmentDate = (app.appointmentDate)
            let actions = ''
            if(app.status==='PENDING'){
                actions = `           
                     <button class = "btn-accept" data-id= "${app.id}"> Accept </buton>
                 <button class = "btn-reject" data-id= "${app.id}"> Reject </buton>

        `;
            }
        else {
            actions =  `
            <span class = "status status-${app.status.toLowerCase()}"> "${app.status}</span>

            `;
        }
            
            const row = `
                <tr>
                    <td>${patientName}</td>
                    <td>${app.appointmentDate || 'N/A'}</td>
                    <td>${app.time || 'N/A'}</td>
                    <td>${app.reason || 'N/A'}</td>
                    <td>${actions} </td>
                </tr>
            `;
            appointmentsTbody.innerHTML += row;
        });
        attachActionButtons();

    }
function attachActionButtons() {
    document.querySelectorAll('.btn-accept').forEach(btn => {
        btn.addEventListener('click', () => updateAppointmentStatus(btn.dataset.id, 'CONFIRMED'));
    });

    document.querySelectorAll('.btn-reject').forEach(btn => {
        btn.addEventListener('click', () => updateAppointmentStatus(btn.dataset.id, 'REJECTED'));
    });
}

async function updateAppointmentStatus(appointmentId, newStatus) {
    try {
        const response = await fetch(`${API_BASE_URL}/appointments/${appointmentId}/status?status=${newStatus}`, {
            method: 'PUT',
            headers: { 'Authorization':` Bearer ${TOKEN}` }
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Failed to update appointment.');
        }

        alert(`Appointment ${newStatus.toLowerCase()} successfully!`);
        fetchDoctorAppointments(); // Refresh the table
    } catch(error) {
        alert(`Error: ${error.message}`);
        console.log(error.message);
    }
}
    // --- Initial Load ---
    fetchDoctorAppointments();
});
