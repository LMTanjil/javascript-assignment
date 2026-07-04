let startTime = 0,
  elapsed = 0,
  timerId = null;
function format(ms) {
  const totalSec = Math.floor(ms / 1000);
  const min = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const sec = String(totalSec % 60).padStart(2, "0");
  const cs = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  return `${min}:${sec}.${cs}`;
}
function update() {
  const now = Date.now();
  document.getElementById("display").textContent = format(
    elapsed + (now - startTime),
  );
  timerId = requestAnimationFrame(update);
}
document.getElementById("start").addEventListener("click", () => {
  if (timerId) return;
  startTime = Date.now();
  timerId = requestAnimationFrame(update);
});
document.getElementById("stop").addEventListener("click", () => {
  if (!timerId) return;
  cancelAnimationFrame(timerId);
  timerId = null;
  elapsed += Date.now() - startTime;
});
document.getElementById("reset").addEventListener("click", () => {
  cancelAnimationFrame(timerId);
  timerId = null;
  startTime = 0;
  elapsed = 0;
  document.getElementById("display").textContent = "00:00.00";
});
