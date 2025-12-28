console.log("JS loaded");

document.addEventListener("DOMContentLoaded", () => {

  const usernameInput = document.getElementById("username");
  const emailInput    = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const createBtn     = document.getElementById("createBtn");

  const usernameError = document.getElementById("username-error");
  const emailError    = document.getElementById("emailError");

  const r1 = document.getElementById("r1");
  const r2 = document.getElementById("r2");
  const r3 = document.getElementById("r3");
  const r4 = document.getElementById("r4");
  const noNameEmailCheck = document.getElementById("noNameEmailCheck");

  const usernameRegex = /^[a-zA-Z0-9]{3,15}$/;
  const emailRegex    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setValid(el){ el.classList.add("valid"); el.classList.remove("invalid"); }
  function setInvalid(el){ el.classList.add("invalid"); el.classList.remove("valid"); }
  function setNeutral(el){ el.classList.remove("valid","invalid"); }

  function updateButtonState(){
    const usernameOK = usernameRegex.test(usernameInput.value.trim());
    const emailOK    = emailRegex.test(emailInput.value.trim());
    const passwordOK = passwordInput.value.length >= 8 &&
                       /[0-9!@#$%^&*]/.test(passwordInput.value);

    createBtn.disabled = !(usernameOK && emailOK && passwordOK);
    createBtn.style.opacity = createBtn.disabled ? "0.5" : "1";
  }

  // USERNAME
  usernameInput.addEventListener("input", () => {
    const val = usernameInput.value.trim();

    if (!usernameRegex.test(val)) {
      usernameError.textContent = "Username must be 3–15 characters.";
      setInvalid(usernameInput);
    } else {
      usernameError.textContent = "";
      setValid(usernameInput);
    }
    updateButtonState();
  });

  // EMAIL
  emailInput.addEventListener("input", () => {
    const val = emailInput.value.trim();

    if (!emailRegex.test(val)) {
      emailError.textContent = "Enter a valid email address.";
      setInvalid(emailInput);
    } else {
      emailError.textContent = "";
      setValid(emailInput);
    }
    updateButtonState();
  });

  // PASSWORD
  passwordInput.addEventListener("input", () => {
    const pass  = passwordInput.value;
    const user  = usernameInput.value.toLowerCase();
    const email = emailInput.value.toLowerCase();

    checkRule(r1, pass.length >= 8);
    checkRule(r2, pass.length >= 8);
    checkRule(r3, pass.length >= 8);
    checkRule(r4, /[0-9!@#$%^&*]/.test(pass));

    const contains = pass.toLowerCase().includes(user) ||
                     pass.toLowerCase().includes(email);

    if (pass.length === 0) {
      setNeutral(passwordInput);
      noNameEmailCheck.style.color = "#9c9aa5";
    } else if (contains) {
      setInvalid(passwordInput);
      noNameEmailCheck.style.color = "#e74c3c";
    } else {
      setValid(passwordInput);
      noNameEmailCheck.style.color = "#2ecc71";
    }

    updateButtonState();
  });

  function checkRule(el, ok){
    el.classList.remove("valid","invalid");
    el.classList.add(ok ? "valid" : "invalid");
  }

});