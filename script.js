// Toggle Forms
function showLogin() {
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("signupForm").style.display = "none";
}

function showSignup() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("signupForm").style.display = "block";
}

// Signup Function
function signup() {
  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;

  if (name === "" || email === "" || password === "") {
    document.getElementById("signupMsg").innerText = "Please fill all fields";
    return;
  }

  let user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));

  document.getElementById("signupMsg").innerText = "Signup successful!";
}

// Login Function
function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    document.getElementById("loginMsg").innerText = "No user found. Please signup.";
    return;
  }

  if (email === storedUser.email && password === storedUser.password) {
    document.getElementById("loginMsg").style.color = "green";
    document.getElementById("loginMsg").innerText = "Login successful!";
  } else {
    document.getElementById("loginMsg").innerText = "Invalid credentials";
  }
}