const chars =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
document.getElementById("gen").addEventListener("click", () => {
  const len = parseInt(document.getElementById("len").value, 10) || 12;
  let pw = "";
  for (let i = 0; i < len; i++)
    pw += chars[Math.floor(Math.random() * chars.length)];
  document.getElementById("pw").textContent = pw;
});
