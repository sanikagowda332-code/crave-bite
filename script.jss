const form = document.querySelector("#register-form");
const message = document.querySelector("#register-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!form.reportValidity()) {
    return;
  }

  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim().toLowerCase();

  // Keep registered names and emails in this browser.
  const registeredUsers = JSON.parse(
    localStorage.getItem("craveBiteUsers") || "[]"
  );

  const alreadyRegistered = registeredUsers.some(
    (user) => user.email === email
  );

  if (alreadyRegistered) {
    message.textContent = "That email is already registered on this device.";
    message.style.color = "#b43d2a";
    return;
  }

  registeredUsers.push({ name, email });
  localStorage.setItem("craveBiteUsers", JSON.stringify(registeredUsers));

  message.textContent =
    `Welcome to Crave Bite, ${name}! Your registration is saved in this browser.`;
  message.style.color = "#267343";

  form.reset();
});
const copyButton = document.querySelector("#copy-coupon");
const couponMessage = document.querySelector("#coupon-message");

copyButton.addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText("CRAVEBITE20");
    couponMessage.textContent = "Copied!";
  } catch {
    couponMessage.textContent = "Your code: CRAVEBITE20";
  }
});