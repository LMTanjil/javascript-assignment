const text = document.getElementById("text");
const counts = document.getElementById("counts");
function update() {
  const s = text.value;
  const chars = s.length;
  const words = s.trim() ? s.trim().split(/\s+/).length : 0;
  counts.textContent = `Chars: ${chars} | Words: ${words}`;
}
text.addEventListener("input", update);
