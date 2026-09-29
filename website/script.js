const registrationDialog = document.getElementById("registration-dialog");
const registrationForm = document.getElementById("registration-form");
const registrationStatus = document.getElementById("registration-status");
const openRegistrationButtons = document.querySelectorAll("[data-open-registration]");
const closeRegistrationButton = document.querySelector("[data-close-registration]");

openRegistrationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    registrationStatus.textContent = "";
    registrationDialog.showModal();
  });
});

closeRegistrationButton.addEventListener("click", () => {
  registrationDialog.close();
});

registrationDialog.addEventListener("click", (event) => {
  if (event.target === registrationDialog) {
    registrationDialog.close();
  }
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  registrationStatus.textContent = "This preview is not connected to a registration service yet. Add the approved form endpoint before publishing.";
});
