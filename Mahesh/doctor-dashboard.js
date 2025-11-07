// doctor-dashboard.js
document.addEventListener("DOMContentLoaded", async () => {
  if (typeof TOKEN === "undefined") return;

  const pendingCount = document.getElementById("pending-count");
  const confirmedCount = document.getElementById("confirmed-count");
  const totalCount = document.getElementById("total-count");

  try {
    const res = await fetch(`${API_BASE_URL}/appointments/doctor`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    if (!res.ok) throw new Error("Failed to fetch appointments");

    const data = await res.json();

    const pending = data.filter(a => a.status === "PENDING").length;
    const confirmed = data.filter(a => a.status === "CONFIRMED").length;
    const total = data.length;

    pendingCount.textContent = pending;
    confirmedCount.textContent = confirmed;
    totalCount.textContent = total;
  } catch (err) {
    console.error("Dashboard summary error:", err.message);
    pendingCount.textContent = confirmedCount.textContent = totalCount.textContent = "0";
  }
});