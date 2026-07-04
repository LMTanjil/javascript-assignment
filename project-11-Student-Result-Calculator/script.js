function grade(avg) {
  if (avg >= 80) return "A+";
  if (avg >= 60) return "A";
  if (avg >= 50) return "B";
  if (avg >= 40) return "C";
  return "F";
}
document.getElementById("calc").addEventListener("click", () => {
  const b = Number(document.getElementById("b").value) || 0;
  const e = Number(document.getElementById("e").value) || 0;
  const m = Number(document.getElementById("m").value) || 0;
  const total = b + e + m;
  const avg = (total / 3).toFixed(2);
  document.getElementById("out").textContent =
    `Total: ${total}, Average: ${avg}, Grade: ${grade(avg)}`;
});
