// Barre de progression de défilement avec debouncing
function debounce(fn, delay) {
  let timer = null;
  return function(...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function updateProgressBar() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  document.getElementById('progress-bar').style.width = percent + '%';
}

window.addEventListener('scroll', debounce(updateProgressBar, 10));
window.addEventListener('resize', debounce(updateProgressBar, 10));
document.addEventListener('DOMContentLoaded', updateProgressBar);
