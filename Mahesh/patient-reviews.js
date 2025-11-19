document.addEventListener("DOMContentLoaded", async () => {
  console.log("🏁 Patient Reviews Loaded");

  const API_BASE_URL = "http://localhost:8080/api";
  const TOKEN = localStorage.getItem("token");

  if (!TOKEN) {
    window.location.href = "login.html";
    return;
  }

  const appointmentSelect = document.getElementById("appointment-select");
  const reviewForm = document.getElementById("review-form");
  const msg = document.getElementById("review-msg");

  // 🔹 Fetch completed appointments that have NOT been reviewed
  try {
    const res = await fetch(`${API_BASE_URL}/appointments/patient`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    if (!res.ok) throw new Error(await res.text());
    const appointments = await res.json();

    // Only completed appointments
    const completed = appointments.filter(a => a.status === "COMPLETED");

    const notReviewed = [];
    for (const app of completed) {
      const check = await fetch(`${API_BASE_URL}/reviews/check/${app.id}`, {
        headers: { Authorization: `Bearer ${TOKEN}` },
      });
      const exists = await check.json();
      if (!exists) notReviewed.push(app);
    }

    if (!notReviewed.length) {
      appointmentSelect.innerHTML = '<option value="">No pending reviews — all done!</option>';
      reviewForm.querySelector("button[type='submit']").disabled = true;
      return;
    }

    // Populate dropdown
    appointmentSelect.innerHTML = '<option value="">Select appointment...</option>';
    notReviewed.forEach(a => {
      appointmentSelect.innerHTML += `
        <option value="${a.id}">Dr. ${a.doctor.firstName} ${a.doctor.lastName} — ${a.appointmentDate}</option>
      `;
    });
  } catch (err) {
    appointmentSelect.innerHTML = `<option>Error loading appointments</option>`;
  }

  // 🔹 Submit review
  reviewForm.addEventListener("submit", async e => {
    e.preventDefault();

    const appointmentId = appointmentSelect.value;
    const rating = document.getElementById("rating").value;
    const comment = document.getElementById("comment").value;

    try {
      const res = await fetch(`${API_BASE_URL}/reviews/add/${appointmentId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({ rating, comment }),
      });

      if (!res.ok) throw new Error(await res.text());

      msg.textContent = "✅ Review submitted successfully!";
      msg.style.color = "green";
      msg.style.display = "block";

      // Disable form after submission
      reviewForm.reset();
      reviewForm.querySelector("button[type='submit']").disabled = true;
      appointmentSelect.innerHTML = '<option value="">Thank you! Review added.</option>';
    } catch (err) {
      msg.textContent = `❌ ${err.message}`;
      msg.style.color = "red";
      msg.style.display = "block";
    }
  });
});