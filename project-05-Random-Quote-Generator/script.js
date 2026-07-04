const quotes = [
  "The best way to predict the future is to invent it. — Alan Kay",
  "Code is like humor. When you have to explain it, it’s bad. — Cory House",
  "Simplicity is the soul of efficiency. — Austin Freeman",
  "First, solve the problem. Then, write the code. — John Johnson",
  "Experience is the name everyone gives to their mistakes. — Oscar Wilde",
];
const quoteEl = document.getElementById("quote");
document.getElementById("next").addEventListener("click", () => {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.textContent = q;
});
