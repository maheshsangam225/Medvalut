// patient-dashboard.js
document.addEventListener("DOMContentLoaded", async () => {
  if (typeof TOKEN === "undefined") return;

  const upcomingCount = document.getElementById("upcoming-count");
  const pendingCount = document.getElementById("pending-count");
  const confirmedCount = document.getElementById("confirmed-count");

  try {
    const res = await fetch(`${API_BASE_URL}/appointments/patient`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    if (!res.ok) throw new Error("Failed to load appointments");

    const data = await res.json();

    const pending = data.filter(a => a.status === "PENDING").length;
    const confirmed = data.filter(a => a.status === "CONFIRMED").length;
    const total = data.length;

    pendingCount.textContent = pending;
    confirmedCount.textContent = confirmed;
    upcomingCount.textContent = total;
  } catch (err) {
    pendingCount.textContent = confirmedCount.textContent = upcomingCount.textContent = "0";
    console.error("Error loading dashboard summary:", err.message);
  }
});