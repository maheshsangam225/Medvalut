const urlParams = new URLSearchParams(window.location.search);
const appointmentId = urlParams.get("appointmentId");

document.addEventListener("DOMContentLoaded", () => {
    if (!TOKEN) return;

    console.log("appointmentId =", appointmentId);

    loadPrescriptions();
});

async function loadPrescriptions() {
    const container = document.getElementById("prescription-container");
    container.innerHTML = "Loading...";

    try {
        const res = await fetch(`${API_BASE_URL}/prescriptions/doctor`, {
            headers: { Authorization: `Bearer ${TOKEN}` }
        });

        if (!res.ok) throw new Error(await res.text());

        const allPrescriptions = await res.json();

        console.log("All prescriptions:", allPrescriptions);
console.log(appointmentId);
console.log(window.location.href);
        const prescriptions = allPrescriptions.filter(
            p => p.appointment && p.appointment.id == appointmentId
        );

        console.log("Filtered prescriptions:", prescriptions);

        if (prescriptions.length === 0) {
            container.innerHTML = "<p>No prescriptions found for this appointment.</p>";
            return;
        }

        container.innerHTML = "";

        prescriptions.forEach(p => {
            const meds = p.medicines || [];

            container.innerHTML += `
                <div class="prescription-box">
                    <h3>Prescription #${p.id}</h3>
                    <p><strong>Date:</strong> ${p.createdAt || "N/A"}</p>
                    <p><strong>Diagnosis:</strong> ${p.diagnosis}</p>
                    <p><strong>Notes:</strong> ${p.notes}</p>

                    <h4>Medicines</h4>

                    <table class="medicine-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Dosage</th>
                                <th>Frequency</th>
                                <th>Duration (Days)</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${meds.map(m => `
                                <tr>
                                    <td>${m.name}</td>
                                    <td>${m.dosage}</td>
                                    <td>${m.frequency}</td>
                                    <td>${m.duration}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>

                    ${p.documentPath
                        ? `<button class="btn-download" onclick="downloadFile('${p.documentPath}')">Download Attachment</button>`
                        : `<p><em>No document uploaded.</em></p>`
                    }
                </div>
            `;
        });

    } catch (err) {
        container.innerHTML = `<p style="color:red">${err.message}</p>`;
    }
}

function downloadFile(path) {
    window.open(`${API_BASE_URL}${path}`, "_blank");
}