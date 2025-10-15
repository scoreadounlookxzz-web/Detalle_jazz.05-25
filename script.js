const FECHA_CORRECTA = { dia: 26, mes: 8, anio: 22 };
const RANGO = { dia: { min: 0, max: 31 }, mes: { min: 0, max: 12 }, anio: { min: 0, max: 99 } };
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $('#app'), ok = $('#ok');
const recuerdos = $('#recuerdos');
const closeBtn = $('#close-btn');

// Fcha de la relacion
const FECHA_INICIO = new Date(2023, 4, 1);

const state = { dia: 0, mes: 0, anio: 0 };

function two(n) { return String(n).padStart(2, '0'); }
function wrap(v, min, max) { if (v < min) return max; if (v > max) return min; return v; }
function setValue(type, val) {
  const { min, max } = RANGO[type];
  state[type] = wrap(val, min, max);
  const dial = $(`.dial[data-type="${type}"]`);
  dial.querySelector('[data-value]').textContent = two(state[type]);
  check();
}
function step(type, dir) { setValue(type, state[type] + dir); }

$$('.dial').forEach(dial => {
  const type = dial.getAttribute('data-type');
  dial.querySelector('.up').addEventListener('click', () => step(type, +1));
  dial.querySelector('.down').addEventListener('click', () => step(type, -1));
});

let unlocked = false;
function check() {
  if (unlocked) return;
  if (state.dia === FECHA_CORRECTA.dia && state.mes === FECHA_CORRECTA.mes && state.anio === FECHA_CORRECTA.anio) {
    unlocked = true;
    app.classList.add('fade-out');
    setTimeout(() => {
      recuerdos.classList.add('active');
    }, 900);
  }
}

// botón de cierre
closeBtn.addEventListener('click', () => {
  recuerdos.classList.remove('active');
  setTimeout(() => {
    app.classList.remove('fade-out');
    // Resetear valores
    setValue('dia', 0);
    setValue('mes', 0);
    setValue('anio', 0);
    unlocked = false;
  }, 300);
});

// imágenes del carrusel en 3D
function setupCarousel() {
  const images = $$('.carousel-inner img');
  const angle = 360 / images.length;

  images.forEach((img, i) => {
    const rotateY = i * angle;
    img.style.transform = `rotateY(${rotateY}deg) translateZ(220px)`;
  });
}

// calcular el tiempo transcurrido
function calcularTiempoJuntos() {
  const ahora = new Date();
  const diferencia = ahora - FECHA_INICIO;
  
  const anos = Math.floor(diferencia / (1000 * 60 * 60 * 24 * 365));
  const meses = Math.floor((diferencia % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
  const dias = Math.floor((diferencia % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  return { anos, meses, dias, horas, minutos, segundos };
}

// actualizar el contdor
function actualizarContador() {
  const tiempo = calcularTiempoJuntos();
  
  $('#anos').textContent = tiempo.anos;
  $('#meses').textContent = tiempo.meses;
  $('#dias').textContent = tiempo.dias;
  $('#horas').textContent = tiempo.horas;
  $('#minutos').textContent = tiempo.minutos;
  $('#segundos').textContent = tiempo.segundos;
}



// modal de carta de amor
const cartaImagen = $('#carta-imagen');
const cartaModal = $('#carta-modal');
const cartaCloseBtn = $('#carta-close-btn');

cartaImagen.addEventListener('click', () => {
  cartaModal.classList.add('active');
});

cartaCloseBtn.addEventListener('click', () => {
  cartaModal.classList.remove('active');
});

cartaModal.addEventListener('click', (e) => {
  if (e.target === cartaModal) {
    cartaModal.classList.remove('active');
  }
});

// crear efecto de partículas
function crearExplosionParticulas(x, y) {
  const coloresRosa = [
    '#ff69b4', '#ff1493', '#ff91a4', '#ffc0cb', 
    '#ffb6c1', '#ff20b2', '#ff5aa5', '#ff2a83',
    '#ffb3d7', '#ffd0e7', '#ff8fa3', '#ff407a'
  ];
  
  const numParticulas = 15 + Math.floor(Math.random() * 10);
  
  for (let i = 0; i < numParticulas; i++) {
    const particula = document.createElement('div');
    particula.className = 'particula';
    
    // Tamaño aleatorio de partícula
    const tamano = 4 + Math.random() * 8;
    particula.style.width = tamano + 'px';
    particula.style.height = tamano + 'px';
    
    // Color aleatorio rosa
    particula.style.backgroundColor = coloresRosa[Math.floor(Math.random() * coloresRosa.length)];
    
    // Posición inicial
    particula.style.left = (x - tamano/2) + 'px';
    particula.style.top = (y - tamano/2) + 'px';
    
    // Dirección aleatoria
    const angulo = Math.random() * 2 * Math.PI;
    const velocidad = 50 + Math.random() * 100;
    const deltaX = Math.cos(angulo) * velocidad;
    const deltaY = Math.sin(angulo) * velocidad;
    
    // Agregar al DOM
    document.body.appendChild(particula);
    
    // Animar la partícula
    setTimeout(() => {
      particula.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.2) rotate(720deg)`;
    }, 10);
    
    // Remover después de la animación
    setTimeout(() => {
      if (particula.parentNode) {
        particula.parentNode.removeChild(particula);
      }
    }, 2000);
  }
}

// Event listener para clicks en la sección de recuerdos
recuerdos.addEventListener('click', (e) => {
  // Solo crear partículas si la sección de recuerdos está activa
  if (recuerdos.classList.contains('active')) {
    crearExplosionParticulas(e.clientX, e.clientY);
  }
});

// Inicializar carrusel y contador
document.addEventListener('DOMContentLoaded', () => {
  setupCarousel();
  actualizarContador();
  // Actualizar contador cada segundo
  setInterval(actualizarContador, 1000);
});