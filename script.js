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

  // เพลงประกอบจาก YouTube (เล่นวนเฉพาะท่อนฮุก)
  // * ถ้าอยากปรับจังหวะเริ่ม/จบ แก้ตัวเลขวินาทีด้านล่างได้เลย
  // * ถ้าอยากเปลี่ยนไปใช้ไฟล์ music.mp3 แทน ให้แก้ videoId เป็น ""
  youtubeMusic: {
    videoId: "I2APb8YkL_8", // Bedroom Audio - บอกรัก
    hookStart: 87.5,        // เริ่มท่อนฮุก 1:27.5 ("ให้เป็นดอกไม้ จะเข้าใจไหม")
    hookEnd: 126.5,         // จบท่อนฮุก 2:06.5 (หลังจบ "ฉันรักเธอ")
    volume: 70,             // ความดัง 0 - 100
  },

  // ไฟล์เพลงสำรอง (ใช้เมื่อไม่ได้ใส่ videoId ของ YouTube)
  musicFile: "music.mp3",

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

  /* ---------- Background Music (YouTube Chorus Loop + Volume + MP3 Fallback) ---------- */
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
  let musicMissing = false;
  let isPlaying = false;
  let wantPlay = false;
  let ytPlayer = null;
  let ytReady = false;
  let hookTimer = null;
  let seekLock = 0;
  let currentVol = Math.min(100, Math.max(0, Number(ytCfg?.volume ?? 70)));
  let lastNonZeroVol = currentVol > 0 ? currentVol : 70;
  let ytMuted = false;
  let draggingSlider = false;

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
    } else if (!useYT) {
      audio.muted = v === 0;
      audio.volume = v / 100;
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
    musicBtn.setAttribute("aria-label", playing ? "หยุดเพลง" : "เปิดเพลง");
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
    audio.src = CONFIG.musicFile;
    audio.addEventListener("error", markMissing);
    audio.addEventListener("play", () => setMusicUI(true));
    audio.addEventListener("pause", () => setMusicUI(false));
  }

  const playMusic = (fromHookStart = false) => {
    if (musicMissing) return Promise.resolve(false);
    wantPlay = true;
    if (useYT) {
      if (ytReady && ytPlayer) {
        const hStart = Number(ytCfg.hookStart) || 0;
        const hEnd = Number(ytCfg.hookEnd) || 0;
        const st = typeof ytPlayer.getPlayerState === "function" ? ytPlayer.getPlayerState() : -1;
        const cur = ytPlayer.getCurrentTime ? ytPlayer.getCurrentTime() : 0;
        syncPlayerVolume(currentVol, currentVol > 0);
        if (st !== -1 && (fromHookStart || cur < hStart - 0.5 || (hEnd > hStart && cur >= hEnd - 0.5))) {
          seekLock = Date.now() + 1200;
          ytPlayer.seekTo(hStart, true);
        }
        ytPlayer.playVideo();
      }
      return Promise.resolve(true);
    }
    applyVolume(currentVol);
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
    } else {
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
  const tick = () => {
    let diff = Math.max(0, Date.now() - start.getTime());
    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    cDays.textContent = d.toLocaleString("en-US");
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
