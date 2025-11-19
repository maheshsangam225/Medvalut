console.log("medical-record.js loaded");

const API_BASE_URL = "http://localhost:8080/api";
const TOKEN = localStorage.getItem("medvault-token") || localStorage.getItem("token");

document.addEventListener("DOMContentLoaded", () => {
    if (!TOKEN) {
        alert("Please login again.");
        window.location.href = "login.html";
        return;
    }

    const saveBtn = document.getElementById("saveRecordBtn");

    saveBtn.addEventListener("click", async () => {

        let dto = {
            fullName: document.getElementById("fullName").value,
            gender: document.getElementById("gender").value,
            maritalStatus: document.getElementById("maritalStatus").value,
            bloodGroup: document.getElementById("bloodGroup").value,
            age: document.getElementById("age").value,
            address: document.getElementById("address").value,

            adharNumber: document.getElementById("aadhar").value,
            insuranceNumber: document.getElementById("insuranceNumber").value,

            height: document.getElementById("height").value,
            weight: document.getElementById("weight").value,
            bloodPressure: document.getElementById("bloodPressure").value,

            smokingStatus: document.getElementById("smoking").value,
            alcoholStatus: document.getElementById("alcohol").value,
            foodType: document.getElementById("foodType").value,
            sleepHours: document.getElementById("sleepHours").value,
            stressLevel: document.getElementById("stressLevel").value,

            medicalHistory: document.getElementById("medicalHistory").value
        };

        const urlParams = new URLSearchParams(window.location.search);
        const appointmentId = urlParams.get("appointmentId");

        const formData = new FormData();
        formData.append("data", new Blob([JSON.stringify(dto)], { type: "application/json" }));

        const files = document.getElementById("medicalFiles").files;
        for (let i = 0; i < files.length; i++) {
            formData.append("files", files[i]);
        }

        const ENDPOINT = appointmentId
            ? `${API_BASE_URL}/medical-record/doctor/create/${appointmentId}`
            : `${API_BASE_URL}/medical-record/patient/create`;

        try {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                headers: { Authorization: `Bearer ${TOKEN}` },
                body: formData
            });

            if (!res.ok) throw new Error(await res.text());

            alert("Medical record saved successfully!");
            const role = localStorage.getItem(loginData.role);
            if(role=="ROLE_DOCTOR")

            window.location.href = "doctor-appointments.html";
            if(role == "ROLE_PATIENT")
                window.location.href = "patient-appointments-html";

        } catch (err) {
            console.error(err);
            alert("Error: " + err.message);
        }
    });
});