// doctor-appointments.js
document.addEventListener('DOMContentLoaded', () => {
  if (typeof TOKEN === 'undefined') return;

  const tbody = document.getElementById('appointments-tbody');

  // 1️⃣ Fetch all appointments for the doctor
  async function fetchDoctorAppointments() {
    try {
      const response = await fetch(`${API_BASE_URL}/appointments/doctor`, {
        headers: { 'Authorization': `Bearer ${TOKEN}` }
      });

      if (!response.ok) throw new Error(await response.text());
      const appointments = await response.json();
      console.log("Appointments fetched:", appointments);
      renderAppointments(appointments);
    } catch (error) {
      tbody.innerHTML = `<tr><td colspan="5" style="color:red;">${error.message}</td></tr>`;
    }
  }

  // 2️⃣ Render appointment table
  function renderAppointments(appointments) {
    if (!appointments.length) {
      tbody.innerHTML = '<tr><td colspan="5">No appointments found.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    appointments.forEach(app => {
      const patientName = app.patient ? `${app.patient.firstName} ${app.patient.lastName}` : 'N/A';
      let actions = '';

      if (app.status === 'PENDING') {
        actions = `
          <button class="btn-accept" data-id="${app.id}">Accept</button>
          <button class="btn-reject" data-id="${app.id}">Reject</button>
        `;
      } else {
        actions = `<span class="status status-${app.status.toLowerCase()}">${app.status}</span>`;
      }

      tbody.innerHTML += `
        <tr>
          <td>${patientName}</td>
          <td>${app.appointmentDate}</td>
          <td>${app.time}</td>
          <td>${app.reason}</td>
          <td>${actions}</td>
        </tr>
      `;
    });

    attachActionButtons();
  }

  // 3️⃣ Attach Accept / Reject buttons
  function attachActionButtons() {
    document.querySelectorAll('.btn-accept').forEach(btn => {
      btn.addEventListener('click', () => updateAppointmentStatus(btn.dataset.id, 'CONFIRMED'));
    });
    document.querySelectorAll('.btn-reject').forEach(btn => {
      btn.addEventListener('click', () => updateAppointmentStatus(btn.dataset.id, 'REJECTED'));
    });
  }

  // 4️⃣ Update status via backend
  async function updateAppointmentStatus(id, status) {
    try {
      const res = await fetch(`${API_BASE_URL}/appointments/${id}/status?status=${status}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${TOKEN}` },
      });

      if (!res.ok) throw new Error(await res.text());
      alert(`Appointment ${status.toLowerCase()} successfully!`);
      fetchDoctorAppointments();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  }

  // 5️⃣ Initial load
  fetchDoctorAppointments();
});