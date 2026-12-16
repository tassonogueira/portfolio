/* Revelação calma ao rolar + ano do rodapé.
   O conteúdo é visível por padrão: a classe "js" no <html> é o que
   permite o estado inicial deslocado, e tudo é revelado mesmo se o
   IntersectionObserver não existir ou falhar. */
(function () {
  "use strict";

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());

  var alvos = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!alvos.length) return;

  var prefereMenosMovimento = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefereMenosMovimento || !("IntersectionObserver" in window)) {
    alvos.forEach(function (el) { el.classList.add("in"); });
    return;
  }

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("in");
        observador.unobserve(entrada.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  alvos.forEach(function (el) { observador.observe(el); });

  /* Rede de segurança: nada fica escondido por mais de 2,5s. */
  window.setTimeout(function () {
    alvos.forEach(function (el) { el.classList.add("in"); });
  }, 2500);
})();
