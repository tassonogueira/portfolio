/*
  ============================================================
  PROJETOS DO PORTFÓLIO — edite SÓ este array para adicionar
  ou atualizar projetos. O layout (destaque + grade) se monta
  sozinho a partir daqui, sem retrabalho de HTML/CSS.

  Campos de cada projeto:
    titulo    (obrigatório) nome exibido no card
    descricao (obrigatório) 1–2 frases honestas sobre o projeto
    tags      lista curta de tecnologias/temas
    github    URL do repositório, ou "" se não houver
    demo      URL para testar ao vivo, ou "" se ainda não houver
              (o botão "Testar ao vivo" só aparece se preenchido —
               só preencha quando o projeto estiver bom, seguro,
               sem bug e testado)
    destaque  true em UM projeto: ele vira o card grande no topo.
              Os demais vão para a grade, na ordem do array.

  Para incluir AudioFix, ShortsEngine, Web Scraper e o jogo
  Audaz quando estiverem prontos e testados, copie um bloco
  abaixo, cole no array e preencha com os links reais. Exemplo:

    {
      titulo: "Audaz",
      descricao: "Jogo jogável no navegador: ...",
      tags: ["JavaScript", "Jogo"],
      github: "https://github.com/tassonogueira/...",
      demo: "https://...",
      destaque: false
    },
  ============================================================
*/
const PROJETOS = [
  {
    titulo: "Calculadora do Motorista",
    descricao: "Aplicação para definir metas de ganhos e ajudar motoristas de aplicativos de mobilidade a gerenciar e otimizar tempo e corridas.",
    tags: ["React", "TypeScript", "APIs"],
    github: "https://github.com/tassonogueira/Calculadora-do-Motorista-",
    demo: "",
    destaque: true
  },
  {
    titulo: "Santo Café",
    descricao: "Landing page criada como atividade complementar, com foco em apresentação visual, estrutura de página e fundamentos de front-end.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/tassonogueira/LandingPage_SantoCafe",
    demo: "",
    destaque: false
  },
  {
    titulo: "E-commerce / Blacktie",
    descricao: "Projeto de loja online em TypeScript, voltado à experiência de vitrine e à construção de uma presença digital para vendas.",
    tags: ["TypeScript", "React", "Firebase"],
    github: "https://github.com/tassonogueira/E-comerce",
    demo: "",
    destaque: false
  }
];

/* ---------- renderização (não precisa editar daqui para baixo) ---------- */
(function renderizarProjetos() {
  var destaqueEl = document.getElementById("projeto-destaque");
  var gradeEl = document.getElementById("projetos-grade");
  if (!destaqueEl || !gradeEl || !Array.isArray(PROJETOS)) return;

  function escapar(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function urlSegura(url) {
    return typeof url === "string" && /^https:\/\//.test(url.trim()) ? url.trim() : "";
  }

  function linksDoProjeto(p) {
    var demo = urlSegura(p.demo);
    var github = urlSegura(p.github);
    var html = "";
    if (demo) {
      html += '<a class="botao botao-principal" href="' + escapar(demo) +
        '" target="_blank" rel="noopener noreferrer">Testar ao vivo ↗</a>';
    }
    if (github) {
      html += '<a class="botao" href="' + escapar(github) +
        '" target="_blank" rel="noopener noreferrer">Ver no GitHub ↗</a>';
    }
    return html ? '<p class="projeto-acoes">' + html + "</p>" : "";
  }

  function tagsDoProjeto(p) {
    if (!Array.isArray(p.tags) || !p.tags.length) return "";
    return '<ul class="projeto-tags">' + p.tags.map(function (t) {
      return "<li>" + escapar(t) + "</li>";
    }).join("") + "</ul>";
  }

  var numero = 0;
  PROJETOS.forEach(function (p) {
    numero += 1;
    var rotulo = (numero < 10 ? "0" : "") + numero;
    if (p.destaque) {
      destaqueEl.innerHTML =
        '<article class="projeto-destaque reveal">' +
          '<p class="projeto-rotulo">Projeto em destaque · ' + rotulo + "</p>" +
          "<h3>" + escapar(p.titulo) + "</h3>" +
          "<p>" + escapar(p.descricao) + "</p>" +
          tagsDoProjeto(p) + linksDoProjeto(p) +
        "</article>";
    } else {
      var card = document.createElement("article");
      card.className = "projeto-card reveal";
      card.innerHTML =
        '<p class="projeto-rotulo">' + rotulo + "</p>" +
        "<h3>" + escapar(p.titulo) + "</h3>" +
        "<p>" + escapar(p.descricao) + "</p>" +
        tagsDoProjeto(p) + linksDoProjeto(p);
      gradeEl.appendChild(card);
    }
  });
})();
