// Pequeñas animaciones al hacer scroll + música de fondo
document.addEventListener('DOMContentLoaded', function () {
  const style = document.createElement('style');
  style.textContent = `
    .section.visible, .hero.visible { opacity: 1 !important; transform: translateY(0) !important; }
  `;
  document.head.appendChild(style);

  var hero = document.querySelector('.hero');
  hero.classList.add('visible');

  var sections = document.querySelectorAll('.section');
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  sections.forEach(function (section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(16px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // Música de fondo: intenta reproducir al cargar; botón por si el navegador bloquea autoplay
  var audio = document.getElementById('bg-music');
  var btn = document.getElementById('music-btn');
  if (audio && btn) {
    audio.volume = 0.5;
    audio.play().catch(function () {});
    function updateBtn() {
      btn.textContent = audio.paused ? '\u266B Música' : '\u266A Sonando';
      btn.classList.toggle('playing', !audio.paused);
    }
    btn.addEventListener('click', function () {
      if (audio.paused) audio.play(); else audio.pause();
      updateBtn();
    });
    audio.addEventListener('play', updateBtn);
    audio.addEventListener('pause', updateBtn);
    updateBtn();
  }
});
