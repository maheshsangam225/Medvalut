document.addEventListener("DOMContentLoaded", () => {
    console.log("🏁 Add Health Record Loaded");

    const API_BASE_URL = "http://localhost:8080/api";
    const TOKEN = localStorage.getItem("token") || localStorage.getItem("medvault-token");

    const saveBtn = document.getElementById("saveRecordBtn");

    saveBtn.addEventListener("click", async () => {
        const formData = new FormData();

        // --- BASIC INFO ---
        formData.append("fullName", document.getElementById("fullName").value);
        formData.append("age", document.getElementById("age").value);
        formData.append("maritalStatus", document.getElementById("maritalStatus").value);
        formData.append("bloodGroup", document.getElementById("bloodGroup").value);
        formData.append("gender", document.getElementById("gender").value);

        // --- IDENTIFICATION ---
        formData.append("patientId", document.getElementById("pId").value);
        formData.append("adharNumber", document.getElementById("adharNumber").value);
        formData.append("insuranceNumber", document.getElementById("insuranceNumber").value);

        // --- CURRENT HEALTH ---
        formData.append("height", document.getElementById("height").value);
        formData.append("weight", document.getElementById("weight").value);
        formData.append("bmi", document.getElementById("bmi").value);
        formData.append("bloodPressure", document.getElementById("bloodPressure").value);

        // --- LIFESTYLE ---
        formData.append("smokingStatus", document.getElementById("smokingStatus").value);
        formData.append("alcoholStatus", document.getElementById("alcoholStatus").value);
        formData.append("foodType", document.getElementById("foodType").value);
        formData.append("sleepHours", document.getElementById("sleepHours").value);
        formData.append("stressLevel", document.getElementById("stressLevel").value);

        // --- MEDICAL HISTORY ---
        formData.append("medicalHistory", document.getElementById("medicalHistory").value);

        const fileInput = document.getElementById("medicalFile");
        if (fileInput.files.length > 0) {
            formData.append("file", fileInput.files[0]);
        }

        try {
            const res = await fetch(`${API_BASE_URL}/medical-record/doctor/create/${appointmentId}`, {
                method: "POST",
                headers: { Authorization: `Bearer ${TOKEN}` },
                body: formData
            });

            if (!res.ok) throw new Error(await res.text());

            alert("🎉 Health record added successfully!");
            window.location.href = "patient-health-records.html";

        } catch (err) {
            console.log(err.message);
            alert("❌ Failed: " + err.message);
        }
    });
});