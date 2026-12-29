const form = document.getElementById('leadForm');
const msg = document.getElementById('msg');
const validPhone = (v) => /^11\d{8}$/.test(v.replace(/\D/g, ''));

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const n = (d.get('nombre') || '').toString().trim();
  const t = (d.get('telefono') || '').toString().trim();
  const o = (d.get('objetivo') || '').toString();
  if (n.length < 3) return set('Nombre inválido', false);
  if (!validPhone(t)) return set('WhatsApp inválido (11XXXXXXXX)', false);
  if (!o) return set('Elegí objetivo', false);
  set('Tus datos están bien, pero el formulario todavía no está conectado: no se envió nada.', false);
});

function set(text, ok) {
  if (!msg) return;
  msg.textContent = text;
  msg.style.color = ok ? '#0f7a33' : '#b42318';
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Ensure reveal sections actually appear
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const testimonialsGrid = document.querySelector('.testimonials-grid');
if (testimonialsGrid) {
  const originals = [...testimonialsGrid.children];
  const track = document.createElement('div');
  track.className = 'testimonials-track';
  originals.forEach((node) => track.appendChild(node));
  originals.forEach((node) => track.appendChild(node.cloneNode(true)));
  testimonialsGrid.innerHTML = '';
  testimonialsGrid.appendChild(track);
}

if (window.gsap) {
  // Hero appear (Proposal A)
  gsap.fromTo('.hero-video video',
    { scale: 1.08, y: 36, opacity: 0.0 },
    { scale: 1, y: 0, opacity: 1, duration: 1.15, ease: 'power3.out' }
  );

  gsap.from('.hero-content > *', {
    y: 26,
    opacity: 0,
    duration: 0.78,
    stagger: 0.1,
    ease: 'power3.out',
    delay: 0.22,
  });

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Stagger cards on enter
    gsap.from('.cards .card', {
      y: 18,
      opacity: 0,
      duration: 0.55,
      stagger: 0.06,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.cards', start: 'top 82%' }
    });

    // Keep spacing consistent: no pinning here (pin was creating large blank gap)
    gsap.from('.testimonials .testimonials-head > *', {
      y: 10,
      opacity: 0,
      duration: 0.45,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.testimonials', start: 'top 84%' }
    });

    gsap.from('.testimonials-grid', {
      opacity: 0,
      y: 10,
      duration: 0.45,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.testimonials-grid', start: 'top 86%' }
    });
  }
}
