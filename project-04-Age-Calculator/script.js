document.getElementById("calc").addEventListener("click", () => {
  const dob = document.getElementById("dob").value;
  if (!dob) {
    document.getElementById("result").textContent = "Please select a date";
    return;
  }
  const birth = new Date(dob);
  const now = new Date();
  let years = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) years--;
  document.getElementById("result").textContent = `Your Age: ${years} years`;
});
