/* ===== Utilitários globais ===== */

// Hamburguer menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('aberto');
  });
}

// Marca link ativo na navbar
(function marcarAtivo() {
  const pagina = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === pagina) a.classList.add('ativo');
  });
})();

// Animação de entrada suave ao rolar
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animar').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

// Carrega dados de Brusque do JSON local
async function carregarDadosBrusque() {
  try {
    const res = await fetch('data/brusque.json');
    return await res.json();
  } catch {
    return null;
  }
}

// Busca clima atual via Open-Meteo (sem chave de API)
async function buscarClima(lat = -27.0972, lon = -48.9172) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=America%2FSao_Paulo&language=pt`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.current;
  } catch {
    return null;
  }
}

// Código WMO → descrição em português
function descricaoClima(code) {
  if (code === 0) return 'Céu limpo';
  if (code <= 3) return 'Parcialmente nublado';
  if (code <= 48) return 'Nublado / neblina';
  if (code <= 67) return 'Chuva';
  if (code <= 77) return 'Neve / granizo';
  if (code <= 82) return 'Aguaceiro';
  if (code <= 99) return 'Tempestade';
  return 'Sem dados';
}

// Formata número grande
function formatNum(n) {
  return Number(n).toLocaleString('pt-BR');
}
