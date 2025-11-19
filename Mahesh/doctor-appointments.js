console.log("doctor-appointments.js loaded");

document.addEventListener("DOMContentLoaded", () => {

    if (typeof TOKEN === "undefined") return;

    const tbody = document.getElementById("appointments-tbody");

    const modal = document.getElementById("healthRecordModal");
    const closeModal = document.getElementById("closeModal");
    const saveRecordBtn = document.getElementById("saveRecordBtn");

    let selectedAppointmentId = null;

    closeModal.addEventListener("click", () =>
        modal.classList.add("hidden")
    );

    // Fetch doctor appointments
    async function fetchDoctorAppointments() {
        try {
            const response = await fetch(`${API_BASE_URL}/appointments/doctor`, {
                headers: { Authorization: `Bearer ${TOKEN}` }
            });

            if (!response.ok) throw new Error(await response.text());

            const appointments = await response.json();
            renderAppointments(appointments);

        } catch (err) {
            tbody.innerHTML = `
                <tr><td colspan="5" style="color:red;">${err.message}</td></tr>`;
        }
    }

    function renderAppointments(appointments) {
        if (!appointments.length) {
            tbody.innerHTML = "<tr><td colspan='5'>No appointments found.</td></tr>";
            return;
        }

        tbody.innerHTML = "";

        appointments.forEach(app => {
            const patientName = app.patient
                ? `${app.patient.firstName} ${app.patient.lastName}`
                : "N/A";

            let buttons = "";

            if (app.status === "PENDING") {
                buttons = `
                    <button class="btn-accept" data-id="${app.id}">Accept</button>
                    <button class="btn-reject" data-id="${app.id}">Reject</button>
                `;
            }
            else if (app.status === "CONFIRMED") {
                buttons = `
                    <button class="btn-complete" data-id="${app.id}">Mark Completed</button>
                    <button class="btn-noshow" data-id="${app.id}">No Show</button>
                `;
            }
            else if (app.status === "COMPLETED") {
                buttons = `
                    <button class="btn-primary add-record" data-id="${app.id}">
                        Add Health Record
                    </button>

                    <button class="btn-primary add-prescription" data-id="${app.id}">
                        Add Prescription
                    </button>

                    <button class="btn-primary add-medical-record" data-patient="${app.patient.id}">
                        Add Medical Record
                    </button>

                    <button class="btn-secondary view-record" data-id="${app.id}">
                        View Records
                    </button>

                    <button class="btn-secondary view-prescription" data-id="${app.id}">
                        View Prescriptions
                    </button>
                `;
            }
            else {
                buttons = `
                    <button class="btn-secondary view-record" data-id="${app.id}">
                        View Records
                    </button>
                `;
            }

            tbody.innerHTML += `
                <tr>
                    <td>${patientName}</td>
                    <td>${app.appointmentDate}</td>
                    <td>${app.time}</td>
                    <td>${app.reason}</td>
                    <td>${buttons}</td>
                </tr>
            `;
        });

        attachButtonEvents();
    }

    function attachButtonEvents() {

        document.querySelectorAll(".btn-accept").forEach(btn =>
            btn.addEventListener("click", () =>
                updateStatus(btn.dataset.id, "CONFIRMED")
            )
        );

        document.querySelectorAll(".btn-reject").forEach(btn =>
            btn.addEventListener("click", () =>
                updateStatus(btn.dataset.id, "REJECTED")
            )
        );

        document.querySelectorAll(".btn-complete").forEach(btn =>
            btn.addEventListener("click", () =>
                updateStatus(btn.dataset.id, "COMPLETED")
            )
        );

        document.querySelectorAll(".btn-noshow").forEach(btn =>
            btn.addEventListener("click", () =>
                updateStatus(btn.dataset.id, "NO_SHOW")
            )
        );

        // Add Health Record
        document.querySelectorAll(".add-record").forEach(btn =>
            btn.addEventListener("click", () => {
                selectedAppointmentId = btn.dataset.id;
                modal.classList.remove("hidden");
            })
        );

        // Add Prescription
        document.querySelectorAll(".add-prescription").forEach(btn =>
            btn.addEventListener("click", () => {
                window.location.href = `create-prescription.html?appointmentId=${btn.dataset.id}`;
            })
        );

        // 🚀 NEW: Add Medical Record
        document.querySelectorAll(".add-medical-record").forEach(btn =>
            btn.addEventListener("click", () => {
                const patientId = btn.dataset.patient;
                window.location.href = `medical-record.html?patientId=${patientId}`;
            })
        );

        // View Records
        document.querySelectorAll(".view-record").forEach(btn =>
            btn.addEventListener("click", () =>
                window.location.href = `view-health-records.html?appointmentId=${btn.dataset.id}`
            )
        );

        // View Prescriptions
        document.querySelectorAll(".view-prescription").forEach(btn =>
            btn.addEventListener("click", () =>
                window.location.href = `view-prescriptions.html?appointmentId=${btn.dataset.id}`
            )
        );
    }

    async function updateStatus(id, status) {
        try {
            const res = await fetch(`${API_BASE_URL}/appointments/${id}/status?status=${status}`, {
                method: "PUT",
                headers: { Authorization: `Bearer ${TOKEN}` }
            });

            if (!res.ok) throw new Error(await res.text());
            fetchDoctorAppointments();

        } catch (err) {
            alert(err.message);
        }
    }

    // Save Health Record Modal
    saveRecordBtn.addEventListener("click", async () => {
        const diagnosis = document.getElementById("recordDiagnosis").value;
        const notes = document.getElementById("recordNotes").value;

        if (!diagnosis.trim()) return alert("Diagnosis is required");

        try {
            const res = await fetch(`${API_BASE_URL}/health-record/create/${selectedAppointmentId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${TOKEN}`
                },
                body: JSON.stringify({ diagnosis, notes })
            });

            if (!res.ok) throw new Error(await res.text());

            alert("Health record saved!");
            modal.classList.add("hidden");

            fetchDoctorAppointments();

        } catch (e) {
            alert(e.message);
        }
    });

    fetchDoctorAppointments();
});