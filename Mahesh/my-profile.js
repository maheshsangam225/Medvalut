document.addEventListener('DOMContentLoaded', async () => {
  console.log("🏁 Profile page loaded");

  // ✅ 1. Load essentials
  const TOKEN = localStorage.getItem('medvault-token') || localStorage.getItem('token');
  const USER_DATA = JSON.parse(localStorage.getItem('user'));
  const USER_ROLE = USER_DATA?.role;
  const API_BASE_URL = 'http://localhost:8080/api';

  const profileInfo = document.getElementById('profile-info');
  const dashboardLink = document.getElementById('dashboard-link');

  // ✅ 2. Verify login
  if (!TOKEN || !USER_ROLE) {
    console.error("❌ Missing token or role. Redirecting to login...");
    profileInfo.innerHTML = `<p style="color:red;">You are not logged in. Please log in again.</p>`;
    setTimeout(() => (window.location.href = "login.html"), 1500);
    return;
  }

  // ✅ 3. Set dashboard link based on role
  if (USER_ROLE === "ROLE_DOCTOR") {
    dashboardLink.href = "doctor-dashboard.html";
  } else if (USER_ROLE === "ROLE_PATIENT") {
    dashboardLink.href = "patient-dashboard.html";
  } else {
    console.warn("⚠ Unknown role:", USER_ROLE);
  }

  // ✅ 4. Determine correct endpoint
  const profileEndpoint =
    USER_ROLE === "ROLE_DOCTOR"
      ? `${API_BASE_URL}/doctors/profile`
      : `${API_BASE_URL}/patients/profile`;

  console.log(`🔗 Fetching profile for ${USER_ROLE} from ${profileEndpoint}`);

  // ✅ 5. Fetch and handle errors
  try {
    const response = await fetch(profileEndpoint, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    console.log("🔍 Response status:", response.status);

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`(${response.status}) ${errText || "Failed to load profile"}`);
    }

    const data = await response.json();
    console.log("✅ Profile data:", data);

    renderProfile(data);
  } catch (err) {
    console.error("❌ Fetch failed:", err);
    profileInfo.innerHTML = `<p style="color:red;">Error fetching profile: ${err.message}</p>`;
  }

  // ✅ 6. Render profile data
  function renderProfile(data) {
    if (!data) {
      profileInfo.innerHTML = `<p style="color:red;">No profile data received from server.</p>`;
      return;
    }

    let html = `
      <p><strong>Name:</strong> ${data.firstName || "N/A"} ${data.lastName || ""}</p>
      <p><strong>Email:</strong> ${data.email || "N/A"}</p>
      <p><strong>Gender:</strong> ${data.gender || "N/A"}</p>
      <p><strong>Date of Birth:</strong> ${data.dob || data.dateOfBirth || "N/A"}</p>
    `;

    if (USER_ROLE === "ROLE_DOCTOR") {
      html += `
        <p><strong>Specialization:</strong> ${data.specialisation || "N/A"}</p>
        <p><strong>License No:</strong> ${data.licenseNo || "N/A"}</p>
        <p><strong>Hospital Name:</strong> ${data.hospitalName || "N/A"}</p>
      `;
    } else if (USER_ROLE === "ROLE_PATIENT") {
      html += `
        <p><strong>Address:</strong> ${data.address || "N/A"}</p>
        <p><strong>Phone:</strong> ${data.phone || data.phoneNumber || "N/A"}</p>
        <p><strong>Emergency Contact:</strong> ${data.emergencyContact || "N/A"}</p>
      `;
    }

    profileInfo.innerHTML = html;
  }
});