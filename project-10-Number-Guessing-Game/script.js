let target = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
function newGame() {
  target = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("msg").textContent = "New number generated.";
}
document.getElementById("check").addEventListener("click", () => {
  const g = parseInt(document.getElementById("guess").value, 10);
  if (!g) {
    document.getElementById("msg").textContent = "Enter a number.";
    return;
  }
  attempts++;
  if (g === target)
    document.getElementById("msg").textContent =
      `Correct! Attempts: ${attempts}`;
  else if (g > target) document.getElementById("msg").textContent = "Too High";
  else document.getElementById("msg").textContent = "Too Low";
});
document.getElementById("new").addEventListener("click", newGame);
