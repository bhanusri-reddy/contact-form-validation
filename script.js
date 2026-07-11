const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("messageError").innerHTML = "";
  document.getElementById("successMessage").innerHTML = "";

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  let valid = true;

  // Name Validation
  if (name === "") {
    document.getElementById("nameError").innerHTML = "Name is required";
    valid = false;
  }

  // Email Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    document.getElementById("emailError").innerHTML = "Email is required";
    valid = false;
  } else if (!emailRegex.test(email)) {
    document.getElementById("emailError").innerHTML = "Enter a valid email";
    valid = false;
  }

  // Message Validation
  if (message === "") {
    document.getElementById("messageError").innerHTML = "Message is required";
    valid = false;
  }

  // Success
  if (valid) {
    document.getElementById("successMessage").innerHTML =
      "Form submitted successfully!";

    form.reset();
  }
});
