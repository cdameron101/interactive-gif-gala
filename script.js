// Get the RSVP form
const form = document.getElementById("rsvpForm");

// Get the confirmation message container
const confirmationMessage = document.getElementById("confirmationMessage");

// Listen for the form submission
form.addEventListener("submit", function (event) {
  // Prevent the page from refreshing
  event.preventDefault();

  // Get the user's attendance selection
  const attendance = document.getElementById("attendance").value;

  // Check if the guest is attending
  if (attendance === "yes") {
    // Display a positive message
    confirmationMessage.textContent =
      "🎉 Fantastic! We can't wait to see you at the GIF Gala!";

    // Remove the sad background
    document.body.classList.remove("sad-background");

    // Display the celebration GIF
    document.body.classList.add("party-background");
  } else {
    // Display a sad message
    confirmationMessage.textContent =
      "😢 We're sorry you can't make it. We'll miss you!";

    // Remove the celebration background
    document.body.classList.remove("party-background");

    // Display the sad GIF
    document.body.classList.add("sad-background");
  }

  // Clear the form after submission
  form.reset();
});
