function setGradient() {
  const c1 = document.getElementById("c1").value;
  const c2 = document.getElementById("c2").value;
  const css = `linear-gradient(to right, ${c1}, ${c2})`;
  document.body.style.background = css;
  document.getElementById("css").textContent = `background: ${css};`;
}
document.getElementById("apply").addEventListener("click", setGradient);
setGradient();
