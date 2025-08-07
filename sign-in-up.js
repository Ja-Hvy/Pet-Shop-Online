//login
function openLogin() {
  document.getElementById("loginPopup").style.display = "flex";

  //if the previous page URL is not saved → save again
  if (!sessionStorage.getItem("previousPage")) {
    sessionStorage.setItem("previousPage", document.referrer || "index.html");
  }
}

function closeLogin() {
  document.getElementById("loginPopup").style.display = "none";

  //get previous page and go back
  const prevPage = sessionStorage.getItem("previousPage");
  if (prevPage) {
    window.location.href = prevPage;
    sessionStorage.removeItem("previousPage");
  } else {
    window.location.href = "index.html"; // fallback
  }
}

//sign up
function openSignUp() {
  document.getElementById("sign-upPopup").style.display = "flex";

  if (!sessionStorage.getItem("previousPage")) {
    sessionStorage.setItem("previousPage", document.referrer || "index.html");
  }
}

function closeSignUp() {
  document.getElementById("sign-upPopup").style.display = "none";

  const prevPage = sessionStorage.getItem("previousPage");
  if (prevPage) {
    window.location.href = prevPage;
    sessionStorage.removeItem("previousPage");
  } else {
    window.location.href = "index.html";
  }
}

//email validation
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

//localStorage functions
function getUsers() {
    const users = localStorage.getItem("users");
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

//domloaded event
document.addEventListener("DOMContentLoaded", function () {
    //sign up
    const signUpBtn = document.querySelector(".sign-up-box button");
    if (signUpBtn) {
        signUpBtn.addEventListener("click", function () {
            const inputs = document.querySelectorAll(".sign-up-group input");
            const name = inputs[0].value.trim();
            const email = inputs[1].value.trim();
            const password = inputs[2].value;
            const confirmPassword = inputs[3].value;

            if (!name || !email || !password || !confirmPassword) {
                showCustomAlert("Please fill in all blanks");
                return;
            }

            if (!isValidEmail(email)) {
                showCustomAlert("Invalid email format! Please enter a valid email");
                return;
            }

            if (password.length < 6 || password.length > 8) {
                showCustomAlert("Password must be between 6 and 8 characters");
                return;
            }

            if (password !== confirmPassword) {
                showCustomAlert("Passwords do not match! Please try again");
                return;
            }

            const users = getUsers();
            const emailExists = users.some(user => user.email === email);
            if (emailExists) {
                showCustomAlert("This email is already registered! Please use a different email.");
                return;
            }

            users.push({ name, email, password });
            saveUsers(users);

            inputs.forEach(input => input.value = "");
            closeSignUp();
            window.location.href = "index.html"; //auto open login after sign up
        });
    }

    //login
    const loginBtn = document.querySelector(".login-box button");
    if (loginBtn) {
        loginBtn.addEventListener("click", function () {
            const inputs = document.querySelectorAll(".input-group input");
            const email = inputs[0].value.trim();
            const password = inputs[1].value;

            if (!email || !password) {
                showCustomAlert("Please fill in your email and password!");
                return;
            }

            if (!isValidEmail(email)) {
                showCustomAlert("Invalid email format! Please enter a valid email");
                return;
            }

            
          const users = getUsers();
          const foundUser = users.find(user => user.email === email);

            if (!foundUser) {
                showCustomAlert("This account is not registered, please Sign Up first!");
                return;
            }

            if (foundUser.password !== password) {
                showCustomAlert("Wrong password, please try again!");
                return;
            }

            if (foundUser) {
                //add user to localStorage
                localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

                //index.html
                window.location.href = "index.html";
            } else {
                showCustomAlert("Incorrect email or password.");
            }
        });
    }
});

//alert
function showCustomAlert(message) {
  const alertBox = document.getElementById("custom-alert");
  const messageElem = document.getElementById("custom-alert-message");

  if (alertBox && messageElem) {
    messageElem.textContent = message;
    alertBox.classList.remove("hidden");
  }
}

function closeCustomAlert() {
  const alertBox = document.getElementById("custom-alert");
  if (alertBox) {
    alertBox.classList.add("hidden");
  }
}

// PROFILE PAGE LOAD
document.addEventListener("DOMContentLoaded", function () {
  const currentPage = window.location.pathname;

  if (currentPage.includes("profile.html")) {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) {
      window.location.href = "index.html"; // redirect nếu chưa login
      return;
    }

    const nameElem = document.querySelector(".info-section h2");
    const emailElem = document.querySelector(".bio");

    if (nameElem && emailElem) {
      nameElem.textContent = user.name;
      emailElem.textContent = `Contact me at: ${user.email}`;
    }
  }
});

function goBackToIndex() {
  window.location.href = "index.html";
}