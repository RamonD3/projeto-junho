/* ============================================================
   Retrospectiva de Nós — engine
   Stories com progresso (estilo Wrapped), contador ao vivo,
   player de áudio com fallback silencioso e carta como letra.
   Nada para editar aqui: personalize tudo em js/config.js.
   ============================================================ */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const fmt = (n) => n.toLocaleString("pt-BR");
  const pad = (n) => String(n).padStart(2, "0");

  const inicio = new Date(CONFIG.inicio);
  const fotos = CONFIG.fotos;

  /* ---------- preenchimento estático a partir do CONFIG ---------- */

  $("#gate-nome").textContent = CONFIG.nomeDela;
  $("#head-casal").textContent = CONFIG.nomeCasal;
  $("#head-year").textContent = CONFIG.ano;
  $("#c-desde").textContent = inicio.toLocaleDateString("pt-BR", {
    day: "numeric", month: "long", year: "numeric",
  });
  $("#reveal-title").textContent = CONFIG.musica.titulo;
  $("#reveal-artist").textContent = CONFIG.musica.artista;
  $("#reveal-cover").src = fotos[0].src;
  $("#pl-casal").textContent = CONFIG.nomeCasal;
  $("#pl-title").textContent = CONFIG.musica.titulo;
  $("#pl-artist").textContent = CONFIG.musica.artista;
  $("#lyrics-sign").textContent = CONFIG.assinatura;
  $("#foot-text").textContent =
    `Feito com amor para ${CONFIG.nomeDela} — ${CONFIG.ano}`;

  fotos.forEach((f) => { const img = new Image(); img.src = f.src; });

  $("#stats-grid").innerHTML = [
    { id: "st-dias", valor: "0", rotulo: "dias lado a lado" },
    { id: "st-min", valor: "0", rotulo: "minutos de nós" },
    ...CONFIG.statsExtras,
  ].map((s, i) => `
    <div class="stat" style="--d:${(0.3 + i * 0.12).toFixed(2)}s">
      <b${s.id ? ` id="${s.id}"` : ""}>${s.valor}</b>
      <span>${s.rotulo}</span>
    </div>`).join("");

  $("#top-list").innerHTML = CONFIG.topMomentos.map((m, i) => `
    <li class="top-item" style="--d:${(0.25 + i * 0.12).toFixed(2)}s">
      <span class="rank">${i + 1}</span>
      <img class="thumb" src="${fotos[m.foto % fotos.length].src}" alt="">
      <span class="top-meta">
        <strong>${m.titulo}</strong>
        <small>${m.detalhe}</small>
      </span>
    </li>`).join("");

  $("#queue-list").innerHTML = CONFIG.fila.map((q) => `
    <div class="qrow">
      <img class="thumb" src="${fotos[q.foto % fotos.length].src}" alt="">
      <div class="qmeta">
        <strong>${q.titulo}</strong>
        <small>${q.data}</small>
      </div>
      <svg class="icon icon-sm qheart"><use href="#i-heart"/></svg>
    </div>`).join("");

  $("#lyrics-lines").innerHTML =
    CONFIG.carta.map((l) => `<p class="lyr">${l}</p>`).join("");

  /* ---------- contador ao vivo ---------- */

  function diferenca() {
    const agora = new Date();
    let meses = (agora.getFullYear() - inicio.getFullYear()) * 12 +
      (agora.getMonth() - inicio.getMonth());
    let ancora = new Date(inicio);
    ancora.setMonth(inicio.getMonth() + meses);
    if (ancora > agora) {
      meses--;
      ancora = new Date(inicio);
      ancora.setMonth(inicio.getMonth() + meses);
    }
    const resto = agora - ancora;
    const dias = Math.floor(resto / 864e5);
    const restoDia = resto - dias * 864e5;
    return {
      anos: Math.floor(meses / 12),
      meses: meses % 12,
      dias,
      horas: Math.floor(restoDia / 36e5),
      min: Math.floor(restoDia / 6e4) % 60,
      seg: Math.floor(restoDia / 1e3) % 60,
      totalDias: Math.floor((agora - inicio) / 864e5),
      totalMin: Math.floor((agora - inicio) / 6e4),
    };
  }

  function atualizaContador() {
    const d = diferenca();
    $("#c-dias").textContent = fmt(d.totalDias);

    const partes = [];
    if (d.anos) partes.push(`${d.anos} ${d.anos > 1 ? "anos" : "ano"}`);
    if (d.meses) partes.push(`${d.meses} ${d.meses > 1 ? "meses" : "mês"}`);
    partes.push(`${d.dias} ${d.dias === 1 ? "dia" : "dias"}`);
    const texto = partes.length > 1
      ? partes.slice(0, -1).join(", ") + " e " + partes[partes.length - 1]
      : partes[0];
    $("#c-breakdown").textContent = texto;
    $("#c-clock").textContent = `${pad(d.horas)}:${pad(d.min)}:${pad(d.seg)}`;

    $("#st-dias").textContent = fmt(d.totalDias);
    $("#st-min").textContent = fmt(d.totalMin);
  }

  atualizaContador();
  setInterval(atualizaContador, 1000);

  /* ---------- áudio (com fallback silencioso) ---------- */

  const audio = $("#audio");
  const playIco = $("#play-ico");
  let simulado = false;
  const simDur = 222; // 3:42 simulados quando não há musica.mp3
  let simPos = 0;
  let tocando = false;

  audio.src = CONFIG.musica.arquivo;
  let tentouFallback = false;
  audio.addEventListener("error", () => {
    // Se o navegador não tocar .m4a, tenta o .mp3 antes de cair no modo silencioso
    if (!tentouFallback && /\.m4a$/i.test(CONFIG.musica.arquivo)) {
      tentouFallback = true;
      audio.src = CONFIG.musica.arquivo.replace(/\.m4a$/i, ".mp3");
      if (tocando) audio.play().catch(() => { simulado = true; });
    } else {
      simulado = true;
    }
  });

  function atualizaPlayIcon() {
    playIco.setAttribute("href", tocando ? "#i-pause" : "#i-play");
  }

  function iniciarAudio() {
    tocando = true;
    if (!simulado) {
      const p = audio.play();
      if (p) p.catch(() => { simulado = true; });
    }
    atualizaPlayIcon();
  }

  function togglePlay() {
    tocando = !tocando;
    if (!simulado) {
      if (tocando) audio.play().catch(() => { simulado = true; });
      else audio.pause();
    }
    atualizaPlayIcon();
  }

  /* ---------- stories: engine de progresso ---------- */

  const stories = $("#stories");
  const storiesTop = $(".stories-top");
  const slides = [...stories.querySelectorAll(".slide")];
  const row = $("#progress-row");

  slides.forEach((s) => {
    s.style.background = s.dataset.bg;
    s.style.color = s.dataset.ink;
    const seg = document.createElement("div");
    seg.className = "seg";
    seg.innerHTML = "<i></i>";
    row.appendChild(seg);
  });
  const segs = [...row.children].map((s) => s.firstElementChild);

  let idx = -1;
  let elapsed = 0;
  let lastT = 0;
  let paused = false;
  let fotoTimer = null;
  let raf = null;

  function startFotoLoop(slide) {
    const img = $("#slide-foto");
    const cap = $("#slide-foto-cap");
    let fi = 0;
    const passo = Math.max(1800, Math.floor(+slide.dataset.dur / fotos.length));
    const aplica = () => {
      img.classList.remove("pop");
      void img.offsetWidth; // reinicia a animação
      img.src = fotos[fi].src;
      cap.textContent = fotos[fi].legenda;
      img.classList.add("pop");
    };
    aplica();
    fotoTimer = setInterval(() => {
      if (paused) return;
      fi = (fi + 1) % fotos.length;
      aplica();
    }, passo);
  }

  function show(i) {
    if (fotoTimer) { clearInterval(fotoTimer); fotoTimer = null; }
    idx = Math.max(0, i);
    elapsed = 0;
    slides.forEach((s, k) => s.classList.toggle("active", k === idx));
    segs.forEach((f, k) => {
      f.style.transform = k < idx ? "scaleX(1)" : "scaleX(0)";
    });
    storiesTop.style.setProperty("--ink", slides[idx].dataset.ink);
    if (slides[idx].dataset.hook === "fotos") startFotoLoop(slides[idx]);
  }

  /* ---------- player ---------- */

  const player = $("#player");
  const scroller = $(".player-scroll");
  const seek = $("#seek");
  const tCur = $("#t-cur");
  const tDur = $("#t-dur");
  const artA = $("#art-a");
  const artB = $("#art-b");
  const artCap = $("#art-cap");

  let fotoIdx = 0;
  let frente = artA;
  let seeking = false;
  let artClock = 0;

  artA.src = fotos[0].src;
  artB.style.opacity = 0;
  artCap.textContent = fotos[0].legenda;

  function trocaArte(n) {
    fotoIdx = (n + fotos.length) % fotos.length;
    const tras = frente === artA ? artB : artA;
    tras.src = fotos[fotoIdx].src;
    tras.style.opacity = 1;
    frente.style.opacity = 0;
    frente = tras;
    artCap.textContent = fotos[fotoIdx].legenda;
  }

  function fmtT(s) {
    s = Math.max(0, Math.floor(s));
    return `${Math.floor(s / 60)}:${pad(s % 60)}`;
  }

  function duracao() {
    return simulado ? simDur : (audio.duration || 0);
  }

  function pintaSeek() {
    const p = seek.value / 10;
    seek.style.background =
      `linear-gradient(to right, #fff ${p}%, rgba(255,255,255,.3) ${p}%)`;
  }

  function tickPlayer(dt) {
    if (player.hidden) return;
    if (simulado && tocando) {
      simPos += dt / 1000;
      if (simPos >= simDur) simPos = 0;
    }
    const dur = duracao();
    const pos = simulado ? simPos : audio.currentTime;
    if (!seeking && dur > 0) {
      seek.value = Math.round((pos / dur) * 1000);
      pintaSeek();
    }
    tCur.textContent = fmtT(pos);
    tDur.textContent = dur > 0 ? fmtT(dur) : "--:--";

    if (tocando) {
      artClock += dt;
      if (artClock > 8000) { artClock = 0; trocaArte(fotoIdx + 1); }
    }
  }

  function abrirPlayer() {
    stories.hidden = true;
    paused = true;
    player.hidden = false;
    scroller.scrollTop = 0;
  }

  /* ---------- loop principal ---------- */

  function loop(t) {
    if (!lastT) lastT = t;
    const dt = t - lastT;
    lastT = t;

    if (!paused && !stories.hidden && idx >= 0) {
      elapsed += dt;
      const dur = +slides[idx].dataset.dur;
      segs[idx].style.transform = `scaleX(${Math.min(1, elapsed / dur)})`;
      if (elapsed >= dur) {
        if (idx < slides.length - 1) show(idx + 1);
        else abrirPlayer();
      }
    }

    tickPlayer(dt);
    raf = requestAnimationFrame(loop);
  }

  /* ---------- navegação por toque (tap e segurar para pausar) ---------- */

  let downAt = 0;
  const zones = $("#tap-zones");

  zones.addEventListener("pointerdown", () => {
    downAt = performance.now();
    paused = true;
  });

  zones.addEventListener("pointerup", (e) => {
    const segurou = performance.now() - downAt;
    paused = false;
    if (segurou < 260) {
      if (e.target.id === "tz-prev") {
        // No início do slide volta um; depois de 1,2s reinicia o atual
        show(elapsed > 1200 || idx === 0 ? idx : idx - 1);
      } else if (idx < slides.length - 1) {
        show(idx + 1);
      } else {
        abrirPlayer();
      }
    }
  });

  zones.addEventListener("pointercancel", () => { paused = false; });
  zones.addEventListener("contextmenu", (e) => e.preventDefault());

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) paused = true;
    else if (!stories.hidden) paused = false;
    lastT = 0;
  });

  /* ---------- eventos ---------- */

  $("#btn-iniciar").addEventListener("click", () => {
    iniciarAudio(); // precisa acontecer dentro do gesto do usuário
    $("#gate").hidden = true;
    stories.hidden = false;
    show(0);
    if (!raf) raf = requestAnimationFrame(loop);
  });

  $("#btn-player").addEventListener("click", abrirPlayer);

  $("#btn-back").addEventListener("click", () => {
    player.hidden = true;
    stories.hidden = false;
    paused = false;
    show(0);
  });

  $("#btn-play").addEventListener("click", togglePlay);
  $("#btn-next").addEventListener("click", () => trocaArte(fotoIdx + 1));
  $("#btn-prev").addEventListener("click", () => trocaArte(fotoIdx - 1));

  $("#btn-like").addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.classList.toggle("liked");
    b.querySelector("use").setAttribute(
      "href", b.classList.contains("liked") ? "#i-heart" : "#i-heart-o");
  });

  $("#btn-shuffle").addEventListener("click", (e) =>
    e.currentTarget.classList.toggle("active"));

  $("#btn-repeat").addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.classList.toggle("active");
    audio.loop = b.classList.contains("active");
  });

  seek.addEventListener("input", () => {
    seeking = true;
    pintaSeek();
    tCur.textContent = fmtT((seek.value / 1000) * duracao());
  });

  seek.addEventListener("change", () => {
    const novo = (seek.value / 1000) * duracao();
    if (simulado) simPos = novo;
    else if (duracao()) audio.currentTime = novo;
    seeking = false;
  });

  /* ---------- carta: linhas acendem ao rolar (estilo letra) ---------- */

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.target.classList.toggle("on", en.isIntersecting));
  }, { root: scroller, rootMargin: "-30% 0px -45% 0px", threshold: 0 });

  document.querySelectorAll(".lyr").forEach((l) => io.observe(l));
})();
