//Live Digital Clock

// Select the clock element
const clock = document.getElementById("clock");

// Function to update time
function updateClock() {
  const now = new Date(); // get current date/time

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Add leading zero if needed
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  // Display time
  clock.textContent = `${hours}:${minutes}:${seconds}`;
}

// Run every 1 second
setInterval(updateClock, 1000); //This Runs functions repeatedly every 1000 milliseconds

// Run immediately so it doesn't wait 1 second
updateClock();

//Countdown Timer (Stretch Feature)

const countdown = document.getElementById("countdown");
const targetInput = document.getElementById("targetDate");
const startBtn = document.getElementById("startBtn");

let countdownInterval;

// Start button click
startBtn.addEventListener("click", () => {
  // Clear previous timer if running
  clearInterval(countdownInterval);

  const targetDate = new Date(targetInput.value).getTime();

  // Safety check
  if (!targetDate) {
    alert("Please select a valid date!");
    return;
  }

  // Update countdown every second
  countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // If countdown finished
    if (distance <= 0) {
      clearInterval(countdownInterval);
      countdown.textContent = "Time's up!";
      return;
    }

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    // Display result
    countdown.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
});
