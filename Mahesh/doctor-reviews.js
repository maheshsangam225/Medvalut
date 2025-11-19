document.addEventListener("DOMContentLoaded", async () => {
  const API_BASE_URL = "http://localhost:8080/api";
  const TOKEN = localStorage.getItem("medvault-token") || localStorage.getItem("token");
  if (!TOKEN) return (window.location.href = "login.html");

  const reviewsBody = document.getElementById("reviews-body");
  const avgRatingEl = document.getElementById("average-rating");

  try {
    const res = await fetch(`${API_BASE_URL}/reviews/doctor`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    if (!res.ok) throw new Error(await res.text());
    const reviews = await res.json();

    if (!reviews.length) {
      reviewsBody.innerHTML = "<tr><td colspan='3'>No reviews yet.</td></tr>";
      avgRatingEl.textContent = "0.0";
      return;
    }

    const avg = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);
    avgRatingEl.textContent = avg;

    reviewsBody.innerHTML = reviews
      .map(
        r => `
        <tr>
          <td>${r.patient ? r.patient.firstName + " " + r.patient.lastName : "Anonymous"}</td>
          <td>${"⭐".repeat(r.rating)}</td>
          <td>${r.comment || "-"}</td>
        </tr>`
      )
      .join("");
  } catch (err) {
    reviewsBody.innerHTML = `<tr><td colspan="3" style="color:red;">${err.message}</td></tr>`;
    avgRatingEl.textContent = "0.0";
  }
});