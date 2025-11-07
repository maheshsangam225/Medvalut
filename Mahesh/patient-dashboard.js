document.addEventListener("DOMContentLoaded", async () => {
  console.log("🏁 Patient Dashboard Loaded");

  const API_BASE_URL = "http://localhost:8080/api";
  const TOKEN = localStorage.getItem("medvault-token") || localStorage.getItem("token");

  if (!TOKEN) {
    console.error("❌ No token found. Redirecting...");
    window.location.href = "login.html";
    return;
  }

  // Get all elements
  const upcomingCount = document.getElementById("upcoming-count");
  const pendingCount = document.getElementById("pending-count");
  const confirmedCount = document.getElementById("confirmed-count");
  const recentBody = document.getElementById("recent-appointments");

  // Safety check
  if (!upcomingCount || !pendingCount || !confirmedCount || !recentBody) {
    console.error("❌ One or more dashboard elements not found in DOM.");
    return;
  }

  try {
    // Fetch all appointments for the patient
    const res = await fetch(`${API_BASE_URL}/appointments/patient`, {
      headers: { Authorization: `Bearer ${TOKEN}`},
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || "Failed to load appointments");
    }

    const data = await res.json();
    console.log("✅ Appointments fetched:", data);

    // --- Summary counters ---
    const pending = data.filter(a => a.status?.toUpperCase() === "PENDING").length;
    const confirmed = data.filter(a => a.status?.toUpperCase() === "CONFIRMED").length;
    const upcoming = data.filter(a => new Date(a.appointmentDate) >= new Date()).length;

    pendingCount.textContent = pending;
    confirmedCount.textContent = confirmed;
    upcomingCount.textContent = upcoming;

    // --- Recent appointments (latest 5 by date) ---
    if (data.length === 0) {
      recentBody.innerHTML = '<tr><td colspan="4">No appointments yet.</td></tr>';
      return;
    }

    const sorted = data.sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate));
    const latest = sorted.slice(0, 5);

    recentBody.innerHTML = latest.map(a => `
      <tr>
        <td>${a.doctor ? "Dr. " + a.doctor.firstName + " " + a.doctor.lastName : "N/A"}</td>
        <td>${a.appointmentDate || "N/A"}</td>
        <td>${a.time ? a.time.substring(0, 5) : "N/A"}</td>
        <td><span class="status status-${a.status.toLowerCase()}">${a.status}</span></td>
      </tr>
    `).join("");
  } catch (err) {
    console.error("❌ Error loading dashboard:", err.message);
    recentBody.innerHTML = `<tr><td colspan="4" style="color:red;">${err.message}</td></tr>`;
    pendingCount.textContent = confirmedCount.textContent = upcomingCount.textContent = "0";
  }
});