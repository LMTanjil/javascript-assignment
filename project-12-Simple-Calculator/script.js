document.querySelectorAll(".ops button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const a = Number(document.getElementById("n1").value);
    const b = Number(document.getElementById("n2").value);
    const op = btn.dataset.op;
    let r = 0;
    if (op === "+") r = a + b;
    if (op === "-") r = a - b;
    if (op === "*") r = a * b;
    if (op === "/") r = b === 0 ? "Error" : a / b;
    document.getElementById("res").textContent = `Result: ${r}`;
  });
});
