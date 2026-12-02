// Menu sur téléphone
const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
if (menu && links) {
  menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
}

// Filtres des projets
const filtres = document.querySelectorAll('.filter');
filtres.forEach(btn => {
  btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
  btn.addEventListener('click', () => {
    filtres.forEach(x => {
      x.classList.remove('active');
      x.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('.project').forEach(p => {
      p.hidden = btn.dataset.filter !== 'all' && p.dataset.category !== btn.dataset.filter;
    });
  });
});
