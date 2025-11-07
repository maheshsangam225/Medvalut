
document.addEventListener('DOMContentLoaded', async () => {
  console.log("🏁 Doctor Dashboard Loaded");

  // --- 1️⃣ Load token & constants
  const API_BASE_URL = "http://localhost:8080/api";
  const TOKEN = localStorage.getItem('medvault-token') || localStorage.getItem('token');

  if (!TOKEN) {
    console.error("❌ No token found. Redirecting to login...");
    window.location.href = "login.html";
    return;
  }

  // --- 2️⃣ Element references
  const recentBody = document.getElementById('recent-appointments');
  const pendingCountEl = document.getElementById('pending-count');
  const confirmedCountEl = document.getElementById('confirmed-count');
  const totalCountEl = document.getElementById('total-count');

  try {
    // --- 3️⃣ Fetch doctor’s appointments
    const res = await fetch(`${API_BASE_URL}/appointments/doctor`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || "Failed to fetch appointments");
    }

    const data = await res.json();
    console.log("✅ Appointments fetched:", data);

    // --- 4️⃣ Update counts
    const total = data.length;
    const pending = data.filter(a => a.status?.toUpperCase() === 'PENDING').length;
    const confirmed = data.filter(a => a.status?.toUpperCase() === 'CONFIRMED').length;

    totalCountEl.textContent = total;
    pendingCountEl.textContent = pending;
    confirmedCountEl.textContent = confirmed;

    // --- 5️⃣ Recent 5 appointments
    if (!data.length) {
      recentBody.innerHTML = '<tr><td colspan="4">No appointments found.</td></tr>';
      return;
    }

    const sorted = data.sort((a, b) =>
      new Date(b.appointmentDate) - new Date(a.appointmentDate)
    );
    const latest = sorted.slice(0, 5);

    recentBody.innerHTML = latest.map(a => `
      <tr>
        <td>${a.patient ? `${a.patient.firstName} ${a.patient.lastName}` : "N/A"}</td>
        <td>${a.appointmentDate || "N/A"}</td>
        <td>${a.time ? a.time.substring(0, 5) : "N/A"}</td>
        <td><span class="status status-${a.status?.toLowerCase()}">${a.status}</span></td>
      </tr>
    `).join('');

  } catch (err) {
    console.error("❌ Fetch failed:", err.message);
    recentBody.innerHTML = `<tr><td colspan="4" style="color:red;">${err.message}</td></tr>`;
  }
});
