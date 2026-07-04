const inp = document.getElementById("inp");
const preview = document.getElementById("preview");
inp.addEventListener("input", () => {
  preview.textContent = inp.value || "Type above to see preview.";
});
