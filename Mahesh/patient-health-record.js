document.addEventListener("DOMContentLoaded", async () => {
    console.log("🏁 Health Records Page Loaded");

    const API_BASE_URL = "http://localhost:8080/api";
    const TOKEN = localStorage.getItem("token") || localStorage.getItem("medvault-token");

    const container = document.getElementById("records-container");

    if (!TOKEN) {
        container.innerHTML = `<p style="color:red;">Not logged in. Please login again.</p>`;
        return;
    }

    try {
        const res = await fetch(`${API_BASE_URL}/medical-record/patient`, {
            headers: { "Authorization": `Bearer ${TOKEN}` }
        });

        if (!res.ok) throw new Error(await res.text());

        const records = await res.json();
        console.log("📄 Records:", records);

        if (records.length === 0) {
            container.innerHTML = `<p>No health records found.</p>`;
            return;
        }
     
        container.innerHTML = records.map(r => `
            <div class="record-card">
                <h4>📌 Health Record #${r.id}</h4>

                <p><strong>Blood Group:</strong> ${r.bloodGroup || "N/A"}</p>
                <p><strong>Age:</strong> ${r.age || "N/A"}</p>
                <p><strong>Last Updated:</strong> ${r.createdAt ? r.createdAt.substring(0,10) : "N/A"}</p>

                <button class="btn btn-primary" onclick="viewRecord(${r.id})">
                    <i class="fas fa-eye"></i> View / Edit
                </button>
            </div>
        `).join("");

    } catch (err) {
        container.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
    }
});

function viewRecord(id) {
    // Future implementation
    window.location.href = `view-health-record.html?id=${id}`;
}