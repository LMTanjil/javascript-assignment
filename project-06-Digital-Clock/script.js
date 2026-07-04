function pad(n) {
  return n.toString().padStart(2, "0");
}
function tick() {
  const d = new Date();
  const t = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  document.getElementById("time").textContent = t;
}
setInterval(tick, 1000);
tick();
