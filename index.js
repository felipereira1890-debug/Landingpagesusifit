// Susi Fit — index.js
// O HTML original não tinha nenhum JavaScript (as animações e o scroll suave
// são feitos só com CSS). Este arquivo fica pronto para receber seus scripts.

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
  // Exemplo: coloque aqui interações futuras (menu mobile, formulários, etc.)

