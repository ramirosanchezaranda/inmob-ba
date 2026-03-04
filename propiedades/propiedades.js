const propsData = [
  {t:'Palermo · 3 amb',z:'Palermo',op:'venta',p:245000,img:'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',url:'palermo-3amb.html'},
  {t:'Belgrano · 4 amb',z:'Belgrano',op:'venta',p:330000,img:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',url:'belgrano-4amb.html'},
  {t:'Nordelta · Casa 5 amb',z:'Nordelta',op:'venta',p:590000,img:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',url:'nordelta-casa.html'},
  {t:'Recoleta · 2 amb',z:'Recoleta',op:'alquiler',p:1800,img:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Caballito · PH 3 amb',z:'Caballito',op:'venta',p:210000,img:'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Puerto Madero · 2 amb',z:'Puerto Madero',op:'alquiler',p:3200,img:'https://images.unsplash.com/photo-1600585152774-a5a31f4f0f90?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Palermo Soho · Loft',z:'Palermo',op:'alquiler',p:2200,img:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Belgrano R · Casa',z:'Belgrano',op:'venta',p:470000,img:'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Recoleta · 4 amb',z:'Recoleta',op:'venta',p:410000,img:'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Caballito · 2 amb',z:'Caballito',op:'alquiler',p:1200,img:'https://images.unsplash.com/photo-1600563440091-ab11f30e01d3?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Nordelta · Casa 6 amb',z:'Nordelta',op:'venta',p:720000,img:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Puerto Madero · 3 amb',z:'Puerto Madero',op:'venta',p:690000,img:'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Palermo · 1 amb',z:'Palermo',op:'alquiler',p:980,img:'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Belgrano · 3 amb',z:'Belgrano',op:'venta',p:295000,img:'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Recoleta · Loft',z:'Recoleta',op:'alquiler',p:2100,img:'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Caballito · 4 amb',z:'Caballito',op:'venta',p:350000,img:'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Puerto Madero · Penthouse',z:'Puerto Madero',op:'venta',p:1200000,img:'https://images.unsplash.com/photo-1600607687644-c7f34b5063a4?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Nordelta · Dúplex',z:'Nordelta',op:'alquiler',p:3800,img:'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Palermo Hollywood · 2 amb',z:'Palermo',op:'venta',p:230000,img:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'},
  {t:'Belgrano · 2 amb premium',z:'Belgrano',op:'alquiler',p:1700,img:'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=80',url:'../index.html#cta'}
];

const FALLBACK_IMG = 'https://placehold.co/1200x800/e8edf3/111827?text=Propiedad';
const grid = document.getElementById('propGrid');
const fOp = document.getElementById('fOp');
const fZona = document.getElementById('fZona');
const fPrecio = document.getElementById('fPrecio');

const bucket = (v)=>{ if(v<=200000) return 'low'; if(v<=400000) return 'mid'; return 'high'; };

function render(){
  const op=fOp.value, zona=fZona.value, pr=fPrecio.value;
  const list = propsData.filter(p => (op==='all'||p.op===op) && (zona==='all'||p.z===zona) && (pr==='all'||bucket(p.p)===pr));
  grid.innerHTML = list.map(p=>`<a class="card" href="${p.url}"><img src="${p.img}" alt="${p.t}" loading="lazy"><div class="card-b"><span class="pill">${p.op.toUpperCase()}</span><h3>${p.t}</h3><p>${p.z}</p><strong>USD ${Number(p.p).toLocaleString('es-AR')}</strong></div></a>`).join('');

  grid.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.src !== FALLBACK_IMG) img.src = FALLBACK_IMG;
    }, { once: true });
  });

  runCardAnimations();
}
[fOp,fZona,fPrecio].forEach(el=>el.addEventListener('change',render));
render();

const appearEl = document.querySelector('.appear-up');
if (appearEl && window.gsap) {
  gsap.fromTo(appearEl,
    { y: 42, opacity: 0, scale: 0.985 },
    { y: 0, opacity: 1, scale: 1, duration: 0.95, ease: 'power3.out' }
  );
}

function runCardAnimations() {
  if (!window.gsap) return;
  gsap.from('.card', {
    y: 14,
    opacity: 0,
    duration: 0.45,
    stagger: 0.03,
    ease: 'power2.out',
    overwrite: true,
  });
}

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.filters', {
    y: 12,
    opacity: 0,
    duration: 0.5,
    ease: 'power2.out',
    scrollTrigger: { trigger: '.filters', start: 'top 88%' }
  });
}