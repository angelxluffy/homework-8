const contactForm = document.getElementById("contactForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const message = document.getElementById("message");

const successMessage = document.getElementById("successMessage");

// Form validation
contactForm.addEventListener("submit", function(event) {
event.preventDefault();

let isValid = true;

document.querySelectorAll(".error").forEach(function(error) {
error.textContent = "";
});

successMessage.textContent = "";

if (fullName.value.trim() === "") {
document.getElementById("nameError").textContent =
"Please enter your full name.";
isValid = false;
}

if (email.value.trim() === "") {
document.getElementById("emailError").textContent =
"Please enter your email address.";
isValid = false;
} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
document.getElementById("emailError").textContent =
"Please enter a valid email address.";
isValid = false;
}

if (phone.value.trim() === "") {
document.getElementById("phoneError").textContent =
"Please enter your phone number.";
isValid = false;
}

if (message.value.trim() === "") {
document.getElementById("messageError").textContent =
"Please enter a message.";
isValid = false;
}

if (isValid) {
successMessage.textContent =
"Thank you! Your form was submitted successfully.";
successMessage.className = "success";
contactForm.reset();
}
});

// Automatically clear errors when correcting fields
fullName.addEventListener("input", function() {
document.getElementById("nameError").textContent = "";
});

email.addEventListener("input", function() {
document.getElementById("emailError").textContent = "";
});

phone.addEventListener("input", function() {
document.getElementById("phoneError").textContent = "";
});

message.addEventListener("input", function() {
document.getElementById("messageError").textContent = "";
});

// Public API fetch
const apiButton = document.getElementById("apiButton");
const apiResult = document.getElementById("apiResult");

apiButton.addEventListener("click", async function() {
apiResult.textContent = "Loading activity...";

try {
const response = await fetch(
"https://bored-api.appbrewery.com/random"
);

if (!response.ok) {
throw new Error("API request failed");
}

const data = await response.json();

apiResult.textContent = data.activity;

} catch (error) {
apiResult.textContent =
  "Sorry, we couldn't load an activity. Please try again.";
console.error(error);
}
});