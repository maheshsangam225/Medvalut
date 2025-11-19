document.addEventListener('DOMContentLoaded', async () => {
  console.log("🏁 Doctor Dashboard Loaded");

  const API_BASE_URL = "http://localhost:8080/api";
  const TOKEN = localStorage.getItem('token') || localStorage.getItem('medvault-token');

  if (!TOKEN) {
    window.location.href = "login.html";
    return;
  }

  const recentAppointmentsBody = document.getElementById('recent-appointments');
  const recentEmergenciesBody = document.getElementById('recent-emergencies');
  const pendingCountEl = document.getElementById('pending-count');
  const confirmedCountEl = document.getElementById('confirmed-count');
  const totalCountEl = document.getElementById('total-count');

  try {
    // 1️⃣ Fetch appointments
    const res = await fetch(`${API_BASE_URL}/appointments/doctor`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    if (!res.ok) throw new Error('Failed to fetch appointments');
    const appointments = await res.json();

    // Update summary counts
    const total = appointments.length;
    const pending = appointments.filter(a => a.status === 'PENDING').length;
    const confirmed = appointments.filter(a => a.status === 'CONFIRMED').length;

    totalCountEl.textContent = total;
    pendingCountEl.textContent = pending;
    confirmedCountEl.textContent = confirmed;

    // Show recent 5 appointments
    const latestAppointments = appointments
      .sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate))
      .slice(0, 5);

    recentAppointmentsBody.innerHTML = latestAppointments.map(a => `
      <tr>
        <td>${a.patient ? a.patient.firstName + " " + a.patient.lastName : "N/A"}</td>
        <td>${a.appointmentDate || "N/A"}</td>
        <td>${a.time || "N/A"}</td>
        <td><span class="status status-${a.status.toLowerCase()}">${a.status}</span></td>
      </tr>
    `).join('');

  } catch (err) {
    console.error("❌ Error fetching appointments:", err.message);
    recentAppointmentsBody.innerHTML = `<tr><td colspan="4" style="color:red;">${err.message}</td></tr>`;
  }

  // 2️⃣ Fetch recent emergencies
  try {
    const res2 = await fetch(`${API_BASE_URL}/emergency/all`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    if (!res2.ok) throw new Error('Failed to fetch emergencies');
    const emergencies = await res2.json();

    if (!emergencies.length) {
      recentEmergenciesBody.innerHTML = `<tr><td colspan="4">No emergency requests found.</td></tr>`;
      return;
    }

    const latestEmergencies = emergencies
      .sort((a, b) => new Date(b.requestTime) - new Date(a.requestTime))
      .slice(0, 5);

    recentEmergenciesBody.innerHTML = latestEmergencies.map(e => `
      <tr>
        <td>${e.patient ? e.patient.firstName + " " + e.patient.lastName : "Unknown"}</td>
        <td>${e.description || "No details"}</td>
        <td>${new Date(e.requestTime).toLocaleString()}</td>
        <td><span class="status status-${e.status.toLowerCase()}">${e.status}</span></td>
      </tr>
    `).join('');

  } catch (err) {
    console.error("❌ Error fetching emergencies:", err.message);
    recentEmergenciesBody.innerHTML = `<tr><td colspan="4" style="color:red;">${err.message}</td></tr>`;
  }
});