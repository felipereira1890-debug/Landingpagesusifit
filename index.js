// Susi Fit — index.js
// O HTML original não tinha nenhum JavaScript (as animações e o scroll suave


// Efeito reveal.

const elementos = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada)=> {
    if (entrada.isIntersecting) {

      entrada.target.classList.add("ativo");

      observer.unobserve(entrada.target);
    }

  });
}, {
  threshold: 0.15
});

elementos.forEach((elemento) => {
  observer.observe(elemento);
});


  // toch no carrossel

  const carrossel = document.querySelector('.carrossel-infinito');
  const trilha = document.querySelector('.trilha');

  let arrastando = false;
  let inicio = 0;
  let tempInicial = 0;

  const animacao = trilha.getAnimations()[0];

  const duracao = 15000; // duração da animação em milissegundos
  const velocidade = (trilha.scrollWidth / 2) / duracao; // velocidade em pixels por milissegundo

  carrossel.addEventListener('pointerdown', (e) => {
    arrastando = true;
    inicioX = e.clientX;
    tempoInicial = Number(animacao.currentTime);
    animacao.pause();

    carrossel.setPointerCapture(e.pointerId);
  });

  carrossel.addEventListener('pointermove', (e) => {

    if (!arrastando) return;
    const distancia = e.clientX - inicioX;

    let novoTempo = tempoInicial - (distancia / velocidade);

    novoTempo = (novoTempo % duracao) + duracao % duracao;

    animacao.currentTime = novoTempo;
  });

  function finalizarArraste() {
    if (!arrastando) return;
    arrastando = false;
    animacao.play();

  }
  carrossel.addEventListener('pointerup', finalizarArraste);
  carrossel.addEventListener('pointerleave', finalizarArraste);

 const player = document.getElementById('player-flutuante');
let temporizadorScroll;

window.addEventListener('scroll', () => {
  // 1. Mostra o player imediatamente ao rolar
  player.classList.remove('escondido');

  // 2. Limpa o cronômetro anterior enquanto ainda estiver rolando
  clearTimeout(temporizadorScroll);

  // 3. Inicia um novo cronômetro para esconder após parar de rolar
  temporizadorScroll = setTimeout(() => {
    player.classList.add('escondido');
  }, 3000); // 3000ms = 3 segundo parado para sumir
});