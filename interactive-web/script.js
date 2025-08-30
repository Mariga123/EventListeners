/***********************
 * Part 1: Event Handling
 ***********************/
const greetBtn = document.getElementById("greetBtn");
const message = document.getElementById("message");

greetBtn.addEventListener("click", () => {
  message.textContent = "🎉 Hello! You just clicked the button!";
});


/*****************************
 * Part 2: Interactive Features
 *****************************/

// Dark/Light Mode Toggle
const toggleTheme = document.getElementById("toggleTheme");
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Counter Feature
let count = 0;
const countBtn = document.getElementById("countBtn");
const counter = document.getElementById("counter");

countBtn.addEventListener("click", () => {
  count++;
  counter.textContent = "Count: " + count;
});

// FAQ Toggle
const faqToggle = document.querySelector(".faq-toggle");
const faqAnswer = document.querySelector(".faq-answer");

faqToggle.addEventListener("click", () => {
  faqAnswer.classList.toggle("show");
});


/***************************
 * Part 3: Form Validation
 ***************************/
const form = document.getElementById("signupForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  let errors = [];

  // Name validation
  if (name.length < 3) {
    errors.push("Name must be at least 3 characters.");
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    errors.push("Enter a valid email.");
  }

  // Password validation
  if (password.length < 6) {
    errors.push("Password must be at least 6 characters.");
  }

  // Display feedback
  if (errors.length > 0) {
    feedback.style.color = "red";
    feedback.textContent = errors.join(" ");
  } else {
    feedback.style.color = "green";
    feedback.textContent = "✅ Form submitted successfully!";
    form.reset(); // clear fields
  }
});