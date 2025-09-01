// Dark Mode Test Script
// Run this in the browser console to test dark mode functionality

console.log("🌙 Dark Mode Test Script");
console.log("======================");

// Test 1: Check if dark mode hook is working
const testHook = () => {
  const root = document.documentElement;
  console.log("📋 Current theme classes:", root.className);
  console.log("🎨 Current color scheme:", root.style.colorScheme);

  const hasDarkClass = root.classList.contains("dark");
  console.log("🌙 Dark mode active:", hasDarkClass);

  return hasDarkClass;
};

// Test 2: Toggle dark mode programmatically
const toggleTest = () => {
  const root = document.documentElement;
  const currentState = root.classList.contains("dark");

  if (currentState) {
    root.classList.remove("dark");
    root.style.colorScheme = "light";
    console.log("☀️ Switched to light mode");
  } else {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
    console.log("🌙 Switched to dark mode");
  }

  return !currentState;
};

// Test 3: Check localStorage
const checkStorage = () => {
  const stored = localStorage.getItem("darkMode");
  console.log("💾 Stored preference:", stored);
  return stored;
};

// Test 4: Check system preference
const checkSystemPreference = () => {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  console.log("🖥️ System prefers dark:", prefersDark);
  return prefersDark;
};

// Run all tests
console.log("🧪 Running tests...");
testHook();
checkStorage();
checkSystemPreference();

console.log("");
console.log("🎮 Manual test commands:");
console.log("- testHook() - Check current state");
console.log("- toggleTest() - Toggle theme");
console.log("- checkStorage() - Check localStorage");
console.log("- checkSystemPreference() - Check system setting");

// Export functions to global scope for manual testing
window.darkModeTest = {
  testHook,
  toggleTest,
  checkStorage,
  checkSystemPreference,
};
