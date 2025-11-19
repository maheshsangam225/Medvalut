document.addEventListener("DOMContentLoaded", async () => {
  console.log("🚨 Patient Emergency Page Loaded");

  const API_BASE_URL = "http://localhost:8080/api";
  const TOKEN = localStorage.getItem("token");
  const tbody = document.getElementById("emergency-tbody");
  const newBtn = document.getElementById("new-emergency-btn");

  if (!TOKEN) {
    alert("Session expired. Please log in again.");
    window.location.href = "login.html";
    return;
  }

  // 🔹 Load all emergencies for this patient
  async function loadEmergencies() {
    try {
      const res = await fetch(`${API_BASE_URL}/emergency/patient`, {
        headers: { Authorization: `Bearer ${TOKEN}` },
      });

      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();

      if (!data.length) {
        tbody.innerHTML = `<tr><td colspan="5">No emergency requests found.</td></tr>`;
        return;
      }

      tbody.innerHTML = data.map(e => `
        <tr>
          <td>${e.id}</td>
          <td>${e.description || "No details provided"}</td>
          <td>${new Date(e.requestTime).toLocaleString()}</td>
          <td><span class="status status-${e.status.toLowerCase()}">${e.status}</span></td>
          <td>${e.respondedBy ? e.respondedBy.firstName + " " + e.respondedBy.lastName : "—"}</td>
        </tr>
      `).join('');
    } catch (err) {
      tbody.innerHTML = `<tr><td colspan="5" style="color:red;">${err.message}</td></tr>`;
    }
  }

  // 🔹 Handle "Create Emergency" button
  newBtn.addEventListener("click", async () => {
    const confirmSend = confirm("🚨 Are you sure you want to create an emergency request?");
    if (!confirmSend) return;

    const description = prompt("Please describe your emergency (optional):") || "No details provided.";

    try {
      const res = await fetch(`${API_BASE_URL}/emergency/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify(description),
      });

      if (!res.ok) throw new Error(await res.text());
      alert("✅ Emergency request created successfully!");
      loadEmergencies();
    } catch (err) {
      alert(`❌ ${err.message}`);
    }
  });

  // 🔹 Initial load
  loadEmergencies();
});