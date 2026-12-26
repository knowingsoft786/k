function filterPortfolio(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.pf-item').forEach(el => {
    el.style.display = (cat === 'all' || el.dataset.cat === cat) ? '' : 'none';
  });
}
function submitContact(e) {
  e.preventDefault();
  e.target.reset();
  const alertBox = document.getElementById('contactSuccess');
  if (alertBox) alertBox.classList.remove('d-none');
}
