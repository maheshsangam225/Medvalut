// dashboard.js
const API_BASE_URL = `http://localhost:8080/api`; // change to your backend URL
let TOKEN = localStorage.getItem("token");
let USER = JSON.parse(localStorage.getItem("user"));

document.addEventListener("DOMContentLoaded", () => {
  if (!TOKEN || !USER) {
    window.location.href = "login.html";
    return;
  }

  // Role-based redirection check
  if (typeof expectedRole !== "undefined" && USER.role !== expectedRole) {
    alert("Access denied. You are not authorized for this page.");
    localStorage.clear();
    window.location.href = "login.html";
    return;
  }

  // Set welcome message and profile avatar
  const welcomeMessage = document.getElementById("welcome-message");
  const profileAvatar = document.getElementById("profile-avatar");

  if (welcomeMessage && USER.firstName) {
    welcomeMessage.textContent = `Welcome, ${USER.firstName}!`;
  }
  if (profileAvatar) {
    profileAvatar.textContent = USER.firstName ? USER.firstName[0].toUpperCase() : "U";
  }

  // Logout
  const logoutLink = document.querySelector(".logout-link");
  if (logoutLink) {
    logoutLink.addEventListener("click", e => {
      e.preventDefault();
      localStorage.clear();
      window.location.href = "login.html";
    });
  }
});
