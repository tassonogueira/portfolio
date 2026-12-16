/* Revelação calma ao rolar, ano do rodapé e 3D leve:
   - hero com camadas em parallax ao rolar e inclinação sutil
     seguindo o ponteiro (só em telas com mouse);
   - cards de projeto com tilt 3D sutil, sombra e brilho que
     acompanham o cursor (só ponteiro fino; toque não inclina).
   O conteúdo é visível por padrão: a classe "js" no <html> é o que
   permite o estado inicial deslocado, e tudo é revelado mesmo se o
   IntersectionObserver não existir ou falhar. Com
   prefers-reduced-motion, nada de parallax nem tilt. */
(function () {
  "use strict";

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());

  var prefereMenosMovimento = !!(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var ponteiroFino = !!(window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches);

  /* ---------- revelação ao rolar ---------- */
  var alvos = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (prefereMenosMovimento || !("IntersectionObserver" in window)) {
    alvos.forEach(function (el) { el.classList.add("in"); });
  } else if (alvos.length) {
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
  }

  if (prefereMenosMovimento) return;

  function limitar(valor, minimo, maximo) {
    return Math.min(maximo, Math.max(minimo, valor));
  }

  /* ---------- hero: parallax + inclinação sutil ---------- */
  var hero = document.querySelector(".hero");

  if (hero) {
    var alvoRx = 0, alvoRy = 0, atualRx = 0, atualRy = 0;
    var alvoRolagem = 0, atualRolagem = 0;
    var quadroHero = null;

    function aplicarHero() {
      atualRx += (alvoRx - atualRx) * 0.08;
      atualRy += (alvoRy - atualRy) * 0.08;
      atualRolagem += (alvoRolagem - atualRolagem) * 0.12;

      var p = atualRolagem;
      hero.style.setProperty("--hero-rx", atualRx.toFixed(3) + "deg");
      hero.style.setProperty("--hero-ry", atualRy.toFixed(3) + "deg");
      hero.style.setProperty("--hero-opiniao-y", (-8 * p).toFixed(2) + "px");
      hero.style.setProperty("--hero-nome-y", (-16 * p).toFixed(2) + "px");
      hero.style.setProperty("--hero-explore-y", (-30 * p).toFixed(2) + "px");
      hero.style.setProperty("--hero-resumo-y", (-20 * p).toFixed(2) + "px");
      hero.style.setProperty("--hero-fundo-y", (26 * p).toFixed(2) + "px");

      var assentado =
        Math.abs(alvoRx - atualRx) < 0.01 &&
        Math.abs(alvoRy - atualRy) < 0.01 &&
        Math.abs(alvoRolagem - atualRolagem) < 0.001;

      if (assentado) {
        quadroHero = null;
      } else {
        quadroHero = window.requestAnimationFrame(aplicarHero);
      }
    }

    function agendarHero() {
      if (quadroHero === null) {
        quadroHero = window.requestAnimationFrame(aplicarHero);
      }
    }

    function medirRolagem() {
      var caixa = hero.getBoundingClientRect();
      var altura = caixa.height || 1;
      alvoRolagem = limitar(-caixa.top / altura, 0, 1);
      agendarHero();
    }

    window.addEventListener("scroll", medirRolagem, { passive: true });
    window.addEventListener("resize", medirRolagem, { passive: true });
    medirRolagem();

    if (ponteiroFino) {
      hero.addEventListener("pointermove", function (evento) {
        var caixa = hero.getBoundingClientRect();
        if (!caixa.width || !caixa.height) return;
        var nx = (evento.clientX - caixa.left) / caixa.width - 0.5;
        var ny = (evento.clientY - caixa.top) / caixa.height - 0.5;
        alvoRy = nx * 4;
        alvoRx = -ny * 3;
        hero.style.setProperty("--hero-brilho-x", ((nx + 0.5) * 100).toFixed(1) + "%");
        hero.style.setProperty("--hero-brilho-y", ((ny + 0.5) * 100).toFixed(1) + "%");
        agendarHero();
      }, { passive: true });

      hero.addEventListener("pointerleave", function () {
        alvoRx = 0;
        alvoRy = 0;
        agendarHero();
      }, { passive: true });
    }
  }

  /* ---------- cards: tilt 3D sutil (só ponteiro fino) ---------- */
  if (!ponteiroFino) return;

  var cards = Array.prototype.slice.call(
    document.querySelectorAll(".projeto-destaque, .projeto-card")
  );

  cards.forEach(function (card) {
    var quadro = null;
    var ultimoEvento = null;
    var temporizadorSaida = null;
    var inclinacaoMaxima = card.classList.contains("projeto-destaque") ? 4 : 7;

    function aplicarTilt() {
      quadro = null;
      if (!ultimoEvento) return;
      var caixa = card.getBoundingClientRect();
      if (!caixa.width || !caixa.height) return;

      var px = limitar((ultimoEvento.clientX - caixa.left) / caixa.width, 0, 1);
      var py = limitar((ultimoEvento.clientY - caixa.top) / caixa.height, 0, 1);
      var ry = (px - 0.5) * 2 * inclinacaoMaxima;
      var rx = (0.5 - py) * 2 * inclinacaoMaxima;

      card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      card.style.setProperty("--tilt-sx", (-ry * 2.2).toFixed(1));
      card.style.setProperty("--tilt-sy", (rx * 1.6).toFixed(1));
      card.style.transform =
        "perspective(900px) rotateX(" + rx.toFixed(2) + "deg)" +
        " rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
    }

    card.addEventListener("pointermove", function (evento) {
      if (evento.pointerType && evento.pointerType !== "mouse") return;
      ultimoEvento = evento;
      if (temporizadorSaida !== null) {
        window.clearTimeout(temporizadorSaida);
        temporizadorSaida = null;
      }
      card.classList.remove("tilt-saindo");
      card.classList.add("tilt-ativo");
      if (quadro === null) {
        quadro = window.requestAnimationFrame(aplicarTilt);
      }
    }, { passive: true });

    card.addEventListener("pointerleave", function () {
      ultimoEvento = null;
      if (quadro !== null) {
        window.cancelAnimationFrame(quadro);
        quadro = null;
      }
      card.classList.remove("tilt-ativo");
      card.classList.add("tilt-saindo");
      card.style.transform = "";
      temporizadorSaida = window.setTimeout(function () {
        card.classList.remove("tilt-saindo");
        temporizadorSaida = null;
      }, 520);
    }, { passive: true });
  });
})();
