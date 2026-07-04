document.getElementById("toggle").addEventListener("change", (e) => {
  document.getElementById("pw").type = e.target.checked ? "text" : "password";
});
