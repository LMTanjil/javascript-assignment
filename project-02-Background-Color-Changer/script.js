function randHex(){return '#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0');}
const colorEl = document.getElementById('color');
document.getElementById('change').addEventListener('click', ()=>{
  const c = randHex(); document.body.style.background = c; colorEl.textContent = c;
});
