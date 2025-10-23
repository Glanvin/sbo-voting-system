import "../../css/base.css";
import "../../css/theme/light.css";
import "../../css/theme/dark.css";
import "../../css/components/filled/card.css";
import "../../css/components/snackbar.css";
import "../../css/components/password-toggle.css";
import "../../css/components/filled/button.css";
import "../../css/components/outlined/textfield.css";
import { showSnackbar, createSnackbar } from "../../js/components/snackbar.js";

createSnackbar();

const email = document.getElementById("email");
const password = document.getElementById("password");
const signBtn = document.getElementById("sign-btn");

signBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  if (!emailValue && !passwordValue) {
    showSnackbar("Both the Email and Password fields are required.", true);
  } else if (!emailValue) {
    showSnackbar("The Email field is required.", true);
  } else if (!passwordValue) {
    showSnackbar("The Password field is required.", true);
  } else {
    showSnackbar("Signing you in...");
  }
});

const toggleButton = document.querySelector(".password-toggle-btn");
const toggleIcon = document.getElementById("toggleIcon");

if (password && toggleButton) {
  if (password.value.trim() === "") {
    toggleButton.classList.add("hidden");
  }

  password.addEventListener("input", () => {
    if (password.value.trim().length > 0) {
      toggleButton.classList.remove("hidden");
    } else {
      toggleButton.classList.add("hidden");
    }
  });

  toggleButton.addEventListener("click", () => {
    const isPasswordHidden = password.type === "password";

    password.type = isPasswordHidden ? "text" : "password";

    toggleIcon.textContent = isPasswordHidden ? "visibility" : "visibility_off";
  });
}
