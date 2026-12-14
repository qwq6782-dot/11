const filterButtons = Array.from(document.querySelectorAll('.filter-button'));
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const filterStatus = document.getElementById('filter-status');

function applyFilter(filter) {
  let visible = 0;
  projectCards.forEach((card) => {
    const show = filter === 'all' || card.dataset.kind === filter;
    card.hidden = !show;
    if (show) visible += 1;
  });
  filterStatus.textContent = 'Showing ' + (filter === 'all' ? 'all ' : '') + visible + (visible === 1 ? ' work.' : ' works.');
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    applyFilter(button.dataset.filter);
  });
});
