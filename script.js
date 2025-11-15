// document.getElementById("search").addEventListener("click", function() {
//   const from = document.getElementById("from").value;
//   const to = document.getElementById("to").value;
//   const date = document.getElementById("date").value;

//   if (!from || !to || !date) {
//     alert("Please fill out all fields!");
//     return;
//   }

//   alert(`Searching buses from ${from} to ${to} on ${date}`);
// });


// SIGNUP FUNCTION
function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    alert("Please fill in all fields!");
    return;
  }

  // check if already exists
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const userExists = users.find(u => u.email === email);

  if (userExists) {
    alert("User already exists! Please login.");
    return;
  }

  // save new user
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful! You can now login.");
  window.location.href = "login.html";
}

// LOGIN FUNCTION
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(u => u.email === email && u.password === password);

  if (validUser) {
    alert(`Welcome back, ${validUser.name}!`);
    localStorage.setItem("loggedInUser", JSON.stringify(validUser));
    window.location.href = "index.html"; // redirect to home page
  } else {
    alert("Invalid email or password!");
  }
}

