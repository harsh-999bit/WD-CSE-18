const form = document.getElementById("signupForm");
const statusEl = document.getElementById("status");

function setFieldState(inputId, errId, message) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errId);
  err.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
  input.classList.toggle("valid", !message);
  return !message;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const okUser = setFieldState(
    "username",
    "usernameErr",
    username.length < 3 ? "Username must be at least 3 characters." : ""
  );
  const okEmail = setFieldState(
    "email",
    "emailErr",
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address."
  );
  const okPass = setFieldState(
    "password",
    "passwordErr",
    password.length < 8 ? "Password must be at least 8 characters." : ""
  );

  statusEl.textContent =
    okUser && okEmail && okPass ? "All inputs are valid! Ready to submit." : "";
});
