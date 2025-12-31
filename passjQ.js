$(document).ready(function () {

  // LOGIN HANDLER (GLOBAL)
  window.handleLogin = function (event) {
    event.preventDefault();

    const enteredPassword = $("#adminPassword").val().trim();

    if (enteredPassword === "veloce") {
      $("#loginModal").hide();
      $("#mainContent").removeClass("locked");
      $("#loginError").hide();
      console.log("✅ Admin unlocked");
    } else {
      $("#loginError").text("❌ Incorrect password").show();
    }
  };

  // PASSWORD VISIBILITY
  window.togglePasswordVisibility = function () {
    const input = $("#adminPassword");
    input.attr(
      "type",
      input.attr("type") === "password" ? "text" : "password"
    );
  };

});
