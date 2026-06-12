/* ============================================================
   CONFIGURAÇÃO
   ------------------------------------------------------------
   MUSIC_VIDEO_ID: cole aqui APENAS o ID do vídeo do YouTube.
   Ex.: para https://www.youtube.com/watch?v=dQw4w9WgXcQ
   o ID é "dQw4w9WgXcQ".
   Se ficar vazio (""), o site funciona normalmente sem música.
   ============================================================ */
const MUSIC_VIDEO_ID = "-YzDsDMYqdw";

/* Data em que tudo começou: 09 de agosto de 2019 */
const START_DATE = new Date(2019, 7, 9, 22, 0, 0);

/* ============ CONTADOR AO VIVO ============ */
function updateCounters() {
  const now = new Date();

  let anos = now.getFullYear() - START_DATE.getFullYear();
  let meses = now.getMonth() - START_DATE.getMonth();
  let dias = now.getDate() - START_DATE.getDate();

  if (dias < 0) {
    meses--;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    dias += prevMonth.getDate();
  }
  if (meses < 0) { anos--; meses += 12; }

  const horas = now.getHours() >= START_DATE.getHours()
    ? now.getHours() - START_DATE.getHours()
    : 24 - (START_DATE.getHours() - now.getHours());
  const min = now.getMinutes();
  const seg = now.getSeconds();

  const values = { anos, meses, dias, horas, min, seg };
  document.querySelectorAll(".counter").forEach(counter => {
    Object.entries(values).forEach(([key, val]) => {
      const el = counter.querySelector(`[data-c="${key}"]`);
      if (el && el.textContent !== String(val)) el.textContent = val;
    });
  });
}
updateCounters();
setInterval(updateCounters, 1000);

/* ============ MOSAICO (58 momentos) ============ */
(function buildMosaic() {
  const mosaic = document.getElementById("mosaic");
  if (!mosaic) return;
  const total = 58;
  // ordem embaralhada de forma determinística, pra misturar épocas
  const order = [];
  for (let i = 1; i <= total; i++) order.push(i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = (i * 7 + 13) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  const frag = document.createDocumentFragment();
  order.forEach(n => {
    const img = document.createElement("img");
    img.src = `assets/img/momento-${String(n).padStart(2, "0")}.webp`;
    img.alt = "Um momento nosso";
    img.loading = "lazy";
    frag.appendChild(img);
  });
  mosaic.appendChild(frag);
})();

/* ============ LIGHTBOX ============ */
(function lightbox() {
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  let items = [];
  let index = 0;

  function collect() {
    items = Array.from(document.querySelectorAll("[data-lightbox] img, .photo img"));
  }
  function show(i) {
    index = (i + items.length) % items.length;
    lbImg.src = items[index].src;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function close() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  document.addEventListener("click", e => {
    const img = e.target.closest("[data-lightbox] img, .photo img");
    if (img) {
      collect();
      show(items.indexOf(img));
      return;
    }
    if (e.target.closest(".lb-close") || e.target === lb) close();
    if (e.target.closest(".lb-prev")) show(index - 1);
    if (e.target.closest(".lb-next")) show(index + 1);
  });

  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  // swipe no celular
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
})();

/* ============ CORAÇÕES FLUTUANTES ============ */
function heartsAnimation(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H, hearts = [];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    W = canvas.width = rect.width;
    H = canvas.height = rect.height;
  }
  resize();
  window.addEventListener("resize", resize);

  function spawn() {
    return {
      x: Math.random() * W,
      y: H + 20,
      size: 8 + Math.random() * 16,
      speed: .35 + Math.random() * .8,
      drift: (Math.random() - .5) * .6,
      alpha: .15 + Math.random() * .4,
      phase: Math.random() * Math.PI * 2
    };
  }
  for (let i = 0; i < 18; i++) {
    const h = spawn();
    h.y = Math.random() * H;
    hearts.push(h);
  }

  function drawHeart(x, y, s, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s / 30, s / 30);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#ffb9c2";
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.bezierCurveTo(-16, -8, -8, -22, 0, -12);
    ctx.bezierCurveTo(8, -22, 16, -8, 0, 8);
    ctx.fill();
    ctx.restore();
  }

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    hearts.forEach((h, i) => {
      h.y -= h.speed;
      h.x += Math.sin(h.phase + h.y * .015) * h.drift;
      if (h.y < -30) hearts[i] = spawn();
      drawHeart(h.x, h.y, h.size, h.alpha);
    });
    requestAnimationFrame(loop);
  })();
}

/* ============ CONVERSAS WHATSAPP ANIMADAS ============ */
(function waChats() {
  const phones = document.querySelectorAll(".wa-phone");
  if (!phones.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    phones.forEach(p => p.querySelectorAll(".wa-msg").forEach(m => m.classList.add("shown")));
    return;
  }

  function scrollChat(chat) {
    chat.scrollTo({ top: chat.scrollHeight, behavior: "smooth" });
  }

  function play(phone) {
    if (phone.dataset.playing) return;
    phone.dataset.playing = "1";
    phone.classList.remove("done");

    const chat = phone.querySelector(".wa-chat");
    const typing = phone.querySelector(".wa-typing");
    const msgs = Array.from(phone.querySelectorAll(".wa-msg"));
    msgs.forEach(m => m.classList.remove("shown"));
    chat.scrollTo({ top: 0 });

    const timers = [];
    let delay = 600;

    msgs.forEach(m => {
      const isRecv = m.classList.contains("recv");
      // quem manda "digita" por um tempo proporcional ao tamanho da mensagem
      const typeTime = Math.min(420 + m.textContent.length * 16, 1900);

      if (isRecv && !m.classList.contains("sticker")) {
        const t0 = delay;
        timers.push(setTimeout(() => { typing.classList.add("on"); scrollChat(chat); }, t0));
        delay += typeTime;
        timers.push(setTimeout(() => typing.classList.remove("on"), delay));
      } else {
        delay += 480;
      }

      timers.push(setTimeout(() => { m.classList.add("shown"); scrollChat(chat); }, delay));
      delay += 320;
    });

    timers.push(setTimeout(() => {
      phone.classList.add("done");
      delete phone.dataset.playing;
    }, delay + 400));
    phone._timers = timers;
  }

  function reset(phone) {
    (phone._timers || []).forEach(clearTimeout);
    delete phone.dataset.playing;
    phone.querySelector(".wa-typing").classList.remove("on");
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        play(en.target);
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.45 });

  phones.forEach(p => {
    io.observe(p);
    p.addEventListener("click", () => {
      if (p.classList.contains("done")) { reset(p); play(p); }
    });
  });
})();

/* ============ REVELAÇÃO COM CONFETE AZUL ============ */
(function revealCard() {
  const card = document.getElementById("reveal-card");
  if (!card) return;
  const canvas = card.querySelector(".reveal-canvas");
  const ctx = canvas.getContext("2d");
  const COLORS = ["#5ab1e8", "#7ec8f2", "#2e86c1", "#a8dcfa", "#cfeeff", "#3f9fe0", "#1f6fb2"];
  let raf = null;

  function burst() {
    const rect = card.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    const cx = canvas.width / 2;
    const cy = canvas.height * 0.62; // de onde o popper estoura
    const parts = [];
    for (let i = 0; i < 220; i++) {
      const ang = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.15; // leque pra cima
      const speed = 5 + Math.random() * 13;
      parts.push({
        x: cx + (Math.random() - .5) * 30,
        y: cy,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        w: 6 + Math.random() * 8,
        h: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - .5) * .35,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        flutter: Math.random() * Math.PI * 2,
        life: 160 + Math.random() * 80
      });
    }

    if (raf) cancelAnimationFrame(raf);
    let frame = 0;
    (function loop() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      parts.forEach(p => {
        if (p.life <= 0) return;
        alive = true;
        p.life--;
        p.vy += 0.22;                                  // gravidade
        p.vx *= 0.985; p.vy *= 0.985;                  // resistência do ar
        p.x += p.vx + Math.sin(p.flutter + frame * .08) * 1.1;
        p.y += p.vy;
        p.rot += p.vr;
        const fade = Math.min(1, p.life / 50);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.sin(p.flutter + frame * .12)); // efeito de papel girando
        ctx.globalAlpha = fade;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (alive) raf = requestAnimationFrame(loop);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    })();
  }

  card.addEventListener("click", () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!card.classList.contains("revealed")) {
      if (!reduced) burst();
      setTimeout(() => card.classList.add("revealed"), 220);
    } else if (!reduced) {
      burst(); // já revelado: estoura de novo, só pela alegria
    }
  });
})();

/* ============ MÚSICA (YouTube escondido) ============ */
let ytPlayer = null;
let musicPlaying = false;
const musicBtn = document.getElementById("music-toggle");

function setupMusic() {
  if (!MUSIC_VIDEO_ID) return;
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);

  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new YT.Player("yt-player", {
      videoId: MUSIC_VIDEO_ID,
      playerVars: {
        autoplay: 1,
        loop: 1,
        playlist: MUSIC_VIDEO_ID,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        playsinline: 1
      },
      events: {
        onReady: e => {
          e.target.setVolume(40);
          e.target.playVideo();
          musicPlaying = true;
          musicBtn.hidden = false;
        },
        onStateChange: e => {
          musicPlaying = e.data === YT.PlayerState.PLAYING;
          musicBtn.classList.toggle("paused", !musicPlaying);
        }
      }
    });
  };
}

if (musicBtn) {
  musicBtn.addEventListener("click", () => {
    if (!ytPlayer) return;
    musicPlaying ? ytPlayer.pauseVideo() : ytPlayer.playVideo();
  });
}

/* ============ ABERTURA ============ */
const splash = document.getElementById("splash");
const site = document.getElementById("site");

document.getElementById("open-btn").addEventListener("click", () => {
  site.hidden = false;
  setupMusic(); // o clique conta como interação: o navegador libera o áudio
  splash.classList.add("closed");

  heartsAnimation("hearts-canvas");
  heartsAnimation("hearts-canvas-2");
  initAnimations();

  setTimeout(() => splash.remove(), 1300);
});

/* ============ ANIMAÇÕES (GSAP) ============ */
function initAnimations() {
  const prelude = document.querySelector(".prelude");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof gsap === "undefined" || reduced) {
    if (prelude) prelude.classList.add("static"); // sem animação, frases empilhadas
    if (typeof gsap === "undefined") return;      // sem CDN, o site continua funcionando
  }
  gsap.registerPlugin(ScrollTrigger);

  // prelúdio — frases que se revezam conforme o scroll
  if (prelude && !prelude.classList.contains("static")) {
    const lines = gsap.utils.toArray(".prelude-line");
    gsap.set(lines, { opacity: 0, y: 60 });
    const tl = gsap.timeline({
      scrollTrigger: { trigger: ".prelude", start: "top top", end: "bottom bottom", scrub: 0.5 }
    });
    lines.forEach((line, i) => {
      tl.to(line, { opacity: 1, y: 0, duration: 1, ease: "power2.out" });
      tl.to(line, { opacity: 1, duration: 0.8 }); // segura a frase na tela
      if (i < lines.length - 1) tl.to(line, { opacity: 0, y: -60, duration: 1, ease: "power2.in" });
    });
    tl.to(lines[lines.length - 1], { opacity: 1, duration: 0.4 }); // respiro final
  }

  // entrada do hero
  gsap.from(".reveal-hero", {
    y: 46, opacity: 0,
    duration: 1.15, ease: "power3.out",
    stagger: .14, delay: .35
  });

  // parallax suave do fundo do hero
  gsap.to(".hero-bg", {
    yPercent: 14, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  // capítulos
  document.querySelectorAll(".chapter").forEach(ch => {
    const media = ch.querySelectorAll(".chapter-media, .duo, .reveal-wrap");
    const text = ch.querySelectorAll(".chapter-text");
    const gallery = ch.querySelectorAll(".gallery");

    if (text.length) gsap.from(text, {
      y: 60, opacity: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: ch, start: "top 78%" }
    });
    if (media.length) gsap.from(media, {
      y: 80, opacity: 0, rotate: 2, duration: 1.1, ease: "power3.out",
      scrollTrigger: { trigger: ch, start: "top 75%" }
    });
    if (gallery.length) gsap.from(gallery[0].children, {
      x: 90, opacity: 0, duration: .9, ease: "power3.out", stagger: .08,
      scrollTrigger: { trigger: gallery[0], start: "top 85%" }
    });
  });

  // mosaico
  gsap.from(".momentos .chapter-text", {
    y: 50, opacity: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: ".momentos", start: "top 75%" }
  });

  // carta
  gsap.from(".letter", {
    y: 80, opacity: 0, scale: .96, duration: 1.2, ease: "power3.out",
    scrollTrigger: { trigger: ".letter-section", start: "top 70%" }
  });

  // barra de progresso
  gsap.to("#progress-bar", {
    width: "100%", ease: "none",
    scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: .3 }
  });
}
