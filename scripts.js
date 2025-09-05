// Met en surbrillance le lien de navigation correspondant à la section visible
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.site-nav a');

  function activateLink() {
    let index = sections.length;
    while (--index >= 0) {
      const section = sections[index];
      if (window.scrollY + 100 >= section.offsetTop) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.site-nav a[href="#${section.id}"]`);
        if (active) active.classList.add('active');
        break;
      }
    }
  }
  activateLink();
  window.addEventListener('scroll', activateLink);

  // Observer pour afficher les éléments avec la classe .animate lors du scroll
  const animatables = document.querySelectorAll('.animate');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  animatables.forEach(el => observer.observe(el));

  // Effet de curseur éclaboussure : crée des bulles de couleur qui se dissipent
  const paletteColors = () => {
    const styles = getComputedStyle(document.documentElement);
    return [
      styles.getPropertyValue('--brown').trim(),
      styles.getPropertyValue('--accent').trim(),
      styles.getPropertyValue('--brown-dark').trim(),
    ];
  };
  let lastSplashTime = 0;
  // Utilise l'évènement pointermove pour une compatibilité étendue (touches et souris)
  document.addEventListener('pointermove', (e) => {
    // Évite de générer trop d'éléments en limitant la fréquence
    const now = performance.now();
    if (now - lastSplashTime < 20) return;
    lastSplashTime = now;
    const splash = document.createElement('span');
    splash.classList.add('cursor-splash');
    const size = Math.random() * 20 + 10; // Taille aléatoire entre 10 et 30px
    splash.style.width = `${size}px`;
    splash.style.height = `${size}px`;
    splash.style.left = `${e.clientX - size / 2}px`;
    splash.style.top = `${e.clientY - size / 2}px`;
    // Choix aléatoire d'une couleur de la palette
    const colors = paletteColors();
    const color = colors[Math.floor(Math.random() * colors.length)];
    splash.style.backgroundColor = color;
    document.body.appendChild(splash);
    splash.addEventListener('animationend', () => splash.remove());
  });
});