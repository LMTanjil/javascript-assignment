const countEl = document.getElementById('count');
let count = 0;
document.getElementById('increment').addEventListener('click', ()=>{
  count++; countEl.textContent = count;
});
document.getElementById('decrement').addEventListener('click', ()=>{
  count--; countEl.textContent = count;
});
document.getElementById('reset').addEventListener('click', ()=>{
  count = 0; countEl.textContent = count;
});
