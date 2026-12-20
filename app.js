/**
 * Sona & Sumit — Interactive Wedding Invitation Logic
 * Reads all details dynamically from window.WEDDING_CONFIG (wedding-data.js).
 */
(() => {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  if (!CFG) return;

  /* ───────────────────────────────────────────────────────────────
   * 1. DATA BINDING
   * ─────────────────────────────────────────────────────────────── */
  function getPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function applyBindings() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const value = getPath(CFG, el.dataset.bind);
      if (value !== undefined) {
        el.textContent = value;
      }
    });
    document.title = `${CFG.couple.brideFirst} & ${CFG.couple.groomFirst} — Wedding Invitation | ${CFG.weddingDate.display}`;
  }

  /* ───────────────────────────────────────────────────────────────
   * 2. AMBIENT FLOATING PETALS
   * ─────────────────────────────────────────────────────────────── */
  function spawnPetals(containerId, count) {
    const host = document.getElementById(containerId);
    if (!host) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      const size = 7 + Math.random() * 8;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.35}px`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${9 + Math.random() * 10}s`;
      petal.style.animationDelay = `${-Math.random() * 14}s`;
      frag.appendChild(petal);
    }
    host.appendChild(frag);
  }

  /* ───────────────────────────────────────────────────────────────
   * 3. BACKGROUND MUSIC ("Madhaniyan" MP3 with gentle ambient fallback)
   *    Uses CFG.music.src when available; gracefully falls back to a soft
   *    built-in Web Audio tanpura + harp melody if the MP3 isn't added yet.
   * ─────────────────────────────────────────────────────────────── */
  const AmbientMusic = {
    audio: null,
    audioFailed: false,
    ctx: null,
    masterGain: null,
    noteTimer: null,
    isPlaying: false,
    mode: "synth", // "mp3" | "synth"
    // Soft Raag Bhupali / Yaman inspired notes (Hz, around C#4)
    scale: [277.18, 311.13, 369.99, 415.30, 466.16, 554.37, 622.25, 739.99],

    getMusicConfig() {
      return CFG.music || { title: "Ambient melody", src: "", volume: 0.65 };
    },

    initAudio() {
      const m = this.getMusicConfig();
      if (!m.src || this.audioFailed || this.audio) return;
      const audio = new Audio(m.src);
      audio.loop = true;
      audio.preload = "none";
      audio.volume = Math.max(0, Math.min(1, m.volume ?? 0.65));
      audio.addEventListener("error", () => {
        this.audioFailed = true;
        this.audio = null;
        if (this.isPlaying) {
          this.startSynth();
        }
      });
      this.audio = audio;
    },

    initSynth() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);

      // Warm tanpura-like drone (Sa + Pa)
      [138.59, 207.65].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        filter.type = "lowpass";
        filter.frequency.value = idx === 0 ? 320 : 420;
        g.gain.value = idx === 0 ? 0.08 : 0.045;
        osc.connect(filter);
        filter.connect(g);
        g.connect(this.masterGain);
        osc.start();
      });
    },

    playChime() {
      if (!this.ctx || !this.isPlaying || this.mode !== "synth") return;
      const now = this.ctx.currentTime;
      const freq = this.scale[Math.floor(Math.random() * this.scale.length)];
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.value = freq;
      overtone.type = "triangle";
      overtone.frequency.value = freq * 2;

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1800, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + 2.8);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.075, now + 0.06);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.value = 0.16;

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 3.4);
      overtone.stop(now + 3.4);
    },

    startSynth() {
      this.mode = "synth";
      this.initSynth();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.35, now, 0.5);

      if (!this.noteTimer) {
        this.playChime();
        this.noteTimer = setInterval(() => {
          if (this.isPlaying && this.mode === "synth" && Math.random() > 0.2) this.playChime();
        }, 1650);
      }
    },

    start() {
      this.isPlaying = true;
      this.initAudio();
      if (this.audio && !this.audioFailed) {
        this.mode = "mp3";
        const playPromise = this.audio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // MP3 missing or blocked — fall back smoothly to gentle synth melody
            if (this.isPlaying) {
              this.audioFailed = true;
              this.audio = null;
              this.startSynth();
            }
          });
        }
      } else {
        this.startSynth();
      }
      this.syncUI();
    },

    stop() {
      this.isPlaying = false;
      if (this.audio) {
        this.audio.pause();
      }
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.35);
      }
      this.syncUI();
    },

    toggle() {
      if (this.isPlaying) this.stop();
      else this.start();
    },

    syncUI() {
      const btn = document.getElementById("music-toggle-btn");
      const m = this.getMusicConfig();
      if (btn) {
        btn.setAttribute("aria-pressed", String(this.isPlaying));
        btn.setAttribute("title", `${this.isPlaying ? "Pause" : "Play"} ${m.title || "music"}`);
        btn.setAttribute("aria-label", `${this.isPlaying ? "Pause" : "Play"} ${m.title || "music"}`);
      }
    },
  };

  /* ───────────────────────────────────────────────────────────────
   * 4. OPENING PEARL-CURTAIN & SATIN BOW REVEAL
   * ─────────────────────────────────────────────────────────────── */
  function setupOpening() {
    const overlay = document.getElementById("opening-overlay");
    const ribbonStage = document.getElementById("ribbon-stage");
    const ribbonLeft = document.getElementById("ribbon-left");
    const ribbonRight = document.getElementById("ribbon-right");
    const bowBtn = document.getElementById("bow-trigger");
    const skipBtn = document.getElementById("skip-opening-btn");
    const replayBtn = document.getElementById("replay-opening-btn");
    if (!overlay) return;

    let unlocked = false;
    let dragging = false;
    let startX = 0;

    function unlock(withMusic = true) {
      if (unlocked) return;
      unlocked = true;
      overlay.classList.add("is-opening");
      if (withMusic) {
        try { AmbientMusic.start(); } catch (_) {}
      }

      setTimeout(() => {
        overlay.classList.add("is-sweeping");
      }, 280);

      setTimeout(() => {
        document.body.classList.remove("locked");
        window.scrollTo({ top: 0, behavior: "instant" });
      }, 880);

      setTimeout(() => {
        overlay.classList.add("is-dismissed");
        overlay.setAttribute("aria-hidden", "true");
        // Clear inline drag transforms for clean replay
        ribbonLeft.style.transform = "";
        ribbonRight.style.transform = "";
        bowBtn.style.transform = "";
      }, 1520);
    }

    function replay() {
      unlocked = false;
      overlay.classList.remove("is-opening", "is-sweeping", "is-dismissed");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("locked");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    bowBtn.addEventListener("click", () => unlock(true));
    skipBtn.addEventListener("click", () => unlock(false));
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        closeMenu();
        replay();
      });
    }

    // Real-time drag to pull the pearls apart
    ribbonStage.addEventListener("pointerdown", (e) => {
      if (unlocked) return;
      dragging = true;
      startX = e.clientX;
      ribbonLeft.style.transition = "none";
      ribbonRight.style.transition = "none";
      bowBtn.style.transition = "none";
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging || unlocked) return;
      const dist = Math.abs(e.clientX - startX);
      const clamped = Math.min(dist, 140);
      ribbonLeft.style.transform = `translate(${-clamped * 0.65}px, -50%)`;
      ribbonRight.style.transform = `translate(${clamped * 0.65}px, -50%)`;
      const scale = Math.max(0.84, 1 - clamped / 420);
      bowBtn.style.transform = `translateY(18px) scale(${scale})`;

      if (dist > 58) {
        dragging = false;
        ribbonLeft.style.transition = "";
        ribbonRight.style.transition = "";
        bowBtn.style.transition = "";
        unlock(true);
      }
    });

    window.addEventListener("pointerup", () => {
      if (!dragging || unlocked) return;
      dragging = false;
      ribbonLeft.style.transition = "";
      ribbonRight.style.transition = "";
      bowBtn.style.transition = "";
      ribbonLeft.style.transform = "";
      ribbonRight.style.transform = "";
      bowBtn.style.transform = "";
    });
  }

  /* ───────────────────────────────────────────────────────────────
   * 5. OUR INVITATION — WAX SEAL ENVELOPE REVEAL
   * ─────────────────────────────────────────────────────────────── */
  function setupInvitationLetter() {
    const shell = document.getElementById("invitation-card-shell");
    const openBtn = document.getElementById("open-letter-btn");
    const resealBtn = document.getElementById("reseal-card-btn");
    if (!shell || !openBtn) return;

    openBtn.addEventListener("click", () => {
      shell.classList.add("is-opened");
    });

    if (resealBtn) {
      resealBtn.addEventListener("click", () => {
        shell.classList.remove("is-opened");
      });
    }
  }

  /* ───────────────────────────────────────────────────────────────
   * 6. ICS CALENDAR EXPORT UTILITY
   * ─────────────────────────────────────────────────────────────── */
  function toICSStamp(isoLocal) {
    // Expects "YYYY-MM-DDTHH:MM:SS"
    return isoLocal.replace(/[-:]/g, "") ;
  }

  function downloadICS(eventsList, filename) {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Sona and Sumit Wedding//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
    ];

    eventsList.forEach((ev) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${ev.id}-${CFG.weddingDate.year}@sonasumitwedding`,
        `DTSTAMP:${toICSStamp(CFG.weddingDate.iso + "T12:00:00")}Z`,
        `DTSTART:${toICSStamp(ev.startISO)}`,
        `DTEND:${toICSStamp(ev.endISO)}`,
        `SUMMARY:${CFG.couple.brideFirst} & ${CFG.couple.groomFirst} — ${ev.title}`,
        `DESCRIPTION:${ev.description.replace(/,/g, "\\,")} | Dress code: ${ev.dressCode}`,
        `LOCATION:${ev.venueName.replace(/,/g, "\\,")}\\, ${ev.venueAddress.replace(/,/g, "\\,")}`,
        "END:VEVENT"
      );
    });

    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ───────────────────────────────────────────────────────────────
   * 7. SAVE THE DATE — INTERACTIVE CALENDAR
   * ─────────────────────────────────────────────────────────────── */
  function setupCalendar() {
    const gridWrap = document.getElementById("calendar-grid-wrap");
    const daysEl = document.getElementById("calendar-days");
    const pillsEl = document.getElementById("calendar-event-pills");
    const captionEl = document.getElementById("calendar-selected-caption");
    const heartMarker = document.getElementById("calendar-heart-marker");
    const monthNameEl = document.getElementById("cal-month-name");
    const yearNumEl = document.getElementById("cal-year-num");
    const addAllBtn = document.getElementById("add-all-calendar-btn");
    if (!daysEl || !heartMarker) return;

    const { year, monthIndex, monthName } = CFG.weddingDate;
    monthNameEl.textContent = monthName;
    yearNumEl.textContent = String(year);

    const firstWeekday = new Date(year, monthIndex, 1).getDay(); // 0 = Sun
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const eventsByDay = new Map();
    CFG.events.forEach((ev) => {
      if (!eventsByDay.has(ev.dayOfMonth)) eventsByDay.set(ev.dayOfMonth, []);
      eventsByDay.get(ev.dayOfMonth).push(ev);
    });

    let activeDay = 19; // Default: Wedding / Phera
    let activeEventId = "wedding";

    for (let i = 0; i < firstWeekday; i++) {
      const empty = document.createElement("span");
      empty.className = "cal-day is-empty";
      daysEl.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dayEvents = eventsByDay.get(d);
      if (dayEvents && dayEvents.length) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day is-event";
        btn.dataset.day = String(d);
        btn.textContent = String(d);
        btn.setAttribute("aria-label", `${dayEvents[0].fullDateLabel} — ${dayEvents.map((e) => e.title).join(" & ")}`);
        btn.addEventListener("click", () => selectDay(d, null, true));
        daysEl.appendChild(btn);
      } else {
        const cell = document.createElement("span");
        cell.className = "cal-day";
        cell.textContent = String(d);
        daysEl.appendChild(cell);
      }
    }

    // Event quick-select pills
    CFG.events.forEach((ev) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "cal-pill";
      pill.dataset.day = String(ev.dayOfMonth);
      pill.dataset.eventId = ev.id;
      pill.textContent = ev.pillLabel || `${ev.dayOfMonth} ${monthName.slice(0, 3)} · ${ev.shortTitle}`;
      pill.addEventListener("click", () => selectDay(ev.dayOfMonth, ev.id, true));
      pillsEl.appendChild(pill);
    });

    function positionHeart(day, redraw = false) {
      const target = daysEl.querySelector(`.cal-day[data-day="${day}"]`);
      if (!target || !gridWrap) return;
      const wrapRect = gridWrap.getBoundingClientRect();
      const btnRect = target.getBoundingClientRect();
      const x = btnRect.left - wrapRect.left + btnRect.width / 2 - 22;
      const y = btnRect.top - wrapRect.top + btnRect.height / 2 - 21;
      heartMarker.style.transform = `translate(${x}px, ${y}px) scale(1)`;
      heartMarker.classList.add("is-ready");

      if (redraw) {
        heartMarker.classList.remove("is-drawn");
        void heartMarker.offsetWidth; // trigger reflow for smooth redraw
        heartMarker.classList.add("is-drawn");
      }
    }

    function selectDay(day, eventId = null, redraw = false) {
      activeDay = day;
      const dayEvents = eventsByDay.get(day) || [];
      const chosenEv = (eventId && dayEvents.find((e) => e.id === eventId)) || dayEvents[dayEvents.length - 1] || null;
      activeEventId = chosenEv ? chosenEv.id : "";

      daysEl.querySelectorAll(".cal-day.is-event").forEach((el) => {
        el.classList.toggle("is-active", Number(el.dataset.day) === day);
      });
      pillsEl.querySelectorAll(".cal-pill").forEach((el) => {
        const isMatch = eventId
          ? el.dataset.eventId === eventId
          : Number(el.dataset.day) === day && el.dataset.eventId === activeEventId;
        el.classList.toggle("is-active", isMatch);
      });
      if (chosenEv) {
        const shortDate = chosenEv.fullDateLabel.replace(`, ${year}`, "");
        captionEl.textContent = eventId || dayEvents.length === 1
          ? `${shortDate} — ${chosenEv.title} (${chosenEv.timeLabel})`
          : `${shortDate} — ${dayEvents.map((e) => e.title).join(" & ")}`;
      }
      positionHeart(day, redraw);
    }

    // Draw heart gracefully when calendar enters viewport
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          selectDay(activeDay, activeEventId, true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(gridWrap);

    window.addEventListener("resize", () => positionHeart(activeDay, false));
    addAllBtn.addEventListener("click", () => downloadICS(CFG.events, "sona-sumit-wedding-2027.ics"));
  }

  /* ───────────────────────────────────────────────────────────────
   * 7b. LIVE COUNTDOWN TIMER (ticks every second to wedding time)
   * ─────────────────────────────────────────────────────────────── */
  function setupCountdown() {
    const grid = document.getElementById("countdown-grid");
    const msg = document.getElementById("countdown-message");
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    if (!grid || !daysEl || !hoursEl || !minsEl || !secsEl) return;

    const rawISO = CFG.weddingDate.countdownISO || `${CFG.weddingDate.iso}T19:00:00+05:30`;
    const targetMs = new Date(rawISO).getTime();
    if (Number.isNaN(targetMs)) return;

    const pad = (n) => String(n).padStart(2, "0");

    function setUnit(el, val) {
      if (el.textContent !== val) {
        el.textContent = val;
        el.classList.add("is-ticking");
        setTimeout(() => el.classList.remove("is-ticking"), 220);
      }
    }

    let timerId = null;

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        grid.classList.add("hidden");
        if (msg) {
          msg.textContent = `Today is the day — wishing ${CFG.couple.brideFirst} & ${CFG.couple.groomFirst} a lifetime of love!`;
          msg.classList.remove("hidden");
        }
        if (timerId) clearInterval(timerId);
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;

      setUnit(daysEl, String(days));
      setUnit(hoursEl, pad(hours));
      setUnit(minsEl, pad(mins));
      setUnit(secsEl, pad(secs));
    }

    tick();
    timerId = setInterval(tick, 1000);
  }

  /* ───────────────────────────────────────────────────────────────
   * 8. THE CELEBRATIONS — SCROLL-TRIGGERED UNFOLDING HAND FANS
   * ─────────────────────────────────────────────────────────────── */
  function buildFanSVG(theme, idx) {
    const paletteMap = {
      haldi: { a: "url(#fan-haldi-a)", b: "url(#fan-haldi-b)", rim: "#fff3c2", dot: "#9d620b", accent: "#c77d13", badge: "#8d5307" },
      sangeet: { a: "url(#fan-sangeet-a)", b: "url(#fan-sangeet-b)", rim: "#d5f5ef", dot: "#f3deaa", accent: "#1b5851", badge: "#246c64" },
      wedding: { a: "url(#fan-wedding-a)", b: "url(#fan-wedding-b)", rim: "#fbe8f5", dot: "#f5dfb2", accent: "#6d2355", badge: "#7b2861" },
    };
    const p = paletteMap[theme] || paletteMap.wedding;
    const totalRibs = 13;
    const maxSpread = 78; // degrees each side from vertical

    let ribsMarkup = "";
    for (let i = 0; i < totalRibs; i++) {
      const ratio = i / (totalRibs - 1);
      const targetAngle = -maxSpread + ratio * maxSpread * 2;
      const fill = i % 2 === 0 ? p.a : p.b;
      ribsMarkup += `
        <g class="fan-rib" data-target-angle="${targetAngle.toFixed(1)}">
          <path
            d="M140 144 L126 30 Q140 18 154 30 Z"
            fill="${fill}"
            stroke="rgba(255,250,235,0.68)"
            stroke-width="0.9"
          />
          <path
            d="M132 42 Q140 34 148 42"
            fill="none"
            stroke="${p.rim}"
            stroke-width="1.2"
            opacity="0.75"
          />
          <circle cx="140" cy="52" r="2.2" fill="${p.dot}" opacity="0.88" />
          <line x1="140" y1="62" x2="140" y2="128" stroke="rgba(255,244,210,0.4)" stroke-width="0.8" />
          <circle cx="140" cy="34" r="1.4" fill="#fff7e2" />
        </g>
      `;
    }

    const monogramText = theme === "haldi" ? "✿" : theme === "sangeet" ? "♪" : "ॐ";

    return `
      <svg class="fan-svg" viewBox="0 0 280 180" aria-hidden="true">
        ${ribsMarkup}
        <!-- Tassel hanging below handle -->
        <g class="fan-tassel">
          <line x1="140" y1="144" x2="140" y2="160" stroke="url(#gold-grad)" stroke-width="1.8" />
          <circle cx="140" cy="161" r="3" fill="url(#gold-grad)" />
          <path d="M135 164 L145 164 L147 177 L133 177 Z" fill="${p.accent}" opacity="0.9" />
          <line x1="137" y1="165" x2="136" y2="176" stroke="#f5e3b3" stroke-width="0.7" />
          <line x1="140" y1="165" x2="140" y2="176" stroke="#f5e3b3" stroke-width="0.7" />
          <line x1="143" y1="165" x2="144" y2="176" stroke="#f5e3b3" stroke-width="0.7" />
        </g>
        <!-- Pivot Emblem Medallion -->
        <g class="fan-center-medallion">
          <circle cx="140" cy="144" r="16" fill="${p.badge}" stroke="url(#gold-grad)" stroke-width="2" />
          <circle cx="140" cy="144" r="12" fill="none" stroke="rgba(255,240,210,0.5)" stroke-width="0.8" />
          <text x="140" y="149" text-anchor="middle" fill="#fff3d6" font-family="${theme === "wedding" ? "Noto Serif Devanagari, serif" : "serif"}" font-size="${idx === 0 ? "13" : "12"}">${monogramText}</text>
        </g>
      </svg>
    `;
  }

  function setupCelebrations() {
    const timeline = document.getElementById("events-timeline");
    if (!timeline) return;

    const fanItems = [];

    CFG.events.forEach((ev, idx) => {
      const article = document.createElement("article");
      article.className = "event-fan-item reveal-up";
      article.innerHTML = `
        <div class="fan-stage" role="button" tabindex="0" aria-label="Toggle ${ev.title} fan animation">
          ${buildFanSVG(ev.theme, idx)}
        </div>
        <h3 class="event-title-script">${ev.title}</h3>
        <p class="event-datetime">${ev.dateLabel} · ${ev.timeLabel}</p>
        <p class="event-venue-badge">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
            <path d="M8 1.5C5.2 1.5 3 3.7 3 6.5C3 10.2 8 14.5 8 14.5C8 14.5 13 10.2 13 6.5C13 3.7 10.8 1.5 8 1.5Z" stroke="currentColor" stroke-width="1.3"/>
            <circle cx="8" cy="6.5" r="1.7" fill="currentColor"/>
          </svg>
          <span>${ev.venueName}</span>
        </p>
        <p class="event-desc">${ev.description}</p>
        <button type="button" class="text-action-btn" data-ics-id="${ev.id}">
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
            <rect x="3" y="4.5" width="14" height="12.5" rx="2" stroke="currentColor" stroke-width="1.4" />
            <path d="M6.5 2.5V6M13.5 2.5V6M3 8.5H17" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          </svg>
          <span>Add to calendar</span>
        </button>
        ${idx < CFG.events.length - 1 ? '<div class="fan-divider" aria-hidden="true"></div>' : ""}
      `;
      timeline.appendChild(article);

      const fanStage = article.querySelector(".fan-stage");
      const ribs = Array.from(fanStage.querySelectorAll(".fan-rib"));
      const item = { el: fanStage, ribs, manualClosed: false, progress: 0 };
      fanItems.push(item);

      // Tap fan to interactively fold/unfold
      fanStage.addEventListener("click", () => {
        item.manualClosed = !item.manualClosed;
        applyFanProgress(item, item.manualClosed ? 0 : 1, true);
      });
      fanStage.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fanStage.click();
        }
      });

      const calBtn = article.querySelector("[data-ics-id]");
      calBtn.addEventListener("click", () => downloadICS([ev], `sona-sumit-${ev.id}.ics`));
    });

    function applyFanProgress(item, p, smooth = false) {
      item.progress = p;
      item.ribs.forEach((rib) => {
        const target = parseFloat(rib.dataset.targetAngle || "0");
        rib.style.transition = smooth ? "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)" : "transform 0.14s ease-out";
        rib.style.transform = `rotate(${(target * p).toFixed(2)}deg)`;
      });
    }

    let ticking = false;
    function updateFansOnScroll() {
      const vh = window.innerHeight || 720;
      fanItems.forEach((item) => {
        if (item.manualClosed) return;
        const rect = item.el.getBoundingClientRect();
        // Smoothly unfold from when fan enters bottom 94% until it reaches 56% of viewport height
        const start = vh * 0.96;
        const end = vh * 0.56;
        const raw = (start - rect.top) / (start - end);
        const clamped = Math.max(0, Math.min(1, raw));
        // Ease-out cubic for silky luxury feel
        const eased = 1 - Math.pow(1 - clamped, 3);
        applyFanProgress(item, eased, false);
      });
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateFansOnScroll);
        }
      },
      { passive: true }
    );
    updateFansOnScroll();
  }

  /* ───────────────────────────────────────────────────────────────
   * 9. LITTLE MOMENTS — DRAPED CURTAIN REVEALS
   * ─────────────────────────────────────────────────────────────── */
  function setupMoments() {
    const grid = document.getElementById("moments-grid");
    if (!grid) return;

    const cards = [];
    CFG.moments.forEach((m) => {
      const fig = document.createElement("figure");
      fig.className = "moment-card reveal-up";
      fig.innerHTML = `
        <div class="moment-frame" role="button" tabindex="0" aria-label="${m.caption} — tap to toggle curtain">
          <img
            src="${m.image}"
            alt="${m.alt}"
            class="moment-photo"
            style="object-position: ${m.objectPosition || "center center"};"
            loading="lazy"
          />
          <div class="moment-curtain" aria-hidden="true">
            <span class="curtain-tassel"></span>
          </div>
        </div>
        <figcaption class="moment-caption">${m.caption}</figcaption>
      `;
      grid.appendChild(fig);

      const frame = fig.querySelector(".moment-frame");
      frame.addEventListener("click", () => fig.classList.toggle("is-revealed"));
      frame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fig.classList.toggle("is-revealed");
        }
      });
      cards.push(fig);
    });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("is-revealed"), 180);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    cards.forEach((c) => obs.observe(c));
  }

  /* ───────────────────────────────────────────────────────────────
   * 10. WHAT TO WEAR — INTERACTIVE BANGLES & PALETTE
   * ─────────────────────────────────────────────────────────────── */
  function setupAttire() {
    const tabsEl = document.getElementById("attire-tabs");
    const cardEl = document.getElementById("attire-card");
    const rings = document.querySelectorAll("#attire-rings-wrap .bangle");
    if (!tabsEl || !cardEl) return;

    function selectEvent(idx) {
      const ev = CFG.events[idx];
      if (!ev) return;

      tabsEl.querySelectorAll(".attire-tab").forEach((t, i) => {
        t.classList.toggle("is-active", i === idx);
        t.setAttribute("aria-selected", String(i === idx));
      });

      ev.swatchColors.forEach((color, i) => {
        if (rings[i]) {
          rings[i].style.borderColor = color;
        }
      });

      cardEl.innerHTML = `
        <h3 class="attire-card-title">${ev.shortTitle}</h3>
        <p class="attire-card-dress">${ev.dressCode}</p>
        <div class="attire-swatches">
          ${ev.swatchColors.map((c) => `<span class="swatch-dot" style="background:${c};" title="${c}"></span>`).join("")}
        </div>
      `;
    }

    CFG.events.forEach((ev, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "attire-tab";
      btn.setAttribute("role", "tab");
      btn.textContent = ev.shortTitle;
      btn.addEventListener("click", () => selectEvent(idx));
      tabsEl.appendChild(btn);
    });

    selectEvent(0);
  }

  /* ───────────────────────────────────────────────────────────────
   * 11. VENUES DIRECTORY (3 SEPARATE EVENT VENUES)
   * ─────────────────────────────────────────────────────────────── */
  function setupVenues() {
    const list = document.getElementById("venues-list");
    if (!list) return;

    // Group events sharing the same venue so Milano Hotel & Banquet isn't duplicated redundantly
    const grouped = [];
    CFG.events.forEach((ev) => {
      const existing = grouped.find((g) => g.venueName === ev.venueName);
      if (existing) {
        existing.events.push(ev);
      } else {
        grouped.push({
          venueName: ev.venueName,
          venueAddress: ev.venueAddress,
          venueNote: ev.venueNote || "",
          mapUrl: ev.mapUrl,
          events: [ev],
        });
      }
    });

    grouped.forEach((group) => {
      const tags = group.events
        .map((ev) => `${ev.title} · ${ev.dateLabel.split(" · ")[0]} · ${ev.timeLabel}`)
        .join("<br />");
      const card = document.createElement("div");
      card.className = "venue-item-card reveal-up";
      card.innerHTML = `
        <span class="venue-event-tag">${tags}</span>
        <h3 class="venue-item-name">${group.venueName}</h3>
        <p class="venue-item-address">${group.venueAddress}${group.venueNote ? `<br /><em>${group.venueNote}</em>` : ""}</p>
        <a
          href="${group.mapUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="venue-map-link"
        >
          <span>Get directions</span>
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
            <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      `;
      list.appendChild(card);
    });
  }

  /* ───────────────────────────────────────────────────────────────
   * 11b. FAMILY CONTACT / INQUIRY CARD (Bride's Younger Brother)
   * ─────────────────────────────────────────────────────────────── */
  function setupInquiryContact() {
    const eyebrow = document.getElementById("contact-eyebrow");
    const card = document.getElementById("contact-card");
    const c = CFG.inquiryContact;
    if (!card || !c) return;

    if (eyebrow && c.heading) eyebrow.textContent = c.heading;
    const waUrl = `https://wa.me/${c.whatsappRaw}?text=${encodeURIComponent(c.whatsappText || "")}`;

    card.innerHTML = `
      <div class="contact-avatar-ring">
        <img
          src="${c.photo}"
          alt="${c.name ? `${c.name} — ${c.role}` : c.role}"
          class="contact-avatar"
          style="object-position: ${c.photoPosition || "center 15%"};"
          loading="lazy"
        />
      </div>
      <span class="contact-role">${c.role}</span>
      ${c.name ? `<h3 class="contact-name">${c.name}</h3>` : ""}
      <div>
        <a href="tel:${c.phoneRaw}" class="contact-phone">${c.phoneDisplay}</a>
      </div>
      <p class="contact-note">${c.note}</p>
      <div class="contact-actions">
        <a href="tel:${c.phoneRaw}" class="contact-btn contact-btn-call">
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
            <path d="M4.2 3.5h2.6l1.3 3.4-1.8 1.3a11 11 0 0 0 5.5 5.5l1.3-1.8 3.4 1.3v2.6a1.5 1.5 0 0 1-1.6 1.5C8.5 17 3 11.5 2.7 5.1A1.5 1.5 0 0 1 4.2 3.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
          </svg>
          <span>Call</span>
        </a>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="contact-btn contact-btn-wa">
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
            <path d="M10 2.5a7.2 7.2 0 0 0-6.2 10.9L2.8 17.2l3.9-1A7.2 7.2 0 1 0 10 2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M7.6 7.1c.2-.3.5-.3.7-.3h.5c.2 0 .4.1.5.4l.6 1.3c.1.2.1.4-.1.6l-.4.4c.5.9 1.2 1.6 2.1 2.1l.4-.4c.2-.2.4-.2.6-.1l1.3.6c.3.1.4.3.4.5v.5c0 .2 0 .5-.3.7-.5.4-1.2.5-1.9.3-1.3-.3-2.6-1.1-3.6-2.1s-1.8-2.3-2.1-3.6c-.2-.7-.1-1.4.3-1.9Z" fill="currentColor" opacity="0.85"/>
          </svg>
          <span>WhatsApp</span>
        </a>
      </div>
    `;
  }

  /* ───────────────────────────────────────────────────────────────
   * 12. RSVP ("Your reply") — PREVIEW / WHATSAPP / FORMSPREE READY
   * ─────────────────────────────────────────────────────────────── */
  function setupRSVP() {
    const form = document.getElementById("rsvp-form");
    const checksHost = document.getElementById("rsvp-event-checks");
    const conditional = document.getElementById("rsvp-conditional");
    const countEl = document.getElementById("guest-count");
    const minusBtn = document.getElementById("guest-minus");
    const plusBtn = document.getElementById("guest-plus");
    const submitBtn = document.getElementById("rsvp-submit-btn");
    const modeNote = document.getElementById("rsvp-mode-note");
    const confirmBox = document.getElementById("rsvp-confirmation");
    const confirmTitle = document.getElementById("confirm-title");
    const confirmSub = document.getElementById("confirm-subtitle");
    const confirmSummary = document.getElementById("confirm-summary");
    const copyBtn = document.getElementById("confirm-copy-btn");
    const editBtn = document.getElementById("confirm-edit-btn");
    const copyToast = document.getElementById("copy-toast");
    if (!form) return;

    let guests = CFG.rsvp.defaultGuests || 2;
    const maxGuests = CFG.rsvp.maxGuests || 10;
    countEl.textContent = String(guests);

    // Populate event checkboxes dynamically
    CFG.events.forEach((ev) => {
      const label = document.createElement("label");
      label.className = "check-row";
      label.innerHTML = `
        <span class="check-left">
          <input type="checkbox" name="events" value="${ev.title} (${ev.dateLabel})" checked />
          <span class="check-title">${ev.title}</span>
        </span>
        <span class="check-date">${ev.dateLabel}</span>
      `;
      checksHost.appendChild(label);
    });

    // Mode detection (Google Sheets -> Formspree -> WhatsApp -> Preview)
    const googleSheetUrl = (CFG.rsvp.googleSheetUrl || "").trim();
    const formEndpoint = (CFG.rsvp.formEndpoint || "").trim();
    const whatsappNumber = (CFG.rsvp.whatsappNumber || "").trim();
    const hasSheet = Boolean(googleSheetUrl);
    const hasEndpoint = !hasSheet && Boolean(formEndpoint);
    const hasWhatsApp = !hasSheet && !hasEndpoint && Boolean(whatsappNumber);

    if (hasSheet) {
      submitBtn.textContent = "Send reply";
      modeNote.textContent = "Your reply will be saved straight to the family's wedding guest list.";
    } else if (hasEndpoint) {
      submitBtn.textContent = "Send reply";
      modeNote.textContent = "Your RSVP will be sent directly to the families.";
    } else if (hasWhatsApp) {
      submitBtn.textContent = "Send via WhatsApp";
      modeNote.textContent = "Opens WhatsApp with your pre-filled reply.";
    } else {
      submitBtn.textContent = "Preview reply";
      modeNote.innerHTML = 'Interactive preview mode · Paste your Google Sheet Web App URL in <code>wedding-data.js</code>';
    }

    // Attendance toggle UI
    form.querySelectorAll('input[name="attending"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        form.querySelectorAll(".toggle-pill").forEach((pill) => pill.classList.remove("active"));
        radio.closest(".toggle-pill").classList.add("active");
        conditional.classList.toggle("hidden", radio.value === "no");
      });
    });

    minusBtn.addEventListener("click", () => {
      guests = Math.max(1, guests - 1);
      countEl.textContent = String(guests);
    });

    plusBtn.addEventListener("click", () => {
      guests = Math.min(maxGuests, guests + 1);
      countEl.textContent = String(guests);
    });

    let lastReplyText = "";

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (document.getElementById("rsvp-name").value || "").trim();
      const phone = (document.getElementById("rsvp-phone")?.value || "").trim();
      const address = (document.getElementById("rsvp-address")?.value || "").trim();
      if (!name) {
        document.getElementById("rsvp-name").focus();
        return;
      }
      if (!phone && document.getElementById("rsvp-phone")) {
        document.getElementById("rsvp-phone").focus();
        return;
      }

      const attending = form.querySelector('input[name="attending"]:checked').value;
      const selectedEvents = Array.from(form.querySelectorAll('input[name="events"]:checked')).map((i) => i.value);
      const wish = (document.getElementById("rsvp-wish").value || "").trim();

      const lines = [
        `Wedding RSVP — ${CFG.couple.brideFirst} & ${CFG.couple.groomFirst}`,
        `Name: ${name}`,
        `Contact: ${phone}`,
      ];
      if (address) lines.push(`Address: ${address}`);
      lines.push(`Attending: ${attending === "yes" ? "Yes, gladly!" : "No, sending love & blessings"}`);
      if (attending === "yes") {
        lines.push(`Guests: ${guests}`);
        lines.push(`Celebrations: ${selectedEvents.length ? selectedEvents.join(", ") : "None selected"}`);
      }
      if (wish) lines.push(`Wish: ${wish}`);
      lastReplyText = lines.join("\n");

      // Prevent Google Sheets from treating "+91..." (or =, -, @) as a formula (#ERROR!)
      const safeCell = (val) => (/^[+=@-]/.test(val) ? `'${val}` : val);
      const payload = {
        name: safeCell(name),
        phone: safeCell(phone),
        address: safeCell(address),
        attending,
        guests: attending === "yes" ? guests : 0,
        events: attending === "yes" ? selectedEvents : [],
        wish: safeCell(wish),
      };
      let sendFailed = false;

      // 1. Google Sheets (Apps Script Web App — uses text/plain + no-cors to avoid CORS preflight issues)
      if (hasSheet) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Saving reply...";
        try {
          await fetch(googleSheetUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          });
        } catch (_) {
          sendFailed = true;
        }
        submitBtn.disabled = false;
        submitBtn.textContent = "Send reply";
      } else if (hasEndpoint) {
        // 2. Formspree fallback
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        try {
          const res = await fetch(formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) sendFailed = true;
        } catch (_) {
          sendFailed = true;
        }
        submitBtn.disabled = false;
        submitBtn.textContent = "Send reply";
      } else if (hasWhatsApp) {
        // 3. WhatsApp fallback
        const cleanNum = whatsappNumber.replace(/\D/g, "");
        window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(lastReplyText)}`, "_blank", "noopener");
      }

      confirmTitle.textContent = attending === "yes" ? `See you, ${name.split(" ")[0]}!` : `Thank you, ${name.split(" ")[0]}`;
      if (sendFailed) {
        confirmSub.textContent = "Could not reach the sheet right now — please copy your reply below and share it with us.";
      } else if (hasSheet) {
        confirmSub.textContent = "Your reply has been saved to our wedding guest list. Thank you!";
      } else if (hasEndpoint) {
        confirmSub.textContent = "Your RSVP has been sent to both families.";
      } else if (hasWhatsApp) {
        confirmSub.textContent = "WhatsApp opened with your reply message.";
      } else {
        confirmSub.textContent = "Interactive preview — your reply is not stored online yet.";
      }

      confirmSummary.innerHTML = lines
        .slice(1)
        .map((l) => {
          const [k, ...rest] = l.split(":");
          return `<div><strong>${k}:</strong> ${rest.join(":")}</div>`;
        })
        .join("");

      form.classList.add("hidden");
      confirmBox.classList.remove("hidden");
      copyToast.classList.add("hidden");
    });

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(lastReplyText);
        copyToast.classList.remove("hidden");
        setTimeout(() => copyToast.classList.add("hidden"), 2500);
      } catch (_) {
        copyToast.textContent = "Long-press the text above to copy.";
        copyToast.classList.remove("hidden");
      }
    });

    editBtn.addEventListener("click", () => {
      confirmBox.classList.add("hidden");
      form.classList.remove("hidden");
    });
  }

  /* ───────────────────────────────────────────────────────────────
   * 13. SCROLL REVEALS, FLOATING CONTROLS & MENU SHEET
   * ─────────────────────────────────────────────────────────────── */
  function setupScrollReveals() {
    const els = document.querySelectorAll(".reveal-up");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    els.forEach((el) => obs.observe(el));
  }

  function closeMenu() {
    const backdrop = document.getElementById("menu-sheet-backdrop");
    const btn = document.getElementById("menu-toggle-btn");
    if (backdrop) backdrop.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function setupChrome() {
    const musicBtn = document.getElementById("music-toggle-btn");
    const menuBtn = document.getElementById("menu-toggle-btn");
    const closeBtn = document.getElementById("menu-close-btn");
    const backdrop = document.getElementById("menu-sheet-backdrop");
    const jumpPill = document.getElementById("section-jump-pill");
    const jumpLabel = document.getElementById("section-jump-label");
    const backTopBtn = document.getElementById("back-top-btn");

    if (musicBtn) {
      AmbientMusic.syncUI();
      musicBtn.addEventListener("click", () => AmbientMusic.toggle());
    }

    if (menuBtn && backdrop) {
      menuBtn.addEventListener("click", () => {
        backdrop.classList.remove("hidden");
        menuBtn.setAttribute("aria-expanded", "true");
      });
      closeBtn.addEventListener("click", closeMenu);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeMenu();
      });
      backdrop.querySelectorAll(".menu-links a").forEach((a) => {
        a.addEventListener("click", closeMenu);
      });
    }

    if (backTopBtn) {
      backTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Smart bottom jump pill
    const journey = [
      { id: "invitation", label: "Our invitation" },
      { id: "save-the-date", label: "Save the date" },
      { id: "celebrations", label: "Celebrations" },
      { id: "moments", label: "Little moments" },
      { id: "venues", label: "Venues" },
      { id: "rsvp", label: "RSVP" },
    ];
    let nextTarget = "invitation";

    function updatePill() {
      const y = window.scrollY + window.innerHeight * 0.72;
      let chosen = null;
      for (const step of journey) {
        const sec = document.getElementById(step.id);
        if (sec && sec.offsetTop > y) {
          chosen = step;
          break;
        }
      }
      if (chosen) {
        nextTarget = chosen.id;
        jumpLabel.textContent = chosen.label;
        jumpPill.style.opacity = "1";
        jumpPill.style.pointerEvents = "auto";
      } else {
        jumpPill.style.opacity = "0";
        jumpPill.style.pointerEvents = "none";
      }
    }

    if (jumpPill) {
      jumpPill.addEventListener("click", () => {
        const target = document.getElementById(nextTarget);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
      window.addEventListener("scroll", updatePill, { passive: true });
      updatePill();
    }
  }

  /* ───────────────────────────────────────────────────────────────
   * BOOTSTRAP
   * ─────────────────────────────────────────────────────────────── */
  document.addEventListener("DOMContentLoaded", () => {
    applyBindings();
    spawnPetals("desktop-petals", 16);
    spawnPetals("hero-petals", 12);
    setupOpening();
    setupInvitationLetter();
    setupCalendar();
    setupCountdown();
    setupCelebrations();
    setupMoments();
    setupAttire();
    setupVenues();
    setupInquiryContact();
    setupRSVP();
    setupScrollReveals();
    setupChrome();
  });
})();
