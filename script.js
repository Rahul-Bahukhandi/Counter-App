// --- VARIABLES ---
let count = 0;

// --- ELEMENTS ---
const counterDisplay = document.getElementById("counter-display");
const increaseButton = document.getElementById("increase-btn");
const decreaseButton = document.getElementById("decrease-btn");
const resetButton = document.getElementById("reset-btn");

// --- CORE LOGIC ---

/**
 * Updates the counter display text and changes its color based on the value.
 * Green: Positive
 * Red: Negative
 * Black/Gray: Zero
 */
function updateDisplay() {
  counterDisplay.textContent = count;

  // Remove previous color classes
  counterDisplay.classList.remove(
    "text-green-600",
    "text-red-600",
    "text-gray-900"
  );

  // Apply new color class based on the count value
  if (count > 0) {
    counterDisplay.classList.add("text-green-600");
  } else if (count < 0) {
    counterDisplay.classList.add("text-red-600");
  } else {
    counterDisplay.classList.add("text-gray-900");
  }
}

/**
 * Handles the click event for increasing the counter.
 */
function handleIncrease() {
  count++;
  updateDisplay();
}

/**
 * Handles the click event for decreasing the counter.
 */
function handleDecrease() {
  count--;
  updateDisplay();
}

/**
 * Handles the click event for resetting the counter to zero.
 */
function handleReset() {
  count = 0;
  updateDisplay();
}

// --- EVENT LISTENERS ---
increaseButton.addEventListener("click", handleIncrease);
decreaseButton.addEventListener("click", handleDecrease);
resetButton.addEventListener("click", handleReset);

// Initial display update when the page loads
window.onload = updateDisplay;
