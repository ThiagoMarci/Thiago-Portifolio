// Fundo tech com partículas animadas
const canvas = document.getElementById('fundo-tech');
const ctx = canvas.getContext('2d');
let largura = canvas.width = window.innerWidth;
let altura = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  largura = canvas.width = window.innerWidth;
  altura = canvas.height = window.innerHeight;
});

const particulas = [];
const numParticulas = 80;

// Cria partículas
for(let i=0;i<numParticulas;i++){
  particulas.push({
    x: Math.random()*largura,
    y: Math.random()*altura,
    r: Math.random()*2+1,
    dx: (Math.random()-0.5)*0.7,
    dy: (Math.random()-0.5)*0.7
  });
}

function animarParticulas(){
  ctx.clearRect(0,0,largura,altura);
  
  // Desenha partículas
  particulas.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle = 'rgba(0,180,216,0.7)';
    ctx.fill();
    
    // Move partículas
    p.x += p.dx;
    p.y += p.dy;
    
    // Conecta partículas próximas
    particulas.forEach(o=>{
      let distancia = Math.hypot(p.x-o.x, p.y-o.y);
      if(distancia < 120){
        ctx.beginPath();
        ctx.moveTo(p.x,p.y);
        ctx.lineTo(o.x,o.y);
        ctx.strokeStyle = 'rgba(0,180,216,0.1)';
        ctx.stroke();
      }
    });

    // Mantém dentro da tela
    if(p.x < 0 || p.x > largura) p.dx *= -1;
    if(p.y < 0 || p.y > altura) p.dy *= -1;
  });

  requestAnimationFrame(animarParticulas);
}

animarParticulas();

// Scroll suave para navegação entre âncoras
document.querySelectorAll('nav a').forEach(anchor=>{
  anchor.addEventListener('click',function(e){
    e.preventDefault();
    const destino=document.querySelector(this.getAttribute('href'));
    if(destino){ destino.scrollIntoView({ behavior:'smooth' }); }
  });
});

// Animação de elementos ao aparecer na tela
const animados=document.querySelectorAll('.animar');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visivel');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.2});

animados.forEach(el=>observer.observe(el));
