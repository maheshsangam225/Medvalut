console.log("patient-view-prescriptions.js loaded");

document.addEventListener("DOMContentLoaded", () => {
    if (!TOKEN) return;

    loadPatientPrescriptions();
});

async function loadPatientPrescriptions() {
    const container = document.getElementById("prescription-container");
    container.innerHTML = "Loading...";

    try {
        const res = await fetch(`${API_BASE_URL}/prescriptions/patient`, {
            headers: { "Authorization": `Bearer ${TOKEN}` }
        });

        if (!res.ok) throw new Error(await res.text());

        const prescriptions = await res.json();

        console.log("Patient prescriptions:", prescriptions);

        if (!prescriptions.length) {
            container.innerHTML = "<p>No prescriptions found.</p>";
            return;
        }

        container.innerHTML = "";

        prescriptions.forEach(p => {
            const meds = p.medicines || [];

            container.innerHTML += `
                <div class="prescription-box">

                    <h3>Prescription #${p.id}</h3>
                    <p><strong>Date:</strong> ${p.createdAt || "N/A"}</p>
                    <p><strong>Doctor:</strong> ${p.doctor ? p.doctor.firstName + " " + p.doctor.lastName : "N/A"}</p>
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
                                </tr>`).join("")}
                        </tbody>
                    </table>

                    ${p.documentPath ? `
                        <button class="btn-download" onclick="downloadFile('${p.documentPath}')">
                            Download Attachment
                        </button>
                    ` : `<p><em>No document uploaded.</em></p>`}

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