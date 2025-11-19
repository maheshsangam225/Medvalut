document.addEventListener("DOMContentLoaded", async () => {
  console.log("🏁 Editable Profile Loaded");

  const API_BASE_URL = "http://localhost:8080/api";
  const TOKEN =  localStorage.getItem("token");
  const USER = JSON.parse(localStorage.getItem("user"));

  if (!TOKEN || !USER) {
    console.error("❌ No token or user info found. Redirecting...");
    window.location.href = "login.html";
    return;
  }

  const role = USER.role;
  const profileFields = document.getElementById("profile-fields");
  const editBtn = document.getElementById("edit-btn");
  const saveBtn = document.getElementById("save-btn");
  const profileMsg = document.getElementById("profile-message");
  const dashboardLink = document.getElementById("dashboard-link");
  const appointmentsLink = document.getElementById("appointments-link");

  // Role-based link setup
  if (role === "ROLE_DOCTOR") {
    dashboardLink.href = "doctor-dashboard.html";
    appointmentsLink.href = "doctor-appointments.html";
  } else {
    dashboardLink.href = "patient-dashboard.html";
    appointmentsLink.href = "patient-appointments.html";
  }

  // Choose API endpoint
  const profileEndpoint =
    role === "ROLE_DOCTOR"
      ? `${API_BASE_URL}/doctors/profile`
      : `${API_BASE_URL}/patients/profile`;

  const updateEndpoint =
    role === "ROLE_DOCTOR"
      ? `${API_BASE_URL}/doctors/update`
      : `${API_BASE_URL}/patients/update`;

  // Fetch profile
  try {
    const res = await fetch(profileEndpoint, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    renderProfile(data);
  } catch (err) {
    profileFields.innerHTML = `<p style="color:red;">❌ Failed to load profile: ${err.message}</p>`;
  }

  // Render profile form
  function renderProfile(data) {
    let html = `
      <div class="form-group">
        <label>First Name</label>
        <input type="text" id="firstName" value="${data.firstName || ""}" disabled>
      </div>
      <div class="form-group">
        <label>Last Name</label>
        <input type="text" id="lastName" value="${data.lastName || ""}" disabled>
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" id="email" value="${data.email || ""}" disabled>
      </div>
      <div class="form-group">
        <label>Gender</label>
        <input type="text" id="gender" value="${data.gender || ""}" disabled>
      </div>
      <div class="form-group">
        <label>Date of Birth</label>
        <input type="date" id="dob" value="${data.dob || data.dateOfBirth || ""}" disabled>
      </div>
    `;

    if (role === "ROLE_DOCTOR") {
      html += `
        <div class="form-group">
          <label>Specialisation</label>
          <input type="text" id="specialisation" value="${data.specialisation || ""}" disabled>
        </div>
        <div class="form-group">
          <label>License No</label>
          <input type="text" id="licenseNo" value="${data.licenseNo || ""}" disabled>
        </div>
        <div class="form-group">
          <label>Hospital Name</label>
          <input type="text" id="hospitalName" value="${data.hospitalName || ""}" disabled>
        </div>`;
    } else {
      html += `
        <div class="form-group">
          <label>Address</label>
          <input type="text" id="address" value="${data.address || ""}" disabled>
        </div>
        <div class="form-group">
          <label>Phone Number</label>
          <input type="text" id="phone" value="${data.phone || data.phoneNumber || ""}" disabled>
        </div>
        <div class="form-group">
          <label>Emergency Contact</label>
          <input type="text" id="emergencyContact" value="${data.emergencyContact || ""}" disabled>
        </div>`;
    }

    profileFields.innerHTML = html;
  }

  // Edit button: enable inputs
  editBtn.addEventListener("click", () => {
    document.querySelectorAll("#profile-fields input").forEach((input) => {
      if (input.id !== "email") input.disabled = false; // keep email readonly
    });
    editBtn.style.display = "none";
    saveBtn.style.display = "inline-block";
  });

  // Save button: send updated data
  document.getElementById("profile-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const updatedData = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      gender: document.getElementById("gender").value,
      dateOfBirth: document.getElementById("dob").value,
      email: document.getElementById("email").value,
    };

    if (role === "ROLE_DOCTOR") {
      updatedData.specialisation = document.getElementById("specialisation").value;
      updatedData.licenseNo = document.getElementById("licenseNo").value;
      updatedData.hospitalName = document.getElementById("hospitalName").value;
    } else {
      updatedData.address = document.getElementById("address").value;
      updatedData.phoneNumber = document.getElementById("phone").value;
      updatedData.emergencyContact = document.getElementById("emergencyContact").value;
    }

    try {
      const res = await fetch(updateEndpoint, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify(updatedData),
      });

      if (!res.ok) throw new Error(await res.text());

      profileMsg.textContent = "✅ Profile updated successfully!";
      profileMsg.style.color = "green";
      profileMsg.style.display = "block";

      document.querySelectorAll("#profile-fields input").forEach((input) => (input.disabled = true));
      editBtn.style.display = "inline-block";
      saveBtn.style.display = "none";
    } catch (err) {
      profileMsg.textContent = `❌ Failed to update: ${err.message}`;
      profileMsg.style.color = "red";
      profileMsg.style.display = "block";
    }
  });
});