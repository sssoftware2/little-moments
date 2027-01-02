
/* =====================================
   PROJECT AURORA
   LOGIN AUTHENTICATION
===================================== */

let currentToken = null;
let currentRole = null;
let currentUser = null;


// LOGIN FORM
document.addEventListener("DOMContentLoaded", function () {

  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const userId = document.getElementById("userId").value.trim();
    const password = document.getElementById("password").value;
    const loginButton = document.getElementById("loginButton");
    const loginMessage = document.getElementById("loginMessage");

    if (!userId || !password) {
      loginMessage.textContent = "Please enter your ID and password.";
      return;
    }

    loginButton.disabled = true;
    loginButton.textContent = "Please wait...";
    loginMessage.textContent = "";

    google.script.run
      .withSuccessHandler(function (response) {

        loginButton.disabled = false;
        loginButton.textContent = "Unlock My Surprise ❤️";

        if (!response || !response.success) {
          loginMessage.textContent =
            response?.message || "Invalid ID or password.";
          return;
        }

        currentToken = response.token;
        currentRole = response.role;
        currentUser = userId;

        // ADMIN LOGIN
        if (currentRole === "admin") {
  showScreen("adminSection");

  document.getElementById("adminStatus").textContent =
    "You are logged in as Administrator.";

  if (typeof initializeAdminDashboard === "function") {
    initializeAdminDashboard();
  }
}

        // GIRLFRIEND LOGIN
        else if (currentRole === "girlfriend") {
          showScreen("envelopeSection");
        }

        else {
          loginMessage.textContent = "Unauthorized account role.";
          currentToken = null;
          currentRole = null;
          currentUser = null;
        }

      })

      .withFailureHandler(function (error) {

        loginButton.disabled = false;
        loginButton.textContent = "Unlock My Surprise ❤️";

        loginMessage.textContent =
          "Something went wrong. Please try again.";

        console.error(error);

      })

      .loginUser(userId, password);

  });


  // ENVELOPE BUTTON
  document.getElementById("openEnvelope")
    .addEventListener("click", function () {

      if (currentRole !== "girlfriend" || !currentToken) {
        return;
      }

      showScreen("surpriseSection");

      if (typeof loadSurpriseContent === "function") {
        loadSurpriseContent();
      }

      if (typeof startFireworks === "function") {
        startFireworks();
      }

    });


  // LOGOUT BUTTONS
  document.getElementById("logoutButton")
    .addEventListener("click", logout);

  document.getElementById("adminLogoutButton")
    .addEventListener("click", logout);

});


// SHOW SCREEN
function showScreen(screenId) {

  const sections = [
    "loginSection",
    "envelopeSection",
    "surpriseSection",
    "adminSection"
  ];

  sections.forEach(function (id) {
    document.getElementById(id).classList.add("hidden");
  });

  document.getElementById(screenId).classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// LOGOUT
// LOGOUT
function logout() {

  // Stop fireworks
  if (typeof stopFireworks === "function") {
    stopFireworks();
  }

  // Stop background music
  if (typeof stopBackgroundMusic === "function") {
    stopBackgroundMusic();
  }

  if (!currentToken) {
    showScreen("loginSection");
    return;
  }

  google.script.run
    .withSuccessHandler(function () {

      currentToken = null;
      currentRole = null;
      currentUser = null;

      document.getElementById("userId").value = "";
      document.getElementById("password").value = "";
      document.getElementById("loginMessage").textContent = "";

      showScreen("loginSection");

    })
    .withFailureHandler(function (error) {

      console.error("Logout failed:", error);

      // Clear local login state even if the server request fails.
      currentToken = null;
      currentRole = null;
      currentUser = null;

      showScreen("loginSection");

    })
    .logoutUser(currentToken);

}
