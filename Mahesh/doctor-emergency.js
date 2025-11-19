document.addEventListener("DOMContentLoaded", async () => {
  const API_BASE_URL = "http://localhost:8080/api";
  const TOKEN = localStorage.getItem("token");
  const tbody = document.getElementById("emergency-tbody");

  try {
    const res = await fetch(`${API_BASE_URL}/emergency/all`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    const data = await res.json();
    console.log("Emergency requests:", data);

    if (!data.length) {
      tbody.innerHTML = '<tr><td colspan="5">No emergency requests found.</td></tr>';
      return;
    }

    tbody.innerHTML = data.map(r => `
      <tr>
        <td>${r.patient ? r.patient.firstName + " " + r.patient.lastName : "N/A"}</td>
        <td>${r.description || "No details"}</td>
        <td>${r.requestTime.replace("T", " ").substring(0, 19)}</td>
        <td><span class="status status-${r.status.toLowerCase()}">${r.status}</span></td>
        <td>
          ${r.status === "PENDING"
            ? `<button class="btn-respond" data-id="${r.id}">Respond</button>`
            : r.status === "RESPONDED"
            ? `<button class="btn-resolve" data-id="${r.id}">Resolve</button>`
            : `<span>—</span>`}
        </td>
      </tr>
    `).join("");

    attachButtons();
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="5" style="color:red;">${err.message}</td></tr>`;
  }

  function attachButtons() {
    document.querySelectorAll(".btn-respond").forEach(btn =>
      btn.addEventListener("click", () => updateStatus(btn.dataset.id, "RESPONDED"))
    );
    document.querySelectorAll(".btn-resolve").forEach(btn =>
      btn.addEventListener("click", () => updateStatus(btn.dataset.id, "RESOLVED"))
    );
  }

  async function updateStatus(id, status) {
    try {
      const res = await fetch(`${API_BASE_URL}/emergency/${id}/status?status=${status}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${TOKEN}` },
      });
      if (!res.ok) throw new Error(await res.text());
      alert(`Emergency marked as ${status}`);
      location.reload();
    } catch (err) {
      alert(`❌ ${err.message}`);
    }
  }
});