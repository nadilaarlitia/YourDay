(() => {
  const cfg = window.BIRTHDAY_CONFIG || {};

  // Elements
  const stageEnvelope = document.getElementById("stage-envelope");
  const stageCandle = document.getElementById("stage-candle");
  const stageLetter = document.getElementById("stage-letter");

  const envelopeVisual = document.getElementById("envelope-visual");
  const openEnvelopeBtn = document.getElementById("open-envelope-btn");
  const candleBtn = document.getElementById("candle-btn");
  const psToggle = document.getElementById("ps-toggle");
  const psContent = document.getElementById("ps-content");
  const loveBtn = document.getElementById("love-btn");
  const lovePopupLayer = document.getElementById("love-popup-layer");
  const replayBtn = document.getElementById("replay-btn");
  const audioToggle = document.getElementById("audio-toggle");
  const audioLabel = audioToggle.querySelector(".audio-label");

  let isOpening = false;
  let isCandleBlown = false;

  // ==========================================================
  // 1. POPULATE CONTENT FROM CONFIG
  // ==========================================================
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function hydrateContent() {
    setText("top-date", cfg.dateLabel || "On Your Special Day");
    setText("envelope-eyebrow", cfg.envelopeEyebrow);
    setText("envelope-title", cfg.envelopeTitle);
    setText("envelope-subtitle", cfg.envelopeSubtitle);
    setText("open-btn-text", cfg.openButtonText || "Buka Suratnya");

    setText("candle-title", cfg.candleTitle);
    setText("candle-subtitle", cfg.candleSubtitle);
    setText("candle-prompt", cfg.candlePrompt);

    setText("letter-greeting", cfg.letterGreeting || "Hai,");
    setText("recipient-name", cfg.recipientName || "Kamu");
    setText("letter-closing", cfg.letterClosing || "With warmth,");
    setText("sender-name", cfg.senderName || "");

    const ageBadge = document.getElementById("age-badge");
    if (ageBadge) {
      if (cfg.age && String(cfg.age).trim() !== "") {
        ageBadge.textContent = `Turning ${cfg.age}`;
        ageBadge.hidden = false;
      } else {
        ageBadge.hidden = true;
      }
    }

    const letterBody = document.getElementById("letter-body");
    if (letterBody && Array.isArray(cfg.letterParagraphs)) {
      letterBody.innerHTML = "";
      cfg.letterParagraphs.forEach((paragraph, index) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        p.style.animationDelay = `${0.2 + index * 0.28}s`;
        letterBody.appendChild(p);
      });
    }

    setText("memories-title", cfg.memoriesTitle);
    setText("memories-subtitle", cfg.memoriesSubtitle);
    renderPolaroids();

    setText("love-btn-text", cfg.loveButtonText || "Pencet Love");
    setText("ps-label", cfg.psLabel);
    setText("ps-reveal-text", cfg.psRevealText);
  }

  function createAccentSvg(accent) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 200 150");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("aria-hidden", "true");

    if (accent === "vinyl") {
      svg.innerHTML = `
        <circle cx="100" cy="75" r="46" fill="#7A8450" stroke="#F9CDD5" stroke-opacity="0.7" stroke-width="1.5"/>
        <circle cx="100" cy="75" r="34" fill="none" stroke="#F9CDD5" stroke-opacity="0.25" stroke-width="1"/>
        <circle cx="100" cy="75" r="24" fill="none" stroke="#F9CDD5" stroke-opacity="0.25" stroke-width="1"/>
        <circle cx="100" cy="75" r="14" fill="#F9CDD5"/>
        <circle cx="100" cy="75" r="4" fill="#7A8450"/>
        <path d="M138 35 L138 66 A6 6 0 1 1 132 60 L132 39 L148 35 L148 56 A6 6 0 1 1 142 50 L142 35 Z" fill="#7A8450" fill-opacity="0.85"/>
      `;
    } else if (accent === "moon") {
      svg.innerHTML = `
        <circle cx="105" cy="72" r="34" fill="#7A8450" fill-opacity="0.9"/>
        <circle cx="120" cy="64" r="30" fill="#F9CDD5"/>
        <circle cx="52" cy="48" r="2" fill="#7A8450" fill-opacity="0.7"/>
        <circle cx="152" cy="40" r="2.2" fill="#7A8450" fill-opacity="0.8"/>
        <circle cx="62" cy="105" r="1.6" fill="#7A8450" fill-opacity="0.55"/>
        <path d="M35 125 Q100 102 165 125" fill="none" stroke="#7A8450" stroke-opacity="0.4" stroke-width="1.5"/>
      `;
    } else {
      svg.innerHTML = `
        <circle cx="55" cy="45" r="2.4" fill="#7A8450" fill-opacity="0.75"/>
        <circle cx="88" cy="34" r="2.8" fill="#7A8450" fill-opacity="0.85"/>
        <circle cx="136" cy="52" r="2.2" fill="#7A8450" fill-opacity="0.7"/>
        <circle cx="116" cy="88" r="2.6" fill="#7A8450" fill-opacity="0.8"/>
        <circle cx="66" cy="94" r="2" fill="#7A8450" fill-opacity="0.65"/>
        <polyline points="55,45 88,34 136,52 116,88 66,94 55,45" fill="none" stroke="#7A8450" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M100 54 L103 62 L111 65 L103 68 L100 76 L97 68 L89 65 L97 62 Z" fill="#7A8450" fill-opacity="0.9"/>
      `;
    }
    return svg;
  }

  function renderPolaroids() {
    const grid = document.getElementById("polaroid-grid");
    if (!grid || !Array.isArray(cfg.memories)) return;
    grid.innerHTML = "";

    cfg.memories.forEach((item) => {
      const card = document.createElement("div");
      card.className = "polaroid-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("aria-label", `${item.title || "Memory"} — ketuk untuk melihat catatan`);

      const inner = document.createElement("div");
      inner.className = "polaroid-inner";

      // Front face
      const front = document.createElement("div");
      front.className = "polaroid-face polaroid-front";

      const art = document.createElement("div");
      art.className = "polaroid-art";

      if (item.image && item.image.trim() !== "") {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.title || "Kenangan";
        img.loading = "lazy";
        img.addEventListener("error", () => {
          img.remove();
          art.prepend(createAccentSvg(item.accent));
        });
        art.appendChild(img);
      } else {
        art.appendChild(createAccentSvg(item.accent));
      }

      if (item.tag) {
        const tag = document.createElement("span");
        tag.className = "polaroid-tag";
        tag.textContent = item.tag;
        art.appendChild(tag);
      }

      const captionWrap = document.createElement("div");
      captionWrap.className = "polaroid-caption-wrap";

      const title = document.createElement("div");
      title.className = "polaroid-title";
      title.textContent = item.title || "";

      const caption = document.createElement("p");
      caption.className = "polaroid-caption";
      caption.textContent = item.caption || "";

      captionWrap.appendChild(title);
      captionWrap.appendChild(caption);
      front.appendChild(art);
      front.appendChild(captionWrap);

      // Back face
      const back = document.createElement("div");
      back.className = "polaroid-face polaroid-back";

      const backTag = document.createElement("span");
      backTag.className = "polaroid-back-tag";
      backTag.textContent = item.tag || "Memory";

      const backNote = document.createElement("p");
      backNote.className = "polaroid-back-note";
      backNote.textContent = item.backNote || "";

      const hint = document.createElement("span");
      hint.className = "polaroid-flip-hint";
      hint.textContent = "Ketuk lagi untuk kembali";

      back.appendChild(backTag);
      back.appendChild(backNote);
      back.appendChild(hint);

      inner.appendChild(front);
      inner.appendChild(back);
      card.appendChild(inner);

      const toggleFlip = () => {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
      };

      card.addEventListener("click", toggleFlip);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFlip();
        }
      });

      grid.appendChild(card);
    });
  }

  // ==========================================================
  // 2. STAGE TRANSITIONS
  // ==========================================================
  function switchStage(fromEl, toEl, delayMs = 450) {
    fromEl.classList.remove("is-active");
    setTimeout(() => {
      fromEl.hidden = true;
      toEl.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          toEl.classList.add("is-active");
        });
      });
    }, delayMs);
  }

  function handleOpenEnvelope() {
    if (isOpening) return;
    isOpening = true;
    envelopeVisual.classList.add("is-opening");

    // Start soft background melody on first user interaction if not muted manually
    if (!audioEngine.hasStarted && !audioEngine.userMuted) {
      audioEngine.start();
    }

    setTimeout(() => {
      switchStage(stageEnvelope, stageCandle, 500);
    }, 850);
  }

  openEnvelopeBtn.addEventListener("click", handleOpenEnvelope);
  envelopeVisual.addEventListener("click", handleOpenEnvelope);
  envelopeVisual.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleOpenEnvelope();
    }
  });

  candleBtn.addEventListener("click", () => {
    if (isCandleBlown) return;
    isCandleBlown = true;
    candleBtn.classList.add("is-blown");
    skyEngine.burstEmbers(window.innerWidth / 2, window.innerHeight * 0.42);

    setTimeout(() => {
      switchStage(stageCandle, stageLetter, 550);
    }, 1150);
  });

  psToggle.addEventListener("click", () => {
    const isHidden = psContent.hidden;
    psContent.hidden = !isHidden;
    psToggle.setAttribute("aria-expanded", String(isHidden));
  });

  function spawnLovePopups() {
    if (!lovePopupLayer) return;
    const message = cfg.lovePopupText || "habedee amannn, miss you";
    const variants = ["is-berry", "is-matcha", "is-cream"];
    const popupCount = 11;

    for (let i = 0; i < popupCount; i++) {
      const bubble = document.createElement("div");
      bubble.className = `love-popup ${variants[i % variants.length]}`;

      const heart = document.createElement("span");
      heart.textContent = i % 3 === 0 ? "🍓" : "♥";
      const text = document.createElement("span");
      text.textContent = message;

      bubble.appendChild(heart);
      bubble.appendChild(text);

      const leftPct = 12 + Math.random() * 76;
      const delayMs = i * 95 + Math.random() * 90;
      const durSec = 3.5 + Math.random() * 1.6;
      const swayPx = (Math.random() - 0.5) * 44;
      const rotStart = (Math.random() - 0.5) * 12;
      const rotEnd = (Math.random() - 0.5) * 12;

      bubble.style.setProperty("--x", `${leftPct.toFixed(1)}%`);
      bubble.style.setProperty("--delay", `${delayMs.toFixed(0)}ms`);
      bubble.style.setProperty("--dur", `${durSec.toFixed(2)}s`);
      bubble.style.setProperty("--sway", `${swayPx.toFixed(1)}px`);
      bubble.style.setProperty("--rot-start", `${rotStart.toFixed(1)}deg`);
      bubble.style.setProperty("--rot-mid", `${(-rotStart * 0.7).toFixed(1)}deg`);
      bubble.style.setProperty("--rot-end", `${rotEnd.toFixed(1)}deg`);

      const cleanup = () => bubble.remove();
      bubble.addEventListener("animationend", cleanup, { once: true });
      setTimeout(cleanup, delayMs + durSec * 1000 + 300);

      lovePopupLayer.appendChild(bubble);
    }

    const heartColors = ["#7A8450", "#545C34", "#FFF4F6", "#96A06B"];
    for (let j = 0; j < 7; j++) {
      const mini = document.createElement("span");
      mini.className = "love-mini-heart";
      mini.textContent = j % 2 === 0 ? "♥" : "♡";

      const delayMs = j * 110 + Math.random() * 120;
      const durSec = 3.0 + Math.random() * 1.4;

      mini.style.setProperty("--x", `${(8 + Math.random() * 84).toFixed(1)}%`);
      mini.style.setProperty("--delay", `${delayMs.toFixed(0)}ms`);
      mini.style.setProperty("--dur", `${durSec.toFixed(2)}s`);
      mini.style.setProperty("--size", `${(1 + Math.random() * 0.9).toFixed(2)}rem`);
      mini.style.setProperty("--color", heartColors[j % heartColors.length]);
      mini.style.setProperty("--sway", `${((Math.random() - 0.5) * 50).toFixed(1)}px`);

      const cleanupMini = () => mini.remove();
      mini.addEventListener("animationend", cleanupMini, { once: true });
      setTimeout(cleanupMini, delayMs + durSec * 1000 + 300);

      lovePopupLayer.appendChild(mini);
    }
  }

  if (loveBtn) {
    loveBtn.addEventListener("click", () => {
      loveBtn.classList.add("is-popped");
      setTimeout(() => loveBtn.classList.remove("is-popped"), 160);
      spawnLovePopups();
      skyEngine.burstEmbers(
        loveBtn.getBoundingClientRect().left + loveBtn.offsetWidth / 2,
        loveBtn.getBoundingClientRect().top
      );
    });
  }

  replayBtn.addEventListener("click", () => {
    isOpening = false;
    isCandleBlown = false;
    envelopeVisual.classList.remove("is-opening");
    candleBtn.classList.remove("is-blown");
    psContent.hidden = true;
    psToggle.setAttribute("aria-expanded", "false");
    document.querySelectorAll(".polaroid-card.is-flipped").forEach((c) => {
      c.classList.remove("is-flipped");
      c.setAttribute("aria-pressed", "false");
    });
    switchStage(stageLetter, stageEnvelope, 450);
  });

  // ==========================================================
  // 3. AMBIENT STARFIELD & CELEBRATION EMBERS (CANVAS)
  // ==========================================================
  const skyEngine = (() => {
    const canvas = document.getElementById("sky-canvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let stars = [];
    let embers = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const palette = ["122, 132, 80", "255, 244, 246", "229, 154, 168"];
      const count = Math.min(70, Math.floor((width * height) / 18000));
      stars = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3.2 + 1.4,
        alpha: Math.random() * 0.3 + 0.14,
        speed: Math.random() * 0.014 + 0.004,
        phase: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.12,
        rgb: palette[idx % palette.length]
      }));
    }

    function burstEmbers(originX, originY) {
      const burstPalette = ["122, 132, 80", "249, 205, 213", "255, 244, 246"];
      for (let i = 0; i < 38; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2.5 + 0.6;
        embers.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          life: 1,
          decay: Math.random() * 0.012 + 0.008,
          size: Math.random() * 3.2 + 1.4,
          rgb: burstPalette[i % burstPalette.length]
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.phase += s.speed;
        s.x += s.drift;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;

        const opacity = s.alpha * (0.55 + 0.45 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(${s.rgb}, ${opacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        e.vy += 0.018;
        e.life -= e.decay;

        if (e.life <= 0) {
          embers.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(${e.rgb}, ${e.life.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    resize();
    tick();

    return { burstEmbers };
  })();

  // ==========================================================
  // 4. MUSIC PLAYER (CUSTOM MP3 + WEB AUDIO FALLBACK)
  // ==========================================================
  const audioEngine = (() => {
    let ctx = null;
    let timerId = null;
    let stepIndex = 0;
    let isPlaying = false;
    let hasStarted = false;
    let userMuted = false;
    let audioEl = null;
    let usingFile = false;

    const songLabel = cfg.songTitle || "The Smiths — There Is a Light That Never Goes Out";

    // Wistful jangle/music-box progression in C major (Fmaj7 -> G6 -> Cmaj7 -> Am7)
    const sequence = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 349.23, 523.25, // Fmaj7
      392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 392.0, 493.88, // G6
      261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 261.63, 392.0,  // Cmaj7
      220.0, 329.63, 440.0, 523.25, 440.0, 329.63, 220.0, 329.63    // Am7
    ];

    function playNote(freq) {
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      subOsc.type = "triangle";
      subOsc.frequency.setValueAtTime(freq * 0.5, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1050, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.042, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      osc.connect(filter);
      subOsc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + 1.9);
      subOsc.stop(now + 1.9);
    }

    function updateButtonUI() {
      audioToggle.classList.toggle("is-playing", isPlaying);
      audioToggle.setAttribute("aria-pressed", String(isPlaying));
      audioLabel.textContent = isPlaying ? songLabel : `Play: ${songLabel}`;
      audioToggle.title = songLabel;
    }

    function startSynth() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctx) {
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      usingFile = false;
      hasStarted = true;
      isPlaying = true;
      updateButtonUI();

      playNote(sequence[stepIndex % sequence.length]);
      stepIndex += 1;

      timerId = setInterval(() => {
        playNote(sequence[stepIndex % sequence.length]);
        stepIndex += 1;
      }, 480);
    }

    function start() {
      if (isPlaying) return;

      if (cfg.audioFile && cfg.audioFile.trim() !== "") {
        if (!audioEl) {
          audioEl = new Audio(cfg.audioFile);
          audioEl.loop = true;
          audioEl.volume = 0.55;
          audioEl.addEventListener("error", () => {
            if (usingFile && !userMuted) {
              usingFile = false;
              startSynth();
            }
          });
        }
        usingFile = true;
        hasStarted = true;
        isPlaying = true;
        updateButtonUI();

        audioEl.play().catch(() => {
          usingFile = false;
          startSynth();
        });
        return;
      }

      startSynth();
    }

    function stop() {
      isPlaying = false;
      if (usingFile && audioEl) {
        audioEl.pause();
      }
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      updateButtonUI();
    }

    audioToggle.addEventListener("click", () => {
      if (isPlaying) {
        userMuted = true;
        stop();
      } else {
        userMuted = false;
        start();
      }
    });

    updateButtonUI();

    return {
      start,
      stop,
      get hasStarted() {
        return hasStarted;
      },
      get userMuted() {
        return userMuted;
      }
    };
  })();

  // Initialize
  hydrateContent();
})();
