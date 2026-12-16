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
  ============================================================
*/
const PROJETOS = [
  {
    titulo: "AudioFlix",
    descricao: "Central completa de músicas, discografias e playlists, com downloads e reparo e conversão de áudio em lote em uma única plataforma.",
    tags: ["React", "TypeScript", "Node.js"],
    github: "https://github.com/tassonogueira/AudioFlix",
    demo: "https://audioflix-bwkk.onrender.com/",
    destaque: true
  },
  {
    titulo: "ShortsEngine",
    descricao: "Automação com IA para criar vídeos verticais para Reels, Shorts e TikTok: roteiro, narração, legendas, renderização e metadados a partir de uma ideia.",
    tags: ["Python", "IA generativa", "FFmpeg"],
    github: "https://github.com/tassonogueira/shorts-engine-ia",
    demo: "https://shorts-engine-ia.onrender.com",
    destaque: false
  },
  {
    titulo: "Web Scraper Generator",
    descricao: "Extrai produtos — nome, preço e imagem — de lojas virtuais, com paginação automática, deduplicação e exportação em CSV, JSON e SQL.",
    tags: ["React", "TypeScript", "Express"],
    github: "https://github.com/tassonogueira/web-scraper-generator",
    demo: "https://web-scraper-generator.onrender.com",
    destaque: false
  },
  {
    titulo: "Audaz — Batedor de Comboio",
    descricao: "Jogo web de estratégia e carreira inspirado na rotina real de um batedor de escolta de cargas especiais: rotas, comboios, imprevistos e progressão profissional.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/tassonogueira/Audaz---Batedor-Game-V.02",
    demo: "https://audaz-batedor.onrender.com",
    destaque: false
  },
  {
    titulo: "Calculadora do Motorista",
    descricao: "Aplicação para definir metas de ganhos e ajudar motoristas de aplicativos de mobilidade a gerenciar e otimizar tempo e corridas.",
    tags: ["React", "TypeScript", "APIs"],
    github: "https://github.com/tassonogueira/Calculadora-do-Motorista-",
    demo: "",
    destaque: false
  },
  {
    titulo: "Santo Café",
    descricao: "Landing page criada como atividade complementar, com foco em apresentação visual, estrutura de página e fundamentos de front-end.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/tassonogueira/LandingPage_SantoCafe",
    demo: "https://tassonogueira.github.io/LandingPage_SantoCafe/",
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
