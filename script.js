const tableContainer = document.getElementById('periodic-table');
elements.forEach(el => {
  const div = document.createElement('div');
  div.className = 'element';
  div.style.gridColumn = el.group;
  div.style.gridRow = el.period;
  div.innerHTML = `
    <div class="number">${el.number}</div>
    <div class="symbol">${el.symbol}</div>
    <div class="name">${el.name}</div>
  `;
  div.onclick = () => {
    localStorage.setItem('selectedElement', JSON.stringify(el));
    window.location.href = 'element.html';
  };
  tableContainer.appendChild(div);
});
function searchElements() {
  const query = document.getElementById('searchBox').value.toLowerCase();
  const boxes = document.querySelectorAll('.element');
  boxes.forEach(box => {
    const name = box.querySelector('.name').textContent.toLowerCase();
    const symbol = box.querySelector('.symbol').textContent.toLowerCase();
    box.classList.toggle('hidden', !(name.includes(query) || symbol.includes(query)));
  });
}
