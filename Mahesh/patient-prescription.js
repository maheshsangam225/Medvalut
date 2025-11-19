const API_BASE = "http://localhost:8080/api/prescriptions";

document.addEventListener("DOMContentLoaded", loadPrescriptions);

async function loadPrescriptions() {
    const token = localStorage.getItem("token");

    try {
        const response = await fetch(`${API_BASE}/patient`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) throw new Error("Failed to load prescriptions");

        const list = await response.json();
        renderPrescriptions(list);

    } catch (err) {
        document.getElementById("prescription-list").innerHTML =
            `<p style="color:red;">Error: ${err.message}</p>`;
    }
}

function renderPrescriptions(prescriptions) {
    const container = document.getElementById("prescription-list");

    if (prescriptions.length === 0) {
        container.innerHTML = `<p>No prescriptions found.</p>`;
        return;
    }

    container.innerHTML = "";

    prescriptions.forEach(p => {
        const card = document.createElement("div");
        card.classList.add("record-card");

        // Medicines list formatting
        const medsList = p.medicines && p.medicines.length > 0
            ? p.medicines.map(m =>
                `<li><strong>${m.name}</strong> — ${m.dosage}, ${m.frequency}, ${m.duration}</li>`
            ).join("")
            : "<li>No medicines listed</li>";

        // Document button
        const docBtn = p.documentPath
            ? `<a class="btn btn-primary" href="http://localhost:8080/${p.documentPath}" download>
                    <i class="fas fa-download"></i> Download Document
               </a>`
            : `<span style="color:#888;">No file uploaded</span>`;

        card.innerHTML = `
            <h3>📄 Prescription #${p.id}</h3>

            <p><strong>Doctor:</strong> Dr. ${p.doctor.firstName} ${p.doctor.lastName}</p>
            <p><strong>Date:</strong> ${p.createdAt?.replace("T", " ").substring(0,16)}</p>

            <hr>

            <p><strong>Diagnosis:</strong><br>${p.diagnosis}</p>

            <p><strong>Notes:</strong><br>${p.notes || "—"}</p>

            <div style="margin-top:10px;">
                <strong>Medicines:</strong>
                <ul>
                    ${medsList}
                </ul>
            </div>

            <div style="margin-top: 12px;">
                ${docBtn}
            </div>
        `;

        container.appendChild(card);
    });
}