/* =====================================================================
   ✏️  CONFIG — แก้ข้อมูลทั้งหมดได้ที่นี่ที่เดียว (ไม่ต้องแตะ HTML)
   ===================================================================== */
const CONFIG = {
  // ชื่อแฟน
  partnerName: "แฟนสุดที่รัก",

  // วันเกิด (ข้อความที่จะแสดง)
  birthdayText: "1 มกราคม 2027",

  // วันที่เริ่มคบกัน (รูปแบบ ปี-เดือน-วัน) ใช้คำนวณตัวนับเวลา
  anniversaryDate: "2022-05-25",
  // วันที่เริ่มคบกัน (ข้อความที่จะแสดง)
  anniversaryText: "25 พฤษภาคม 2022",

  // ชื่อคนเขียนจดหมาย (ลงท้ายจดหมาย)
  fromName: "เค้าเอง",

  // รหัสผ่านหน้าเปิดของขวัญ (ตัวเลข 4 หลัก)
  passcode: {
    code: "0101", // วันเกิด 1 มกราคม (0101)
    prompt: "ใส่รหัสวันเกิด 4 หลักเพื่อเปิดของขวัญ 🎂",
    hint: "ใบ้ให้: วันเกิดคนน่ารัก วันที่ 2 หลัก + เดือน 2 หลักนะ 💌",
    successText: "ถูกต้องแล้ว! สุขสันต์วันเกิดนะ 🎂✨",
    wrongMessages: [
      "อุ๊ย ยังไม่ใช่น้า ลองนึกถึงวันเกิดคนน่ารักดูสิ 🎂",
      "เกือบแล้ววว ใส่วันที่ 2 หลัก + เดือน 2 หลักนะ 💌",
      "อ้าว ลืมวันเกิดตัวเองเหรอ งอนนะ 😤 ลองใหม่ๆ",
      "แอบกระซิบให้... วันที่ 1 เดือนมกราคมจ้า 🤫✨",
    ],
  },

  // เพลย์ลิสต์เพลงประกอบ (เล่นท่อนฮุกต่อกัน พร้อมค่อยๆ Fade ลงทีละนิดก่อนเปลี่ยนเพลง)
  playlist: [
    { src: "music.mp3?v=20261230v8", title: "เราสองสามคน – อัสนี-วสันต์" },
    { src: "music2.mp3?v=20261230v8", title: "บอกรัก – Bedroom Audio" },
  ],
  musicVolume: 70,    // ความดังเริ่มต้น 0 - 100
  musicFadeOut: 3.2,  // ค่อยๆ เบาเสียงลงท้ายเพลง (วินาที)
  musicFadeIn: 1.6,   // ค่อยๆ เร่งเสียงขึ้นเมื่อเริ่มเพลงถัดไป (วินาที)
  musicOverlap: 1.2,  // ซ้อนปลายเพลงเบาๆ ให้เนียนหู (วินาที)

  // (ทางเลือกสำรอง) หากอยากใช้ไฟล์เดียวหรือ YouTube ให้แก้ด้านล่าง
  musicFile: "music.mp3?v=20261230v8",
  youtubeMusic: {
    videoId: "",
    hookStart: 0,
    hookEnd: 0,
    volume: 70,
  },

  // จดหมายรัก (ขึ้นบรรทัดใหม่ได้เลย)
  letter: `แฮปปี้เบิร์ดเดย์นะค้าบบบ โตขึ้นอีกปีแล้ว

ขอบคุณที่คอยอยู่ข้างๆ และอดทนกับความดื้อของเรามาตลอดนะ

ขอให้ปีนี้เป็นปีที่ใจดีกับเธอมากๆ ยิ้มเยอะๆ หัวเราะดังๆ มีเรื่องให้แฮปปี้ในทุกๆ วัน`,

  // รูปในแกลเลอรี 6 รูป
  // src = รูปของเราเอง / fallback = รูปสำรองถ้ายังไม่ได้ใส่รูป / position = ตำแหน่งโฟกัสภาพในกรอบโพลารอยด์
  gallery: [
    {
      src: "images/photo1.jpg",
      fallback: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=900&q=80&auto=format&fit=crop",
      date: "My Favorite",
      caption: "น่ารักทุกมุมเลย มองกี่ทีก็ยิ้มตาม 💓",
      position: "center 50%",
    },
    {
      src: "images/photo2.jpg",
      fallback: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=80&auto=format&fit=crop",
      date: "Shabu Date",
      caption: "มื้อชาบูกับน้องเพนกวิน กินอะไรกับเธอก็อร่อยไปหมด 🍲🐧",
      position: "center 35%",
    },
    {
      src: "images/photo3.jpg",
      fallback: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=900&q=80&auto=format&fit=crop",
      date: "Our Trip",
      caption: "นั่งรถไปด้วยกัน แค่มีเธอข้างๆ ก็สนุกทั้งทริปแล้ว 🚆✌️",
      position: "center 78%",
    },
    {
      src: "images/photo4.jpg",
      fallback: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900&q=80&auto=format&fit=crop",
      date: "Little Friend",
      caption: "แวะทักทายน้องหมาขี้อ้อน น่ารักจนต้องเก็บไว้ดู 🐶🤍",
      position: "center 58%",
    },
    {
      src: "images/photo5.jpg",
      fallback: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=900&q=80&auto=format&fit=crop",
      date: "Art Gallery",
      caption: "สายฮาประจำแก๊ง เดินดูงานอาร์ตยังไงให้ตลกขนาดนี้ 😂🎨",
      position: "center 45%",
    },
    {
      src: "images/photo6.jpg",
      fallback: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=900&q=80&auto=format&fit=crop",
      date: "Starry Mirror",
      caption: "กระจกโค้งกับท้องฟ้าดาว แต่คนข้างๆ น่ารักกว่าเยอะเลย ✨🤍",
      position: "center 50%",
    },
  ],

  // เหตุผลที่รักเธอ 8 ข้อ
  reasons: [
    "เพราะรอยยิ้มของเธอทำให้วันแย่ๆ กลายเป็นวันที่ดีได้เสมอ",
    "เพราะเธอตั้งใจฟังทุกเรื่องไร้สาระของเรา",
    "เพราะอยู่กับเธอแล้ว เราเป็นตัวเองได้เต็มที่",
    "เพราะเธออดทนกับความดื้อของเรามาตลอด",
    "เพราะเสียงหัวเราะของเธอคือเพลงโปรดของเรา",
    "เพราะเธอใส่ใจเรื่องเล็กๆ ที่คนอื่นมองข้าม",
    "เพราะกินอะไรกับเธอ ก็อร่อยไปหมดเลย",
    "เพราะเธอทำให้เราอยากเป็นคนที่ดีขึ้นทุกวัน",
  ],

  // ข้อความหลังเป่าเทียน
  wishMessage: "ขอให้ทุกคำอธิษฐานของเธอเป็นจริงนะ ❤️",

  // คูปองลับ
  coupon: {
    title: "คูปองตามใจ 1 วัน",
    detail: "พาไปกินบุฟเฟ่ต์ที่อยากกิน",
    note: "แคปหน้าจอเก็บไว้ แล้วยื่นให้เค้าได้ทุกเมื่อเลยนะ 📸",
  },

  // ฉากปิดท้าย (ประทับตราทำสัญญา + การ์ดที่ระลึกให้กดเซฟ)
  finale: {
    promiseText: "ปีหน้าและปีต่อๆ ไป เราก็จะยังอยู่ฉลองวันเกิดด้วยกันแบบนี้อีกนะ",
    defaultPhotoIndex: 5, // รูปเริ่มต้นบนการ์ด (0-5, 5 = รูปที่ 6 กระจกคู่)
    sealLabel: "Promise Sealed",
  },
};
/* ===================== จบส่วนที่แก้ไข ===================== */


/* =====================================================================
   APP
   ===================================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CONFETTI_COLORS = ["#FDE2E4", "#E29578", "#D4728C", "#FFD6A5", "#FFFFFF", "#F4A9B8"];

  const fire = (opts) => {
    if (typeof window.confetti !== "function" || reduceMotion) return;
    window.confetti({ colors: CONFETTI_COLORS, disableForReducedMotion: true, zIndex: 95, ...opts });
  };

  /* ---------- Fill text from CONFIG ---------- */
  document.title = `สุขสันต์วันเกิดนะ ${CONFIG.partnerName} 🎂`;
  $$("[data-name]").forEach((el) => (el.textContent = CONFIG.partnerName));
  $$("[data-birthday]").forEach((el) => (el.textContent = CONFIG.birthdayText));
  $$("[data-anniversary]").forEach((el) => (el.textContent = CONFIG.anniversaryText));
  $$("[data-from]").forEach((el) => (el.textContent = CONFIG.fromName));
  $("#wishMessage").textContent = CONFIG.wishMessage;
  $("#couponTitle").textContent = CONFIG.coupon.title;
  $("#couponDetail").textContent = CONFIG.coupon.detail;
  $("#couponNote").textContent = CONFIG.coupon.note;

  /* ---------- Toast ---------- */
  let toastTimer;
  const toast = (msg) => {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 3400);
  };

  /* ---------- Ambient hearts & sparkles ---------- */
  if (!reduceMotion) {
    const amb = $("#ambient");
    const glyphs = ["♥", "✦", "♡", "✧", "♥"];
    const count = window.innerWidth < 640 ? 11 : 16;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.textContent = glyphs[i % glyphs.length];
      const dur = 16 + Math.random() * 14;
      s.style.left = `${Math.random() * 100}%`;
      s.style.fontSize = `${9 + Math.random() * 13}px`;
      s.style.animationDuration = `${dur}s`;
      s.style.animationDelay = `${-Math.random() * dur}s`;
      s.style.setProperty("--sway", `${(Math.random() * 54 - 27).toFixed(0)}px`);
      s.style.setProperty("--o", (0.14 + Math.random() * 0.18).toFixed(2));
      if (i % 3 === 0) s.style.color = "#DF9278";
      amb.appendChild(s);
    }
  }

  /* ---------- Background Music (Smooth-Fade Playlist via Web Audio + Audio Fallback) ---------- */
  const audio = $("#bgm");
  const musicDock = $("#musicDock");
  const musicBtn = $("#musicBtn");
  const volToggleBtn = $("#volToggleBtn");
  const volPopover = $("#volPopover");
  const muteBtn = $("#muteBtn");
  const volumeSlider = $("#volumeSlider");
  const volValue = $("#volValue");
  const ytCfg = CONFIG.youtubeMusic;
  const useYT = Boolean(ytCfg && ytCfg.videoId);
  const playlist = (Array.isArray(CONFIG.playlist) && CONFIG.playlist.length)
    ? CONFIG.playlist
    : [{ src: CONFIG.musicFile, title: "Background Music" }];
  const FADE_OUT = Math.max(0.5, Number(CONFIG.musicFadeOut ?? 3.2));
  const FADE_IN = Math.max(0.3, Number(CONFIG.musicFadeIn ?? 1.6));
  const OVERLAP = Math.min(FADE_OUT - 0.3, Math.max(0, Number(CONFIG.musicOverlap ?? 1.2)));

  let musicMissing = false;
  let isPlaying = false;
  let wantPlay = false;
  let ytPlayer = null;
  let ytReady = false;
  let hookTimer = null;
  let seekLock = 0;
  let currentVol = Math.min(100, Math.max(0, Number(CONFIG.musicVolume ?? ytCfg?.volume ?? 70)));
  let lastNonZeroVol = currentVol > 0 ? currentVol : 70;
  let ytMuted = false;
  let draggingSlider = false;

  // Web Audio smooth-crossfade playlist state (works on HTTP/GitHub Pages + iOS Safari!)
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const canWebAudio = Boolean(!useYT && AudioCtx && window.location.protocol.startsWith("http"));
  let useWebAudio = canWebAudio;
  let audioCtx = null;
  let masterGain = null;
  const rawBuffers = new Map();     // idx -> Promise<ArrayBuffer>
  const decodedBuffers = new Map(); // idx -> AudioBuffer
  let activeNodes = [];             // currently sounding { src, gain, idx, startedAt, offset, duration }
  let activeIdx = 0;
  let pausedAt = 0;
  let nextTrackTimer = null;
  let playSession = 0;

  // Fallback HTMLAudio playlist state (for file:// local open)
  let fbIdx = 0;
  let fbFadeTimer = null;
  let fbTransitioning = false;

  // Smooth S-curve (equal-power cosine) for ultra-natural fade-out / fade-in
  const makeFadeCurve = (from, to, steps = 64) => {
    const curve = new Float32Array(steps);
    for (let i = 0; i < steps; i++) {
      const x = i / (steps - 1);
      const ease = 0.5 - 0.5 * Math.cos(Math.PI * x);
      curve[i] = Math.max(0.0001, from + (to - from) * ease);
    }
    return curve;
  };
  const FADE_OUT_CURVE = makeFadeCurve(1, 0.0001);
  const FADE_IN_CURVE = makeFadeCurve(0.0001, 1);

  // Pre-fetch MP3 binary data while user is on passcode lock screen
  const prefetchTrackRaw = (idx) => {
    if (!canWebAudio || rawBuffers.has(idx)) return rawBuffers.get(idx);
    const p = fetch(playlist[idx].src)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer(); })
      .catch(() => null);
    rawBuffers.set(idx, p);
    return p;
  };
  if (canWebAudio) {
    playlist.forEach((_, i) => prefetchTrackRaw(i));
  }

  const ensureAudioCtx = () => {
    if (!audioCtx && AudioCtx) {
      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = currentVol / 100;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    // 1-sample silent unlock for iOS Safari Web Audio
    if (audioCtx) {
      try {
        const silent = audioCtx.createBuffer(1, 1, 22050);
        const s = audioCtx.createBufferSource();
        s.buffer = silent;
        s.connect(audioCtx.destination);
        s.start(0);
      } catch (_) {}
    }
    return audioCtx;
  };

  const getDecodedTrack = async (idx) => {
    if (decodedBuffers.has(idx)) return decodedBuffers.get(idx);
    const raw = await prefetchTrackRaw(idx);
    if (!raw || !audioCtx) return null;
    try {
      const buf = await audioCtx.decodeAudioData(raw.slice(0));
      decodedBuffers.set(idx, buf);
      return buf;
    } catch (_) {
      return null;
    }
  };

  const updateVolumeUI = (v) => {
    volumeSlider.value = String(v);
    volumeSlider.style.setProperty("--vol", `${v}%`);
    volValue.textContent = `${v}%`;
    const isMute = v === 0;
    const isLow = v > 0 && v < 50;
    const isHigh = v >= 50;
    [volToggleBtn, muteBtn].forEach((btn) => {
      $(".vol-ic-mute", btn)?.classList.toggle("hidden", !isMute);
      $(".vol-ic-low", btn)?.classList.toggle("hidden", !isLow);
      $(".vol-ic-high", btn)?.classList.toggle("hidden", !isHigh);
    });
    muteBtn.setAttribute("aria-label", isMute ? "เปิดเสียง" : "ปิดเสียง");
  };

  const syncPlayerVolume = (v, forceUnmute = false) => {
    if (useYT && ytReady && ytPlayer) {
      try {
        if (v === 0) {
          ytPlayer.setVolume(0);
          if (!ytMuted) {
            ytPlayer.mute();
            ytMuted = true;
          }
        } else {
          const currentlyMuted = ytMuted || (typeof ytPlayer.isMuted === "function" && ytPlayer.isMuted());
          if (currentlyMuted || forceUnmute) {
            ytPlayer.unMute();
            ytMuted = false;
          }
          ytPlayer.setVolume(v);
        }
      } catch (_) { /* player not ready */ }
    } else if (useWebAudio && masterGain && audioCtx) {
      const target = v / 100;
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(target, now, 0.03);
    } else if (!useYT) {
      audio.muted = v === 0;
      if (!fbTransitioning) audio.volume = v / 100;
    }
  };

  const applyVolume = (vol, forceUnmute = false) => {
    const v = Math.round(Math.min(100, Math.max(0, Number(vol) || 0)));
    currentVol = v;
    if (v > 0) lastNonZeroVol = v;
    updateVolumeUI(v);
    syncPlayerVolume(v, forceUnmute);
  };
  updateVolumeUI(currentVol);

  const setVolPopoverOpen = (open) => {
    volPopover.hidden = !open;
    volToggleBtn.setAttribute("aria-expanded", String(open));
  };
  volToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setVolPopoverOpen(volPopover.hidden);
  });
  volPopover.addEventListener("click", (e) => e.stopPropagation());
  volumeSlider.addEventListener("pointerdown", () => { draggingSlider = true; });
  window.addEventListener("pointerup", () => {
    if (draggingSlider) {
      setTimeout(() => { draggingSlider = false; }, 60);
      syncPlayerVolume(currentVol);
    }
  });
  volumeSlider.addEventListener("input", (e) => applyVolume(e.target.value));
  volumeSlider.addEventListener("change", (e) => applyVolume(e.target.value));
  muteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    applyVolume(currentVol === 0 ? lastNonZeroVol : 0, true);
  });
  document.addEventListener("click", (e) => {
    if (!volPopover.hidden && !draggingSlider && !musicDock.contains(e.target)) {
      setVolPopoverOpen(false);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !volPopover.hidden) {
      setVolPopoverOpen(false);
      volToggleBtn.focus();
    }
  });

  const setMusicUI = (playing) => {
    isPlaying = playing;
    musicBtn.classList.toggle("is-playing", playing);
    $(".music-icon-play", musicBtn).classList.toggle("hidden", playing);
    $(".music-icon-pause", musicBtn).classList.toggle("hidden", !playing);
    const trackTitle = playlist[activeIdx]?.title || "";
    musicBtn.setAttribute("aria-label", playing ? `หยุดเพลง (${trackTitle})` : `เปิดเพลง (${trackTitle})`);
    musicBtn.title = trackTitle;
  };
  const markMissing = () => {
    musicMissing = true;
    musicBtn.classList.add("is-missing");
    setMusicUI(false);
  };

  const stopHookLoop = () => {
    if (hookTimer) {
      clearInterval(hookTimer);
      hookTimer = null;
    }
  };
  const startHookLoop = () => {
    stopHookLoop();
    if (!useYT || !ytPlayer) return;
    const hStart = Number(ytCfg.hookStart) || 0;
    const hEnd = Number(ytCfg.hookEnd) || 0;
    if (hEnd <= hStart) return;
    hookTimer = setInterval(() => {
      if (!ytReady || !ytPlayer || !isPlaying) return;
      if (Date.now() < seekLock) return;
      const t = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
      if (t >= hEnd || t < hStart - 1.2) {
        seekLock = Date.now() + 1200;
        ytPlayer.seekTo(hStart, true);
      }
    }, 200);
  };

  const stopAllWebAudio = (fadeSec = 0.16) => {
    clearTimeout(nextTrackTimer);
    nextTrackTimer = null;
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const toStop = activeNodes.slice();
    activeNodes = [];
    toStop.forEach((node) => {
      try {
        node.gain.gain.cancelScheduledValues(now);
        const curG = Math.max(0.0001, node.gain.gain.value);
        node.gain.gain.setValueAtTime(curG, now);
        node.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        node.src.stop(now + fadeSec + 0.03);
      } catch (_) {}
    });
  };

  const startWebAudioTrack = async (idx, offset = 0, fadeInSec = FADE_IN, sessionId = playSession) => {
    if (!wantPlay || sessionId !== playSession) return false;
    const buf = await getDecodedTrack(idx);
    if (!wantPlay || sessionId !== playSession) return false;
    if (!buf) {
      // Fallback to HTMLAudio if Web Audio fetch/decode failed
      useWebAudio = false;
      return startFallbackAudio(idx);
    }

    const safeOffset = (offset >= 0 && offset < buf.duration - 0.5) ? offset : 0;
    const rem = buf.duration - safeOffset;
    const fadeOutDur = Math.min(FADE_OUT, Math.max(0.6, rem * 0.35));
    const fadeInDur = Math.min(fadeInSec, Math.max(0.2, rem * 0.25));
    const overlapDur = playlist.length > 1 ? Math.min(OVERLAP, fadeOutDur - 0.3) : Math.min(0.8, fadeOutDur - 0.3);

    const now = audioCtx.currentTime;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const gain = audioCtx.createGain();
    src.connect(gain);
    gain.connect(masterGain);

    // Smooth S-curve fade-in (no overlapping setValueAtTime for Safari Web Audio safety)
    gain.gain.setValueCurveAtTime(FADE_IN_CURVE, now, fadeInDur);

    // Smooth S-curve fade-out at end of chorus before switching track
    const fadeOutStart = now + Math.max(fadeInDur + 0.08, rem - fadeOutDur);
    gain.gain.setValueCurveAtTime(FADE_OUT_CURVE, fadeOutStart, fadeOutDur);

    src.start(now, safeOffset);
    src.stop(fadeOutStart + fadeOutDur + 0.06);

    const entry = { src, gain, idx, startedAt: now, offset: safeOffset, duration: buf.duration };
    activeNodes.push(entry);
    activeIdx = idx;
    setMusicUI(true);

    src.onended = () => {
      activeNodes = activeNodes.filter((n) => n !== entry);
    };

    // Pre-decode next track in background so transition has 0ms lag
    const nextIdx = (idx + 1) % playlist.length;
    getDecodedTrack(nextIdx);

    // Schedule next track to gently crossfade in near the end of fade-out
    const delayMs = Math.max(200, (fadeOutStart + fadeOutDur - overlapDur - now) * 1000);
    clearTimeout(nextTrackTimer);
    nextTrackTimer = setTimeout(() => {
      if (wantPlay && sessionId === playSession) {
        startWebAudioTrack(nextIdx, 0, FADE_IN, sessionId);
      }
    }, delayMs);

    return true;
  };

  // Fallback HTML5 <audio> playlist with smooth volume fade-out -> fade-in
  const fadeAudioEl = (from, to, ms, onDone) => {
    clearInterval(fbFadeTimer);
    const t0 = performance.now();
    fbFadeTimer = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / ms);
      const ease = 0.5 - 0.5 * Math.cos(Math.PI * p);
      audio.volume = Math.min(1, Math.max(0, from + (to - from) * ease));
      if (p >= 1) {
        clearInterval(fbFadeTimer);
        fbFadeTimer = null;
        if (onDone) onDone();
      }
    }, 40);
  };

  const startFallbackAudio = (idx) => {
    fbIdx = idx % playlist.length;
    activeIdx = fbIdx;
    fbTransitioning = false;
    audio.loop = playlist.length === 1;
    audio.src = playlist[fbIdx].src;
    audio.muted = currentVol === 0;
    audio.volume = 0;
    return audio.play().then(() => {
      setMusicUI(true);
      fadeAudioEl(0, currentVol / 100, FADE_IN * 1000);
      return true;
    }).catch((err) => {
      if (err && err.name !== "NotAllowedError") markMissing();
      return false;
    });
  };

  if (useYT) {
    const initYTPlayer = () => {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      const hStart = Number(ytCfg.hookStart) || 0;
      const vars = {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
        start: Math.floor(hStart),
      };
      if (window.location.protocol.startsWith("http")) {
        vars.origin = window.location.origin;
      }
      ytPlayer = new window.YT.Player("ytPlayer", {
        height: "135",
        width: "240",
        videoId: ytCfg.videoId,
        playerVars: vars,
        events: {
          onReady: (e) => {
            ytReady = true;
            syncPlayerVolume(currentVol, currentVol > 0);
            if (wantPlay) {
              seekLock = Date.now() + 1200;
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            const S = window.YT.PlayerState;
            if (e.data === S.PLAYING) {
              setMusicUI(true);
              syncPlayerVolume(currentVol);
              const t = e.target.getCurrentTime ? e.target.getCurrentTime() : hStart;
              const hEnd = Number(ytCfg.hookEnd) || 0;
              if (t < hStart - 1.2 || (hEnd > hStart && t >= hEnd)) {
                seekLock = Date.now() + 1200;
                e.target.seekTo(hStart, true);
              }
              startHookLoop();
            } else if (e.data === S.PAUSED) {
              setMusicUI(false);
              stopHookLoop();
            } else if (e.data === S.ENDED) {
              if (wantPlay) {
                seekLock = Date.now() + 1200;
                e.target.seekTo(hStart, true);
                e.target.playVideo();
              } else {
                setMusicUI(false);
                stopHookLoop();
              }
            }
          },
          onError: () => {
            stopHookLoop();
            markMissing();
          },
        },
      });
    };

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === "function") prevReady();
      initYTPlayer();
    };
    if (window.YT && window.YT.Player) {
      initYTPlayer();
    } else {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = markMissing;
      document.head.appendChild(tag);
    }
  } else {
    audio.loop = playlist.length === 1;
    audio.addEventListener("error", () => { if (!useWebAudio) markMissing(); });
    audio.addEventListener("play", () => { if (!useWebAudio) setMusicUI(true); });
    audio.addEventListener("pause", () => { if (!useWebAudio && !fbTransitioning) setMusicUI(false); });
    audio.addEventListener("timeupdate", () => {
      if (useWebAudio || playlist.length < 2 || fbTransitioning || audio.paused) return;
      if (isFinite(audio.duration) && audio.duration > FADE_OUT + 1) {
        const rem = audio.duration - audio.currentTime;
        if (rem <= FADE_OUT) {
          fbTransitioning = true;
          fadeAudioEl(audio.volume, 0, Math.max(400, rem * 950), () => {
            if (wantPlay) startFallbackAudio((fbIdx + 1) % playlist.length);
          });
        }
      }
    });
    audio.addEventListener("ended", () => {
      if (!useWebAudio && wantPlay && !fbTransitioning) {
        startFallbackAudio((fbIdx + 1) % playlist.length);
      }
    });
  }

  const playMusic = (fromStart = false) => {
    if (musicMissing) return Promise.resolve(false);
    wantPlay = true;
    if (useYT) {
      if (ytReady && ytPlayer) {
        const hStart = Number(ytCfg.hookStart) || 0;
        const hEnd = Number(ytCfg.hookEnd) || 0;
        const st = typeof ytPlayer.getPlayerState === "function" ? ytPlayer.getPlayerState() : -1;
        const cur = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
        syncPlayerVolume(currentVol, currentVol > 0);
        if (st !== -1 && (fromStart || cur < hStart - 0.5 || (hEnd > hStart && cur >= hEnd - 0.5))) {
          seekLock = Date.now() + 1200;
          ytPlayer.seekTo(hStart, true);
        }
        ytPlayer.playVideo();
      }
      return Promise.resolve(true);
    }
    if (useWebAudio) {
      ensureAudioCtx();
      syncPlayerVolume(currentVol);
      playSession++;
      const startIdx = fromStart ? 0 : activeIdx;
      const startOff = fromStart ? 0 : pausedAt;
      const fadeDur = fromStart ? 0.8 : 0.35;
      stopAllWebAudio(0.1);
      return startWebAudioTrack(startIdx, startOff, fadeDur, playSession);
    }
    if (!audio.src || fromStart) return startFallbackAudio(0);
    audio.muted = currentVol === 0;
    audio.volume = currentVol / 100;
    return audio.play().then(() => true).catch((err) => {
      if (err && err.name !== "NotAllowedError") markMissing();
      return false;
    });
  };

  const pauseMusic = () => {
    wantPlay = false;
    if (useYT) {
      if (ytReady && ytPlayer) ytPlayer.pauseVideo();
      setMusicUI(false);
      stopHookLoop();
    } else if (useWebAudio) {
      playSession++;
      const cur = activeNodes[activeNodes.length - 1];
      if (cur && audioCtx) {
        activeIdx = cur.idx;
        pausedAt = (cur.offset + (audioCtx.currentTime - cur.startedAt)) % cur.duration;
      }
      stopAllWebAudio(0.2);
      setMusicUI(false);
    } else {
      clearInterval(fbFadeTimer);
      fbTransitioning = false;
      audio.pause();
    }
  };

  musicBtn.addEventListener("click", () => {
    if (musicMissing) {
      toast(useYT
        ? "โหลดเพลงจาก YouTube ไม่ได้ ลองเช็กอินเทอร์เน็ตแล้วแตะใหม่นะ 🎵"
        : "ยังไม่มีเพลงน้า ใส่ไฟล์ music.mp3 ไว้ข้างๆ index.html ก่อนนะ 🎵");
      return;
    }
    if (isPlaying) pauseMusic(); else playMusic(false);
  });

  /* ---------- Intro / Birthday Passcode Lock (0101) ---------- */
  const intro = $("#intro");
  const passCfg = CONFIG.passcode || { code: "0101" };
  const targetCode = String(passCfg.code || "0101");
  const passMsg = $("#passcodeMsg");
  const passDotsWrap = $("#passcodeDots");
  const passDots = $$(".p-dot", passDotsWrap);
  const giftEl = $("#gift");
  const lockBadge = $("#giftLockBadge");

  if (passCfg.prompt) passMsg.textContent = passCfg.prompt;

  let entered = "";
  let wrongCount = 0;
  let unlocked = false;
  let clearing = false;

  const renderDots = () => {
    passDots.forEach((dot, idx) => {
      dot.classList.toggle("is-filled", idx < entered.length);
    });
  };

  const unlockGift = () => {
    unlocked = true;
    passDotsWrap.classList.remove("is-error");
    passDotsWrap.classList.add("is-success");
    passMsg.classList.remove("is-error");
    passMsg.classList.add("is-success");
    passMsg.textContent = passCfg.successText || "ถูกต้องแล้ว! สุขสันต์วันเกิดนะ 🎂✨";

    if (lockBadge) {
      lockBadge.classList.add("is-unlocked");
      $(".lock-closed", lockBadge)?.classList.add("hidden");
      $(".lock-open", lockBadge)?.classList.remove("hidden");
    }

    // Start music synchronously inside trusted user gesture!
    playMusic(true);
    musicDock.hidden = false;

    setTimeout(() => {
      giftEl.classList.add("is-open");
      fire({ particleCount: 135, spread: 90, origin: { y: 0.52 }, startVelocity: 45 });
      fire({ particleCount: 55, angle: 60, spread: 58, origin: { x: 0, y: 0.72 } });
      fire({ particleCount: 55, angle: 120, spread: 58, origin: { x: 1, y: 0.72 } });
    }, reduceMotion ? 0 : 280);

    setTimeout(() => {
      intro.classList.add("is-leaving");
      document.body.classList.remove("is-locked");
    }, reduceMotion ? 0 : 900);

    setTimeout(() => {
      intro.hidden = true;
      if (musicMissing && !useYT) {
        toast("ยังไม่ได้ใส่เพลงนะ เพิ่ม music.mp3 ได้ภายหลังเลย 🎵");
      } else if (useYT && wantPlay && !isPlaying) {
        toast("ถ้าเพลงยังไม่ดัง แตะปุ่มโน้ตเพลงมุมขวาบนได้เลยนะ 🎵");
      }
    }, reduceMotion ? 50 : 2000);
  };

  const handleWrongCode = () => {
    clearing = true;
    const msgs = passCfg.wrongMessages || ["อุ๊ย รหัสยังไม่ถูกน้า ลองใหม่อีกที 💌"];
    passMsg.textContent = msgs[wrongCount % msgs.length];
    passMsg.classList.add("is-error");
    wrongCount++;

    passDotsWrap.classList.remove("is-shaking");
    giftEl.classList.remove("is-shaking");
    void passDotsWrap.offsetWidth;
    passDotsWrap.classList.add("is-error", "is-shaking");
    giftEl.classList.add("is-shaking");
    if (navigator.vibrate) navigator.vibrate([35, 35, 35]);

    setTimeout(() => {
      entered = "";
      renderDots();
      passDotsWrap.classList.remove("is-error", "is-shaking");
      giftEl.classList.remove("is-shaking");
      clearing = false;
    }, 650);
  };

  const pushDigit = (d) => {
    if (unlocked || clearing || entered.length >= targetCode.length) return;
    entered += String(d);
    passMsg.classList.remove("is-error");
    renderDots();
    if (entered.length === targetCode.length) {
      if (entered === targetCode) unlockGift();
      else handleWrongCode();
    }
  };

  const popDigit = () => {
    if (unlocked || clearing || !entered.length) return;
    entered = entered.slice(0, -1);
    renderDots();
  };

  $$("[data-key]", intro).forEach((btn) => {
    btn.addEventListener("click", () => pushDigit(btn.dataset.key));
  });
  $("#passDelBtn")?.addEventListener("click", popDigit);
  $("#passHintBtn")?.addEventListener("click", () => {
    if (unlocked) return;
    passMsg.classList.remove("is-error");
    passMsg.textContent = passCfg.hint || "ใบ้ให้: วันเกิดคนน่ารัก วันที่ 2 หลัก + เดือน 2 หลักนะ 💌";
  });

  document.addEventListener("keydown", (e) => {
    if (intro.hidden || unlocked) return;
    if (/^[0-9]$/.test(e.key)) {
      const btn = $(`[data-key="${e.key}"]`, intro);
      if (btn) {
        btn.classList.add("is-pressed");
        setTimeout(() => btn.classList.remove("is-pressed"), 140);
      }
      pushDigit(e.key);
    } else if (e.key === "Backspace") {
      popDigit();
    } else if (e.key === "Escape") {
      entered = "";
      renderDots();
    }
  });

  /* ---------- Live Love Counter ---------- */
  const [ay, am, ad] = CONFIG.anniversaryDate.split("-").map(Number);
  const start = new Date(ay, am - 1, ad, 0, 0, 0);
  const pad = (n) => String(n).padStart(2, "0");
  const cDays = $("#cDays"), cHours = $("#cHours"), cMins = $("#cMins"), cSecs = $("#cSecs");
  const keepsakeDaysEl = $("#keepsakeDays");
  const getDaysTogether = () => Math.floor(Math.max(0, Date.now() - start.getTime()) / 86400000);
  const tick = () => {
    let diff = Math.max(0, Date.now() - start.getTime());
    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    const formattedDays = d.toLocaleString("en-US");
    cDays.textContent = formattedDays;
    if (keepsakeDaysEl) keepsakeDaysEl.textContent = formattedDays;
    cHours.textContent = pad(h);
    cMins.textContent = pad(m);
    cSecs.textContent = pad(s);
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- Image Fallback Chain ---------- */
  const placeholderSVG = (i) =>
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDE2E4"/><stop offset="1" stop-color="#F5C4CE"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><text x="200" y="265" font-size="84" text-anchor="middle" fill="#D4728C" opacity=".65">♥</text><text x="200" y="330" font-size="20" text-anchor="middle" fill="#A4465F" font-family="sans-serif">รูปที่ ${i + 1}</text></svg>`);

  const loadImage = (img, item, i) => {
    const sources = [item.src, item.fallback, `https://picsum.photos/seed/love${i + 1}/800/1000`, placeholderSVG(i)].filter(Boolean);
    let k = 0;
    img.onerror = () => {
      k++;
      if (k < sources.length) img.src = sources[k];
      else img.onerror = null;
    };
    img.src = sources[0];
  };

  /* ---------- Polaroid Gallery & Mobile Dots ---------- */
  const track = $("#galleryTrack");
  const dotsWrap = $("#galleryDots");
  const tilts = [-2.8, 2.2, -1.8, 2.6, -2.2, 1.9];
  const tapeRots = [-3, 2.5, -1.5, 3, -2, 2];
  const tapeColors = [
    "rgba(244, 194, 206, 0.56)",
    "rgba(248, 214, 196, 0.58)",
    "rgba(235, 194, 204, 0.52)",
  ];

  const cards = [];
  const dots = [];

  CONFIG.gallery.forEach((item, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid";
    card.style.setProperty("--tilt", `${tilts[i % tilts.length]}deg`);
    card.style.setProperty("--tape-rot", `${tapeRots[i % tapeRots.length]}deg`);
    card.style.setProperty("--tape-bg", tapeColors[i % tapeColors.length]);
    card.setAttribute("aria-label", `ดูรูป: ${item.caption}`);
    card.innerHTML = `<div class="photo"><img alt="" loading="lazy" decoding="async"></div>
      <div class="p-meta"><span class="p-date"></span><span class="p-num">No. ${pad(i + 1)}</span></div>
      <p class="p-cap"></p>`;

    const img = $("img", card);
    img.alt = item.caption;
    if (item.position) img.style.objectPosition = item.position;
    $(".p-date", card).textContent = item.date;
    $(".p-cap", card).textContent = item.caption;
    loadImage(img, item, i);
    card.addEventListener("click", () => openLightbox(i, card));
    track.appendChild(card);
    cards.push(card);

    if (dotsWrap) {
      const dot = document.createElement("span");
      if (i === 0) dot.classList.add("is-active");
      dotsWrap.appendChild(dot);
      dots.push(dot);
    }
  });

  if (dots.length) {
    let rafId = 0;
    const syncDots = () => {
      rafId = 0;
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - trackCenter);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      dots.forEach((d, i) => d.classList.toggle("is-active", i === best));
    };
    track.addEventListener("scroll", () => {
      if (!rafId) rafId = requestAnimationFrame(syncDots);
    }, { passive: true });
  }

  /* ---------- Modal Helpers ---------- */
  let lastFocus = null;
  const openModal = (modal, returnTo) => {
    lastFocus = returnTo || document.activeElement;
    modal.hidden = false;
    document.body.classList.add("is-locked");
    setTimeout(() => $("[data-close].icon-btn", modal)?.focus(), 60);
  };
  const closeModal = (modal) => {
    modal.hidden = true;
    document.body.classList.remove("is-locked");
    lastFocus?.focus?.({ preventScroll: true });
  };
  $$(".modal").forEach((modal) => {
    $$("[data-close]", modal).forEach((el) => el.addEventListener("click", () => closeModal(modal)));
  });

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  let lbIndex = 0;
  const showLb = (i) => {
    const n = CONFIG.gallery.length;
    lbIndex = (i + n) % n;
    const item = CONFIG.gallery[lbIndex];
    const thumb = $$(".polaroid img", track)[lbIndex];
    lbImg.style.opacity = 0;
    lbImg.onload = () => (lbImg.style.opacity = 1);
    lbImg.onerror = null;
    lbImg.src = thumb?.currentSrc || thumb?.src || item.fallback;
    lbImg.alt = item.caption;
    $("#lbDate").textContent = item.date;
    $("#lbCaption").textContent = item.caption;
    $("#lbCount").textContent = `${pad(lbIndex + 1)} / ${pad(n)}`;
  };
  const openLightbox = (i, card) => { showLb(i); openModal(lb, card); };
  $("#lbPrev").addEventListener("click", () => showLb(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => showLb(lbIndex + 1));

  let touchX = null;
  lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) showLb(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  document.addEventListener("keydown", (e) => {
    const openM = $$(".modal").find((m) => !m.hidden);
    if (!openM) return;
    if (e.key === "Escape") closeModal(openM);
    if (openM === lb && e.key === "ArrowRight") showLb(lbIndex + 1);
    if (openM === lb && e.key === "ArrowLeft") showLb(lbIndex - 1);
  });

  /* ---------- Envelope + Typewriter ---------- */
  const envelope = $("#envelope");
  const envStage = $(".envelope-stage");
  const letterCard = $("#letterCard");
  const letterText = $("#letterText");
  const letterSign = $("#letterSign");
  const skipBtn = $("#skipType");
  let typing = null;

  const graphemes = (str) => {
    if (window.Intl && Intl.Segmenter) {
      return [...new Intl.Segmenter("th", { granularity: "grapheme" }).segment(str)].map((s) => s.segment);
    }
    return [...str];
  };
  const finishTyping = () => {
    clearInterval(typing);
    letterText.textContent = CONFIG.letter;
    letterText.classList.remove("typing");
    letterSign.style.opacity = 1;
    skipBtn.hidden = true;
  };
  const typeLetter = () => {
    if (reduceMotion) return finishTyping();
    const chars = graphemes(CONFIG.letter);
    let i = 0;
    letterText.textContent = "";
    letterText.classList.add("typing");
    typing = setInterval(() => {
      letterText.textContent += chars[i++] || "";
      if (i >= chars.length) finishTyping();
    }, 42);
  };

  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("is-open")) {
      letterCard.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    envelope.classList.add("is-open");
    envStage.classList.add("is-open");
    envelope.setAttribute("aria-label", "เปิดจดหมายแล้ว");
    $("#envelopeHint").textContent = "เปิดซองแล้ว ค่อยๆ อ่านนะ 🤍";
    fire({ particleCount: 38, spread: 68, startVelocity: 24, origin: originOf(envelope), scalar: 0.82 });

    setTimeout(() => {
      letterCard.hidden = false;
      letterCard.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      setTimeout(typeLetter, 380);
    }, reduceMotion ? 0 : 1150);
  });
  skipBtn.addEventListener("click", finishTyping);
  letterText.addEventListener("click", () => letterText.classList.contains("typing") && finishTyping());

  function originOf(el) {
    const r = el.getBoundingClientRect();
    return { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight };
  }

  /* ---------- Reasons Randomizer Deck ---------- */
  const reasonDeck = $(".reason-deck");
  const reasonCard = $("#reasonCard");
  const reasonBadge = $("#reasonBadge");
  const reasonText = $("#reasonText");
  const reasonCount = $("#reasonCount");
  const reasonDotsWrap = $("#reasonDots");
  const burstEl = $("#burst");
  const seen = new Set();
  let lastReason = -1;

  const reasonDots = CONFIG.reasons.map(() => {
    const sp = document.createElement("span");
    reasonDotsWrap?.appendChild(sp);
    return sp;
  });

  const heartBurst = () => {
    if (reduceMotion) return;
    const glyphs = ["❤", "♥", "♡", "✦", "✧"];
    for (let i = 0; i < 14; i++) {
      const h = document.createElement("i");
      const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.35;
      const dist = 68 + Math.random() * 64;
      h.textContent = glyphs[i % glyphs.length];
      h.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      h.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
      h.style.setProperty("--s", `${11 + Math.random() * 12}px`);
      h.style.setProperty("--rot", `${(Math.random() * 44 - 22).toFixed(0)}deg`);
      if (i % 2) h.style.color = "#DF9278";
      burstEl.appendChild(h);
      setTimeout(() => h.remove(), 1050);
    }
  };

  let deckTimer;
  const nextReason = () => {
    const n = CONFIG.reasons.length;
    const unseen = CONFIG.reasons.map((_, i) => i).filter((i) => !seen.has(i) && i !== lastReason);
    const pool = unseen.length ? unseen : CONFIG.reasons.map((_, i) => i).filter((i) => i !== lastReason);
    const idx = pool[Math.floor(Math.random() * pool.length)];
    lastReason = idx;
    seen.add(idx);

    reasonDeck.classList.add("is-shuffling");
    clearTimeout(deckTimer);
    deckTimer = setTimeout(() => reasonDeck.classList.remove("is-shuffling"), 420);

    reasonCard.classList.remove("is-drawing");
    reasonText.classList.remove("pop");
    void reasonCard.offsetWidth;
    reasonCard.classList.add("is-drawing");
    reasonText.textContent = CONFIG.reasons[idx];
    reasonText.classList.add("pop");
    reasonBadge.textContent = `Reason ${pad(idx + 1)} / ${pad(n)}`;

    reasonDots[idx]?.classList.add("is-seen");
    heartBurst();

    reasonCount.textContent = seen.size >= n
      ? `เปิดครบ ${n} ใบแล้ว แต่จริงๆ มีอีกเป็นล้านเหตุผลเลยนะ 🤍`
      : `เปิดไปแล้ว ${seen.size} จาก ${n} ใบ`;
  };
  reasonCard.addEventListener("click", nextReason);
  $("#reasonBtn").addEventListener("click", nextReason);

  /* ---------- Birthday Cake ---------- */
  const cake = $("#cakeEl");
  const cakeStage = $(".cake-stage");
  const blowLabel = $("#blowLabel");
  const wishModal = $("#wishModal");
  let blown = false;

  const bigCelebration = () => {
    if (reduceMotion || typeof window.confetti !== "function") return;
    fire({ particleCount: 170, spread: 108, startVelocity: 52, origin: { y: 0.6 } });
    const end = Date.now() + 2100;
    (function frame() {
      fire({ particleCount: 4, angle: 60, spread: 58, origin: { x: 0, y: 0.75 } });
      fire({ particleCount: 4, angle: 120, spread: 58, origin: { x: 1, y: 0.75 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
    let heart;
    try {
      heart = window.confetti.shapeFromPath({ path: "M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z" });
    } catch (_) { /* older browsers */ }
    if (heart) setTimeout(() => fire({ particleCount: 38, spread: 135, startVelocity: 34, shapes: [heart], scalar: 1.55, origin: { y: 0.5 } }), 480);
  };

  const blowCandles = () => {
    if (blown) {
      blown = false;
      cake.classList.remove("is-out");
      cakeStage.classList.remove("is-out");
      blowLabel.textContent = "เป่าเทียน";
      $("#cakeHint").textContent = "หลับตาอธิษฐาน แล้วกดที่เทียนเพื่อเป่าเลย 🌬️";
      return;
    }
    blown = true;
    cake.classList.add("is-out");
    cakeStage.classList.add("is-out");
    blowLabel.textContent = "จุดเทียนใหม่";
    $("#cakeHint").textContent = "เย้! เป่าเทียนแล้ว ขอให้สมหวังทุกอย่างนะ 🎉";
    bigCelebration();
    setTimeout(() => openModal(wishModal, $("#blowBtn")), reduceMotion ? 0 : 1200);
  };
  $$(".candle", cake).forEach((c) => c.addEventListener("click", () => !blown && blowCandles()));
  $("#blowBtn").addEventListener("click", blowCandles);

  $("#couponBtn").addEventListener("click", (e) => {
    $("#coupon").hidden = false;
    $("#couponNote").hidden = false;
    e.currentTarget.hidden = true;
    fire({ particleCount: 75, spread: 84, startVelocity: 36, origin: { y: 0.55 } });
  });

  /* ---------- Grand Finale: Hold-to-Seal Promise + Keepsake Card ---------- */
  const finCfg = CONFIG.finale || {};
  const promiseText = finCfg.promiseText || "ปีหน้าและปีต่อๆ ไป เราก็จะยังอยู่ฉลองวันเกิดด้วยกันแบบนี้อีกนะ";
  const sealLabel = finCfg.sealLabel || "Promise Sealed";
  $("#promiseQuote").textContent = `“${promiseText}”`;
  $("#keepsakePromise").textContent = `“${promiseText}”`;
  $("#keepsakeCouponTitle").textContent = CONFIG.coupon.title;
  $("#keepsakeCouponDetail").textContent = CONFIG.coupon.detail;

  // Next upcoming anniversary countdown
  const calcNextAnnivDays = () => {
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let next = new Date(now.getFullYear(), am - 1, ad);
    if (next <= todayMid) next = new Date(now.getFullYear() + 1, am - 1, ad);
    return Math.round((next - todayMid) / 86400000);
  };
  const nextAnnivEl = $("#nextAnnivDays");
  if (nextAnnivEl) nextAnnivEl.textContent = calcNextAnnivDays().toLocaleString("en-US");

  const promiseBtn = $("#promiseBtn");
  const sealProgress = $("#sealProgress");
  const promiseStatus = $("#promiseStatus");
  const promiseBurst = $("#promiseBurst");
  const keepsakeWrap = $("#keepsakeWrap");
  const keepsakeImg = $("#keepsakeImg");
  const keepsakePicker = $("#keepsakePicker");
  const keepsakeSealedDate = $("#keepsakeSealedDate");
  const saveKeepsakeBtn = $("#saveKeepsakeBtn");

  // Keepsake photo selector
  let keepsakePhotoIdx = Math.min(
    CONFIG.gallery.length - 1,
    Math.max(0, Number(finCfg.defaultPhotoIndex ?? 5))
  );
  const pickerBtns = [];
  const setKeepsakePhoto = (idx) => {
    keepsakePhotoIdx = idx;
    const item = CONFIG.gallery[idx];
    if (!item || !keepsakeImg) return;
    keepsakeImg.style.opacity = "0.2";
    keepsakeImg.onload = () => (keepsakeImg.style.opacity = "1");
    keepsakeImg.style.objectPosition = item.position || "center 50%";
    loadImage(keepsakeImg, item, idx);
    pickerBtns.forEach((b, i) => b.classList.toggle("is-active", i === idx));
  };
  CONFIG.gallery.forEach((item, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "kp-btn";
    b.textContent = String(i + 1);
    b.setAttribute("aria-label", `เลือกรูปที่ ${i + 1}`);
    b.addEventListener("click", () => setKeepsakePhoto(i));
    keepsakePicker?.appendChild(b);
    pickerBtns.push(b);
  });
  setKeepsakePhoto(keepsakePhotoIdx);

  // Hold-to-seal 1.8s physics
  const CIRC = 2 * Math.PI * 52;
  const HOLD_MS = reduceMotion ? 180 : 1800;
  let promiseSealed = false;
  let holding = false;
  let holdVal = 0;
  let lastFrame = 0;
  let halfVibed = false;
  let holdRaf = 0;
  let sealedDateStr = "";

  const formatThaiToday = () => {
    try {
      return new Intl.DateTimeFormat("th-TH-u-ca-gregory", { day: "numeric", month: "short", year: "numeric" }).format(new Date());
    } catch (_) {
      return CONFIG.birthdayText;
    }
  };

  const setRing = (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    sealProgress.style.opacity = clamped > 0.005 ? "1" : "0";
    sealProgress.style.strokeDashoffset = String(CIRC * (1 - clamped));
  };
  setRing(0);

  const emitPromiseBurst = () => {
    if (reduceMotion || !promiseBurst) return;
    const glyphs = ["❤", "♥", "✦", "♡", "✧"];
    for (let i = 0; i < 16; i++) {
      const h = document.createElement("i");
      const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
      const dist = 62 + Math.random() * 58;
      h.textContent = glyphs[i % glyphs.length];
      h.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      h.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
      h.style.setProperty("--s", `${12 + Math.random() * 11}px`);
      h.style.setProperty("--rot", `${(Math.random() * 44 - 22).toFixed(0)}deg`);
      if (i % 2) h.style.color = "#DF9278";
      promiseBurst.appendChild(h);
      setTimeout(() => h.remove(), 1050);
    }
  };

  const completeSeal = () => {
    promiseSealed = true;
    holding = false;
    holdVal = 1;
    setRing(1);
    promiseBtn.classList.remove("is-holding");
    promiseBtn.classList.add("is-sealed");
    $(".seal-ic-hold", promiseBtn)?.classList.add("hidden");
    $(".seal-ic-done", promiseBtn)?.classList.remove("hidden");
    promiseBtn.setAttribute("aria-label", "ประทับตราทำสัญญาเรียบร้อยแล้ว");

    sealedDateStr = `${sealLabel} · ${formatThaiToday()}`;
    if (keepsakeSealedDate) keepsakeSealedDate.textContent = sealedDateStr;
    promiseStatus.textContent = "ประทับตราทำสัญญาเรียบร้อยแล้ว 🤍";
    $("#finaleSub").textContent = "สัญญาถูกบันทึกไว้ในการ์ดที่ระลึกด้านล่างแล้วนะ ✨";

    if (navigator.vibrate) navigator.vibrate([30, 50, 60]);
    emitPromiseBurst();
    fire({ particleCount: 95, spread: 95, startVelocity: 40, origin: originOf(promiseBtn) });

    setTimeout(() => {
      keepsakeWrap.hidden = false;
      if (window.lucide) window.lucide.createIcons();
      keepsakeWrap.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }, reduceMotion ? 0 : 420);
  };

  const stepHold = (now) => {
    if (promiseSealed) return;
    const dt = lastFrame ? Math.min(80, now - lastFrame) : 16;
    lastFrame = now;
    if (holding) {
      holdVal = Math.min(1, holdVal + dt / HOLD_MS);
      setRing(holdVal);
      const pct = Math.round(holdVal * 100);
      promiseStatus.textContent = pct < 70
        ? `กำลังประทับตราหัวใจ... ${pct}%`
        : `ใกล้ครบแล้ว อย่าเพิ่งปล่อยนะ 💓 ${pct}%`;
      if (!halfVibed && holdVal >= 0.5) {
        halfVibed = true;
        if (navigator.vibrate) navigator.vibrate(18);
      }
      if (holdVal >= 1) {
        completeSeal();
        return;
      }
      holdRaf = requestAnimationFrame(stepHold);
    } else if (holdVal > 0) {
      holdVal = Math.max(0, holdVal - dt / 420);
      setRing(holdVal);
      holdRaf = requestAnimationFrame(stepHold);
    } else {
      holdRaf = 0;
    }
  };

  const beginHold = (e) => {
    if (promiseSealed || holding) return;
    if (e.type === "pointerdown" && e.button !== 0 && e.pointerType === "mouse") return;
    holding = true;
    halfVibed = false;
    lastFrame = 0;
    promiseBtn.classList.add("is-holding");
    try { if (e.pointerId !== undefined) promiseBtn.setPointerCapture(e.pointerId); } catch (_) {}
    cancelAnimationFrame(holdRaf);
    holdRaf = requestAnimationFrame(stepHold);
  };

  const cancelHold = () => {
    if (promiseSealed || !holding) return;
    holding = false;
    lastFrame = 0;
    promiseBtn.classList.remove("is-holding");
    if (holdVal < 1) {
      promiseStatus.textContent = "แตะค้างไว้จนวงแหวนเต็ม 2 วินาทีนะ 🤍";
      cancelAnimationFrame(holdRaf);
      holdRaf = requestAnimationFrame(stepHold);
    }
  };

  promiseBtn.addEventListener("pointerdown", beginHold);
  promiseBtn.addEventListener("pointerup", cancelHold);
  promiseBtn.addEventListener("pointercancel", cancelHold);
  promiseBtn.addEventListener("contextmenu", (e) => e.preventDefault());
  promiseBtn.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
      e.preventDefault();
      beginHold(e);
    }
  });
  promiseBtn.addEventListener("keyup", (e) => {
    if (e.key === "Enter" || e.key === " ") cancelHold();
  });

  /* ---------- High-Res 1080x1350 Keepsake Card PNG Generator ---------- */
  const drawRoundRect = (ctx, x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  const wrapCanvasLines = (ctx, text, maxW) => {
    const tokens = (window.Intl && Intl.Segmenter)
      ? [...new Intl.Segmenter("th", { granularity: "word" }).segment(text)].map((s) => s.segment)
      : text.split(/(\s+)/);
    const lines = [];
    let line = "";
    for (const tok of tokens) {
      const test = line + tok;
      if (ctx.measureText(test).width > maxW && line.trim()) {
        lines.push(line.trim());
        line = tok.trimStart();
      } else {
        line = test;
      }
    }
    if (line.trim()) lines.push(line.trim());
    return lines;
  };

  const isCrossOriginUrl = (u) => {
    try {
      const parsed = new URL(u, window.location.href);
      return parsed.origin !== window.location.origin;
    } catch (_) {
      return false;
    }
  };

  const loadCanvasImage = (item) => new Promise((resolve) => {
    // Reuse already-loaded same-origin keepsakeImg if matching current photo
    if (keepsakeImg && keepsakeImg.complete && keepsakeImg.naturalWidth > 0) {
      const curSrc = keepsakeImg.currentSrc || keepsakeImg.src || "";
      if (curSrc && !isCrossOriginUrl(curSrc)) {
        return resolve(keepsakeImg);
      }
    }
    const sources = [item.src, item.fallback].filter(Boolean);
    let k = 0;
    const tryNext = () => {
      if (k >= sources.length) return resolve(null);
      const src = sources[k++];
      const img = new Image();
      if (isCrossOriginUrl(src)) img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = tryNext;
      img.src = src;
    };
    tryNext();
  });

  const dataUrlToBlob = (dataUrl) => {
    try {
      const [head, body] = dataUrl.split(",");
      const mime = (head.match(/:(.*?);/) || [])[1] || "image/png";
      const bin = atob(body);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: mime });
    } catch (_) {
      return null;
    }
  };

  const parseObjPos = (posStr = "center 50%") => {
    const parts = posStr.trim().split(/\s+/);
    const toRatio = (tok, fallback) => {
      if (!tok) return fallback;
      if (tok === "left" || tok === "top") return 0;
      if (tok === "center") return 0.5;
      if (tok === "right" || tok === "bottom") return 1;
      if (tok.endsWith("%")) return Math.min(1, Math.max(0, parseFloat(tok) / 100));
      return fallback;
    };
    return { x: toRatio(parts[0], 0.5), y: toRatio(parts[1], 0.5) };
  };

  // Explicit left-aligned manual centering (avoids iOS Safari/WebKit Thai textAlign="center" bug)
  const drawCenteredText = (ctx, text, centerX, y, maxW) => {
    ctx.textAlign = "left";
    const measured = ctx.measureText(text).width;
    const drawW = maxW ? Math.min(measured, maxW) : measured;
    const x = Math.round(centerX - drawW / 2);
    if (maxW && measured > maxW) {
      ctx.fillText(text, x, y, maxW);
    } else {
      ctx.fillText(text, x, y);
    }
  };

  const exportKeepsakePNG = async () => {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const W = 1080, H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // 1. Warm Cream-Blush Watercolor Mesh Backdrop
    const baseGrad = ctx.createLinearGradient(0, 0, W, H);
    baseGrad.addColorStop(0, "#FFFBF8");
    baseGrad.addColorStop(0.5, "#FFF3EE");
    baseGrad.addColorStop(1, "#FCECEF");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, W, H);

    const orbs = [
      [W * 0.85, H * 0.14, 460, "rgba(253, 214, 222, 0.72)"],
      [W * 0.14, H * 0.42, 420, "rgba(250, 218, 200, 0.62)"],
      [W * 0.82, H * 0.86, 440, "rgba(244, 198, 212, 0.58)"],
    ];
    orbs.forEach(([ox, oy, rad, col]) => {
      const g = ctx.createRadialGradient(ox, oy, 10, ox, oy, rad);
      g.addColorStop(0, col);
      g.addColorStop(1, "rgba(255, 249, 245, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });

    // 2. Editorial Frosted Double Frame
    ctx.save();
    ctx.shadowColor = "rgba(164, 70, 95, 0.14)";
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 18;
    drawRoundRect(ctx, 56, 56, W - 112, H - 112, 44);
    ctx.fillStyle = "rgba(255, 254, 253, 0.82)";
    ctx.fill();
    ctx.restore();

    drawRoundRect(ctx, 56, 56, W - 112, H - 112, 44);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.96)";
    ctx.lineWidth = 3;
    ctx.stroke();

    drawRoundRect(ctx, 84, 84, W - 168, H - 168, 30);
    ctx.strokeStyle = "rgba(212, 114, 140, 0.22)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3. Top Masthead
    ctx.fillStyle = "#A4465F";
    ctx.font = 'italic 500 28px "Playfair Display", Georgia, serif';
    drawCenteredText(ctx, `Keepsake Edition   ·   ${CONFIG.birthdayText}`, W / 2, 150, W - 200);

    // 4. Tilted Polaroid Photo Frame
    const item = CONFIG.gallery[keepsakePhotoIdx] || CONFIG.gallery[0];
    const photo = await loadCanvasImage(item);
    const pw = 454, ph = 568;
    const fx = W / 2, fy = 492;

    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(-0.024);

    // Polaroid card shadow & white frame
    ctx.save();
    ctx.shadowColor = "rgba(102, 62, 64, 0.24)";
    ctx.shadowBlur = 42;
    ctx.shadowOffsetY = 20;
    drawRoundRect(ctx, -pw / 2 - 22, -ph / 2 - 22, pw + 44, ph + 72, 12);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.restore();

    // Clip and draw photo with object-fit: cover + focal position
    ctx.save();
    drawRoundRect(ctx, -pw / 2, -ph / 2, pw, ph, 6);
    ctx.clip();
    if (photo) {
      const pos = parseObjPos(item.position);
      const scale = Math.max(pw / photo.naturalWidth, ph / photo.naturalHeight);
      const dw = photo.naturalWidth * scale;
      const dh = photo.naturalHeight * scale;
      const dx = -pw / 2 - (dw - pw) * pos.x;
      const dy = -ph / 2 - (dh - ph) * pos.y;
      try {
        ctx.drawImage(photo, dx, dy, dw, dh);
      } catch (_) {
        ctx.fillStyle = "#FDE2E4";
        ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      }
    } else {
      ctx.fillStyle = "#FDE2E4";
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
    }
    ctx.restore();

    // Embossed Wax Seal at Polaroid corner
    const wx = pw / 2 + 8, wy = ph / 2 + 22;
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(0.18);
    ctx.shadowColor = "rgba(138, 46, 72, 0.38)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;
    const wg = ctx.createRadialGradient(-16, -16, 4, 0, 0, 56);
    wg.addColorStop(0, "#ECA58C");
    wg.addColorStop(0.6, "#C75B78");
    wg.addColorStop(1, "#9A3B56");
    ctx.beginPath();
    ctx.arc(0, 0, 54, 0, Math.PI * 2);
    ctx.fillStyle = wg;
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 245, 248, 0.75)";
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#FFF7F9";
    ctx.font = '600 28px sans-serif';
    drawCenteredText(ctx, "♥", 0, -2);
    ctx.font = 'italic 500 17px "Playfair Display", Georgia, serif';
    drawCenteredText(ctx, "Sealed", 0, 22);
    ctx.restore();

    ctx.restore();

    // 5. Display Greeting
    ctx.fillStyle = "#A65242";
    ctx.font = 'italic 500 42px "Playfair Display", Georgia, serif';
    drawCenteredText(ctx, "Happy Birthday,", W / 2, 862, W - 220);

    ctx.fillStyle = "#C8627E";
    ctx.font = '700 64px "Mali", "Prompt", sans-serif';
    drawCenteredText(ctx, CONFIG.partnerName, W / 2, 950, W - 220);

    // 6. Days Together Milestone Pill
    const daysTxt = `${getDaysTogether().toLocaleString("en-US")} วันที่เราอยู่ด้วยกัน  ·  ตั้งแต่ ${CONFIG.anniversaryText}`;
    ctx.font = '400 23px "Prompt", sans-serif';
    const maxPillTextW = W - 270;
    const pillW = Math.min(W - 210, Math.min(ctx.measureText(daysTxt).width, maxPillTextW) + 64);
    drawRoundRect(ctx, W / 2 - pillW / 2, 982, pillW, 52, 26);
    ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
    ctx.fill();
    ctx.strokeStyle = "rgba(212, 114, 140, 0.22)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#735B56";
    drawCenteredText(ctx, daysTxt, W / 2, 1016, maxPillTextW);

    // 7. Promise Quote
    ctx.fillStyle = "#4A3531";
    ctx.font = '300 25px "Prompt", sans-serif';
    const qLines = wrapCanvasLines(ctx, `“${promiseText}”`, W - 270);
    qLines.slice(0, 2).forEach((ln, idx) => {
      drawCenteredText(ctx, ln, W / 2, 1078 + idx * 38, W - 240);
    });

    // 8. Mini Birthday Coupon Strip
    const cw = 640, ch = 88;
    const cx = W / 2 - cw / 2, cy = 1126;
    const cg = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
    cg.addColorStop(0, "rgba(255, 243, 236, 0.92)");
    cg.addColorStop(1, "rgba(253, 226, 228, 0.85)");
    drawRoundRect(ctx, cx, cy, cw, ch, 20);
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.save();
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = "rgba(186, 86, 112, 0.42)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#A4465F";
    ctx.font = '600 26px "Mali", "Prompt", sans-serif';
    drawCenteredText(ctx, `🎫  ${CONFIG.coupon.title}`, W / 2, cy + 38, cw - 48);
    ctx.fillStyle = "#735B56";
    ctx.font = '300 22px "Prompt", sans-serif';
    drawCenteredText(ctx, CONFIG.coupon.detail, W / 2, cy + 70, cw - 48);

    // 9. Footer Seal Timestamp (cleanly inside inner editorial frame)
    ctx.fillStyle = "#A65242";
    ctx.font = 'italic 400 21px "Playfair Display", Georgia, serif';
    drawCenteredText(ctx, sealedDateStr || `${sealLabel} · ${formatThaiToday()}`, W / 2, 1244, W - 240);

    const dataUrl = canvas.toDataURL("image/png");
    const blob = await new Promise((resolve) => {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob((b) => resolve(b || dataUrlToBlob(dataUrl)), "image/png");
      } else {
        resolve(dataUrlToBlob(dataUrl));
      }
    });
    return { blob, dataUrl };
  };

  const saveModal = $("#saveModal");
  const savedCardImg = $("#savedCardImg");
  const shareKeepsakeBtn = $("#shareKeepsakeBtn");
  const downloadKeepsakeLink = $("#downloadKeepsakeLink");
  let lastExportFile = null;
  let lastExportObjUrl = "";

  const isMobileEnv = () =>
    window.matchMedia("(pointer: coarse)").matches ||
    /Android|iPhone|iPad|iPod|Mobile|Line|FBAN|FBAV|Instagram/i.test(navigator.userAgent);

  shareKeepsakeBtn?.addEventListener("click", async () => {
    if (!lastExportFile || !navigator.share) return;
    try {
      await navigator.share({
        files: [lastExportFile],
        title: `Happy Birthday ${CONFIG.partnerName}`,
        text: "การ์ดที่ระลึกวันเกิดของเรา 🤍",
      });
      toast("เรียบร้อยแล้วนะ 🤍");
    } catch (err) {
      if (err && err.name !== "AbortError") {
        toast("กดค้างที่รูปด้านบนแล้วเลือก “บันทึกรูปภาพ” ได้เลยนะ 📸");
      }
    }
  });

  saveKeepsakeBtn?.addEventListener("click", async () => {
    const labelSpan = $("span:last-child", saveKeepsakeBtn);
    const orig = labelSpan?.textContent;
    saveKeepsakeBtn.disabled = true;
    if (labelSpan) labelSpan.textContent = "กำลังสร้างรูปการ์ด…";
    try {
      const { blob, dataUrl } = await exportKeepsakePNG();
      const fileName = "birthday-keepsake.png";

      if (lastExportObjUrl) {
        URL.revokeObjectURL(lastExportObjUrl);
        lastExportObjUrl = "";
      }
      if (blob) {
        lastExportObjUrl = URL.createObjectURL(blob);
        try {
          lastExportFile = new File([blob], fileName, { type: "image/png" });
        } catch (_) {
          lastExportFile = null;
        }
      } else {
        lastExportFile = null;
      }

      const canNativeShare = Boolean(
        lastExportFile &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [lastExportFile] })
      );

      if (isMobileEnv()) {
        savedCardImg.src = dataUrl;
        downloadKeepsakeLink.href = lastExportObjUrl || dataUrl;
        downloadKeepsakeLink.download = fileName;
        shareKeepsakeBtn.hidden = !canNativeShare;
        openModal(saveModal, saveKeepsakeBtn);
        fire({ particleCount: 45, spread: 75, startVelocity: 30, origin: { y: 0.5 } });
      } else {
        const a = document.createElement("a");
        a.href = lastExportObjUrl || dataUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        toast("ดาวน์โหลดการ์ดที่ระลึกเรียบร้อยแล้วนะ 📸🤍");
        fire({ particleCount: 50, spread: 75, startVelocity: 30, origin: originOf(saveKeepsakeBtn) });
      }
    } catch (_) {
      toast("สร้างรูปไม่สำเร็จ ลองแคปหน้าจอเก็บไว้แทนนะ 🤍");
    } finally {
      saveKeepsakeBtn.disabled = false;
      if (labelSpan && orig) labelSpan.textContent = orig;
    }
  });

  /* ---------- Smooth Scroll Reveal ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Lucide Icons ---------- */
  if (window.lucide) window.lucide.createIcons();
})();
