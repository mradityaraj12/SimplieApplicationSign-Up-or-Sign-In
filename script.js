

     function showLogin() {
  signupBox.style.display = "none";
  loginBox.style.display = "block";
}

function showSignup() {
  loginBox.style.display = "none";
  signupBox.style.display = "block";
}

function signUp() {
  const email = signupEmail.value.trim();
  const password = signupPassword.value.trim();
  signupError.innerText = "";

  if (email === "" || password === "") {
    signupError.innerText = "All fields are required";
    return;
  }

  if (password.length < 6) {
    signupError.innerText = "Password must be at least 6 characters";
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("password", password);

  alert("Signup successful! Please login.");
  showLogin();
}

function login() {
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();
  loginError.innerText = "";

  if (
    email === localStorage.getItem("email") &&
    password === localStorage.getItem("password")
  ) {
    loginBox.style.display = "none";
    dashboard.style.display = "block";
  } else {
    loginError.innerText = "Invalid email or password";
  }
}

function logout() {
  dashboard.style.display = "none";
  loginBox.style.display = "block";
}
