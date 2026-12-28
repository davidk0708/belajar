const gerak = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const hero = document.querySelector('.hero');
if (hero) {
  const jam = new Date().getHours();
  const waktu = jam < 11 ? 'pagi' : jam < 15 ? 'siang' : jam < 18 ? 'sore' : 'malam';
  const sapa = document.createElement('p');
  sapa.textContent = 'Selamat ' + waktu + ' 👋';
  hero.prepend(sapa);
}

if (gerak) {
  document.querySelectorAll('.hero > *, article, tr, .foto').forEach((el, i) => {
    el.animate(
      [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }],
      { duration: 500, delay: Math.min(i * 90, 900), fill: 'backwards' }
    );
  });
}

document.querySelectorAll('article, .foto').forEach(el => {
  el.style.transition = 'transform .2s, box-shadow .2s';
  el.addEventListener('mouseenter', () => {
    el.style.transform = 'translateY(-6px)';
    el.style.boxShadow = '0 10px 24px rgba(18,53,91,.2)';
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
    el.style.boxShadow = '';
  });
});

const naik = document.createElement('button');
naik.textContent = '↑';
naik.setAttribute('aria-label', 'Kembali ke atas');
naik.style.cssText = 'position:fixed;right:20px;bottom:20px;width:46px;height:46px;border:0;border-radius:50%;background:#f7941d;font-size:22px;cursor:pointer;display:none;z-index:10';
naik.onclick = () => window.scrollTo({ top: 0, behavior: gerak ? 'smooth' : 'auto' });
document.body.appendChild(naik);
window.addEventListener('scroll', () => {
  naik.style.display = window.scrollY > 200 ? 'block' : 'none';
});