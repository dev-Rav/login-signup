const container = document.querySelector(".container");
const signupLink = document.querySelector(".Signup-link");
const loginLink = document.querySelector(".login-link");

/* show registration */
signupLink.addEventListener("click", function (e) {
  e.preventDefault();
  container.classList.add("active");
});

/* show login */
loginLink.addEventListener("click", function (e) {
  e.preventDefault();
  container.classList.remove("active");
});
