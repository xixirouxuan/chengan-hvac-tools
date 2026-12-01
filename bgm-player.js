/**
 * ============================================================================
 * 呈安工程｜空調機電數位工具箱 — 輕快背景音樂播放器（純前端離線 Web Audio 引擎）
 * ============================================================================
 * 功能特色：
 * 1. 內建 4 首原創輕快無版權背景樂曲（Web Audio API 即時合成：暖色電鋼琴 Rhodes、
 *    木琴／拇指琴、尼龍吉他、低音與柔和沙鈴節奏＋空間殘響），100% 離線可用。
 * 2. 支援匯入使用者本機音訊檔（MP3 / WAV / M4A / OGG），純瀏覽器本機播放不上傳。
 * 3. 完整支援工具箱主頁 + 工具工作區連續播放不中斷；獨立開啟子工具頁時自動顯示右下角迷你膠囊。
 * 4. 遵循 Modern Web Guidance（slider / viewport-aware-dropdowns / accessibility）。
 * ============================================================================
 */
(() => {
  if (window.ChenganBGM) return;

  // 若目前頁面是被包在入口主頁的內嵌工具工作區 iframe 中，由外層主頁統一播放與控制，
  // 避免子頁面重複掛載播放器或產生雙重音源。
  const IS_EMBEDDED_IN_WORKSPACE = (() => {
    try {
      return window.self !== window.top && Boolean(window.parent?.ChenganBGM);
    } catch {
      return false;
    }
  })();

  if (IS_EMBEDDED_IN_WORKSPACE) {
    window.ChenganBGM = window.parent.ChenganBGM;
    return;
  }

  const STORAGE_KEY = "chengan_bgm_prefs_v1";

  /* --------------------------------------------------------------------------
   * 1. 樂曲資料庫（4 首 8 小節輕快明亮循環樂曲，每小節 16 步進 = 128 步進）
   * -------------------------------------------------------------------------- */
  const TRACKS = [
    {
      id: "sunny-bossa",
      name: "晴空工務所",
      mood: "輕快波薩電鋼琴",
      bpm: 108,
      swing: 0.06,
      style: "bossa",
      leadVoice: "marimba",
      bars: [
        { bass: 48, chord: [60, 64, 67, 71], melody: { 0: 76, 3: 79, 6: 76, 8: 74, 10: 72, 14: 74 } },
        { bass: 45, chord: [60, 64, 67, 69], melody: { 0: 76, 4: 79, 6: 81, 10: 79, 12: 76 } },
        { bass: 50, chord: [60, 64, 65, 69], melody: { 0: 77, 3: 76, 6: 74, 10: 72, 12: 74, 14: 76 } },
        { bass: 43, chord: [59, 64, 65, 69], melody: { 0: 79, 4: 76, 6: 74, 10: 71, 14: 74 } },
        { bass: 52, chord: [59, 62, 67, 71], melody: { 0: 76, 3: 79, 6: 83, 10: 79, 12: 76 } },
        { bass: 45, chord: [61, 64, 67, 69], melody: { 0: 79, 3: 81, 6: 79, 8: 76, 10: 73, 14: 76 } },
        { bass: 50, chord: [60, 64, 65, 69], melody: { 0: 77, 4: 81, 6: 79, 10: 76, 12: 74 } },
        { bass: 43, chord: [59, 62, 65, 69], melody: { 0: 74, 3: 76, 6: 79, 10: 76, 12: 74, 14: 72 } }
      ]
    },
    {
      id: "breezy-cafe",
      name: "微風咖啡館",
      mood: "清新吉他與電鋼琴",
      bpm: 98,
      swing: 0.08,
      style: "acoustic",
      leadVoice: "kalimba",
      bars: [
        { bass: 41, chord: [57, 60, 64, 69], melody: { 0: 77, 4: 76, 6: 72, 10: 74, 12: 77 } },
        { bass: 50, chord: [57, 60, 64, 65], melody: { 0: 81, 3: 79, 6: 77, 10: 76, 14: 72 } },
        { bass: 43, chord: [58, 62, 65, 69], melody: { 0: 74, 4: 77, 6: 79, 10: 77, 12: 74 } },
        { bass: 48, chord: [58, 62, 64, 67], melody: { 0: 76, 3: 79, 6: 76, 10: 74, 14: 72 } },
        { bass: 45, chord: [57, 60, 64, 67], melody: { 0: 76, 4: 79, 6: 81, 10: 79, 12: 76 } },
        { bass: 50, chord: [57, 60, 65, 69], melody: { 0: 77, 3: 76, 6: 74, 10: 72, 14: 74 } },
        { bass: 46, chord: [58, 62, 65, 69], melody: { 0: 77, 4: 81, 6: 79, 10: 77, 12: 74 } },
        { bass: 48, chord: [58, 64, 67, 69], melody: { 0: 79, 3: 77, 6: 76, 10: 74, 14: 72 } }
      ]
    },
    {
      id: "morning-groove",
      name: "晨光節拍",
      mood: "活力城市輕律動",
      bpm: 116,
      swing: 0.04,
      style: "groove",
      leadVoice: "marimba",
      bars: [
        { bass: 43, chord: [59, 62, 66, 71], melody: { 0: 79, 2: 81, 4: 83, 8: 79, 10: 78, 14: 74 } },
        { bass: 47, chord: [59, 62, 66, 69], melody: { 0: 78, 4: 79, 6: 81, 10: 79, 12: 76 } },
        { bass: 48, chord: [59, 62, 64, 67], melody: { 0: 79, 3: 83, 6: 81, 10: 79, 12: 76, 14: 74 } },
        { bass: 50, chord: [60, 64, 66, 69], melody: { 0: 78, 4: 81, 6: 79, 10: 78, 14: 76 } },
        { bass: 40, chord: [59, 62, 66, 67], melody: { 0: 79, 3: 81, 6: 83, 10: 86, 12: 83 } },
        { bass: 47, chord: [59, 62, 66, 69], melody: { 0: 81, 4: 79, 6: 78, 10: 76, 14: 74 } },
        { bass: 45, chord: [59, 60, 64, 67], melody: { 0: 76, 3: 79, 6: 81, 10: 79, 12: 76 } },
        { bass: 50, chord: [60, 62, 66, 69], melody: { 0: 78, 2: 79, 6: 81, 10: 78, 14: 74 } }
      ]
    },
    {
      id: "cool-kalimba",
      name: "涼風拇指琴",
      mood: "清透專注工作音",
      bpm: 92,
      swing: 0.03,
      style: "kalimba",
      leadVoice: "kalimba",
      bars: [
        { bass: 50, chord: [61, 64, 66, 69], melody: { 0: 78, 2: 81, 4: 85, 8: 81, 10: 78, 12: 76 } },
        { bass: 47, chord: [61, 62, 66, 69], melody: { 0: 74, 2: 78, 4: 81, 8: 78, 10: 76, 14: 74 } },
        { bass: 43, chord: [59, 62, 66, 69], melody: { 0: 78, 2: 79, 4: 83, 8: 81, 10: 78, 12: 74 } },
        { bass: 45, chord: [61, 64, 66, 67], melody: { 0: 76, 2: 79, 4: 81, 8: 79, 10: 76, 14: 73 } },
        { bass: 42, chord: [61, 64, 66, 69], melody: { 0: 78, 2: 81, 4: 85, 8: 83, 10: 81, 12: 78 } },
        { bass: 47, chord: [59, 62, 66, 69], melody: { 0: 78, 2: 81, 4: 83, 8: 81, 10: 78, 14: 76 } },
        { bass: 40, chord: [59, 62, 66, 67], melody: { 0: 76, 2: 79, 4: 83, 8: 81, 10: 79, 12: 76 } },
        { bass: 45, chord: [59, 62, 64, 67], melody: { 0: 76, 4: 78, 6: 81, 10: 78, 14: 76 } }
      ]
    }
  ];

  /* --------------------------------------------------------------------------
   * 2. 狀態管理與 LocalStorage 偏好讀取
   * -------------------------------------------------------------------------- */
  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return typeof parsed === "object" && parsed ? parsed : {};
    } catch {
      return {};
    }
  }

  const savedPrefs = loadPrefs();
  const initialTrackValid = TRACKS.some((t) => t.id === savedPrefs.trackId);

  const state = {
    isPlaying: false,
    userPaused: Boolean(savedPrefs.userPaused),
    trackId: initialTrackValid ? savedPrefs.trackId : TRACKS[0].id,
    volume: typeof savedPrefs.volume === "number" ? Math.min(1, Math.max(0, savedPrefs.volume)) : 0.45,
    muted: Boolean(savedPrefs.muted),
    customTrackName: "",
    customAudioUrl: ""
  };

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          trackId: state.trackId === "custom" ? TRACKS[0].id : state.trackId,
          volume: state.volume,
          muted: state.muted,
          userPaused: state.userPaused
        })
      );
    } catch {}
  }

  const listeners = new Set();
  function notify(announcement = "") {
    for (const fn of listeners) {
      try {
        fn({ ...state }, announcement);
      } catch {}
    }
  }

  /* --------------------------------------------------------------------------
   * 3. Web Audio API 溫潤合聲引擎
   * -------------------------------------------------------------------------- */
  let audioCtx = null;
  let masterGain = null;
  let dryBus = null;
  let wetBus = null;
  let noiseBuffer = null;
  let schedulerTimer = null;
  let nextStepTime = 0;
  let currentStep = 0;
  let loopCycle = 0;

  // 自訂本機音訊播放器（僅使用使用者匯入之本機檔案）
  const customAudio = new Audio();
  customAudio.loop = true;
  customAudio.preload = "auto";

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function createRoomImpulse(ctx, seconds = 1.25, decay = 2.6) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        const white = Math.random() * 2 - 1;
        // 溫和一階低通濾波，讓殘響溫暖不刺耳
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env * 0.6;
      }
    }
    return impulse;
  }

  function createNoiseBuffer(ctx) {
    const length = Math.floor(ctx.sampleRate * 0.5);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtx = new AudioCtx();

      // 主輸出動態壓縮器（確保音量平順不突兀）
      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.18;

      // 主音色柔化低通濾波器
      const masterTone = audioCtx.createBiquadFilter();
      masterTone.type = "lowpass";
      masterTone.frequency.value = 6400;
      masterTone.Q.value = 0.5;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;

      dryBus = audioCtx.createGain();
      dryBus.gain.value = 0.84;

      // 輕量空間殘響（ConvolverNode）
      const convolver = audioCtx.createConvolver();
      convolver.buffer = createRoomImpulse(audioCtx, 1.25, 2.7);
      wetBus = audioCtx.createGain();
      wetBus.gain.value = 0.24;

      dryBus.connect(masterTone);
      wetBus.connect(convolver);
      convolver.connect(masterTone);
      masterTone.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      noiseBuffer = createNoiseBuffer(audioCtx);

      // 行動裝置縮放、旋轉或短暫切換視窗可能使 AudioContext 進入 suspended / interrupted，自動喚醒續播
      audioCtx.addEventListener("statechange", () => {
        if (state.isPlaying && !state.userPaused && audioCtx && audioCtx.state !== "running") {
          audioCtx.resume().then(() => {
            if (state.isPlaying && state.trackId !== "custom") {
              nextStepTime = audioCtx.currentTime + 0.05;
              syncOutputVolume(0.12);
            }
          }).catch(() => {});
        }
      });
    }
    return audioCtx;
  }

  function getEffectiveGain() {
    if (state.muted || state.volume <= 0.001) return 0.0001;
    // 指數曲線讓低音量段調整更細緻自然
    return Math.max(0.0001, Math.pow(state.volume, 1.45) * 0.72);
  }

  function syncOutputVolume(rampSeconds = 0.08) {
    const customVol = state.muted ? 0 : state.volume;
    customAudio.volume = Math.min(1, Math.max(0, customVol));

    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      const target = state.isPlaying && state.trackId !== "custom" ? getEffectiveGain() : 0.0001;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(target, now + rampSeconds);
    }
  }

  /* --- 樂器發聲器 --- */

  // 溫暖電鋼琴（Rhodes 風格）
  function playRhodes(freq, time, duration, velocity = 0.18) {
    if (!audioCtx) return;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const tine = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    const tineEnv = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, time);
    osc2.detune.setValueAtTime(3.5, time);

    tine.type = "sine";
    tine.frequency.setValueAtTime(freq * 3, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(3400, freq * 6.5), time);
    filter.frequency.exponentialRampToValueAtTime(Math.max(550, freq * 2.1), time + duration);

    const osc2Gain = audioCtx.createGain();
    osc2Gain.gain.value = 0.16;

    tineEnv.gain.setValueAtTime(0.0001, time);
    tineEnv.gain.linearRampToValueAtTime(velocity * 0.14, time + 0.006);
    tineEnv.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(velocity, time + 0.014);
    env.gain.exponentialRampToValueAtTime(velocity * 0.45, time + duration * 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.18);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    tine.connect(tineEnv);
    tineEnv.connect(filter);

    filter.connect(env);
    env.connect(dryBus);
    env.connect(wetBus);

    osc1.start(time);
    osc2.start(time);
    tine.start(time);

    const stopAt = time + duration + 0.22;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    tine.stop(stopAt);
  }

  // 清脆木琴 / 拇指琴主旋律
  function playLeadPluck(freq, time, duration, velocity = 0.17, kind = "marimba") {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const overtoneGain = audioCtx.createGain();
    const env = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = kind === "kalimba" ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, time);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * (kind === "kalimba" ? 2.98 : 4), time);

    overtoneGain.gain.setValueAtTime(0.0001, time);
    overtoneGain.gain.linearRampToValueAtTime(velocity * (kind === "kalimba" ? 0.22 : 0.14), time + 0.004);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, time + (kind === "kalimba" ? 0.14 : 0.065));

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(kind === "kalimba" ? 4200 : 3200, time);
    filter.frequency.exponentialRampToValueAtTime(1100, time + duration);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(velocity, time + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(dryBus);
    env.connect(wetBus);

    osc.start(time);
    overtone.start(time);
    const stopAt = time + duration + 0.05;
    osc.stop(stopAt);
    overtone.stop(stopAt);
  }

  // 尼龍木吉他分解撥弦
  function playGuitarPluck(freq, time, duration, velocity = 0.14) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, time);

    filter.type = "lowpass";
    filter.Q.value = 1.1;
    filter.frequency.setValueAtTime(2100, time);
    filter.frequency.exponentialRampToValueAtTime(460, time + Math.min(0.28, duration));

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(velocity, time + 0.007);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(dryBus);
    env.connect(wetBus);

    osc.start(time);
    osc.stop(time + duration + 0.04);
  }

  // 溫潤圓滑低音 Bass
  function playBass(freq, time, duration, velocity = 0.28) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const sub = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();
    const subGain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);

    sub.type = "sine";
    sub.frequency.setValueAtTime(freq, time);
    subGain.gain.value = 0.7;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, time);
    filter.frequency.exponentialRampToValueAtTime(190, time + duration);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(velocity, time + 0.015);
    env.gain.exponentialRampToValueAtTime(velocity * 0.55, time + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.05);

    osc.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(env);
    env.connect(dryBus);

    osc.start(time);
    sub.start(time);
    osc.stop(time + duration + 0.08);
    sub.stop(time + duration + 0.08);
  }

  // 柔和輕拍低音鼓
  function playKick(time, velocity = 0.24) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(112, time);
    osc.frequency.exponentialRampToValueAtTime(46, time + 0.075);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(velocity, time + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);

    osc.connect(env);
    env.connect(dryBus);
    osc.start(time);
    osc.stop(time + 0.18);
  }

  // 輕盈木質邊擊（Bossa Rim）
  function playRim(time, velocity = 0.085) {
    if (!audioCtx || !noiseBuffer) return;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1450, time);
    filter.Q.value = 6.5;

    const env = audioCtx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(velocity, time + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.038);

    src.connect(filter);
    filter.connect(env);
    env.connect(dryBus);
    env.connect(wetBus);

    src.start(time);
    src.stop(time + 0.045);
  }

  // 輕柔沙鈴（Brushed Shaker）
  function playShaker(time, velocity = 0.036) {
    if (!audioCtx || !noiseBuffer) return;
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(6800, time);

    const env = audioCtx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(velocity, time + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);

    src.connect(filter);
    filter.connect(env);
    env.connect(dryBus);

    src.start(time);
    src.stop(time + 0.055);
  }

  function getActiveTrack() {
    return TRACKS.find((t) => t.id === state.trackId) ?? TRACKS[0];
  }

  // 依曲風與步進排程單一 16 分音符
  function scheduleStep(stepIndex, time) {
    const track = getActiveTrack();
    const barIndex = Math.floor(stepIndex / 16) % track.bars.length;
    const beatStep = stepIndex % 16;
    const bar = track.bars[barIndex];
    const stepDur = 60 / track.bpm / 4;

    // 輕微人性化力度變化，避免聽起來過於機械
    const human = 0.92 + Math.random() * 0.14;
    // 偶數 16 分反拍微幅搖擺
    const swingOffset = beatStep % 2 === 1 ? stepDur * track.swing : 0;
    const t = time + swingOffset;

    if (track.style === "bossa") {
      // Bossa 電鋼琴切分和弦
      if (beatStep === 0 || beatStep === 3 || beatStep === 6 || beatStep === 10 || beatStep === 12) {
        const dur = beatStep === 6 || beatStep === 12 ? stepDur * 3.2 : stepDur * 2.1;
        bar.chord.forEach((midi, idx) => {
          playRhodes(midiToFreq(midi), t + idx * 0.011, dur, 0.085 * human);
        });
      }
      // Bossa 貝斯
      if (beatStep === 0 || beatStep === 6 || beatStep === 8 || beatStep === 14) {
        const bassNote = beatStep === 8 || beatStep === 14 ? bar.bass + 7 : bar.bass;
        playBass(midiToFreq(bassNote), t, stepDur * 2.2, 0.25 * human);
      }
      // 柔和打擊
      if (beatStep === 0 || beatStep === 6 || beatStep === 8 || beatStep === 14) {
        playKick(t, beatStep === 0 ? 0.22 : 0.15);
      }
      if (beatStep === 3 || beatStep === 6 || beatStep === 10 || beatStep === 12) {
        playRim(t, 0.075 * human);
      }
      if (beatStep % 2 === 0) {
        playShaker(t, (beatStep % 4 === 0 ? 0.032 : 0.022) * human);
      }
    } else if (track.style === "acoustic") {
      // 柔和電鋼琴墊底和弦
      if (beatStep === 0 || beatStep === 8) {
        bar.chord.forEach((midi, idx) => {
          playRhodes(midiToFreq(midi), t + idx * 0.014, stepDur * 6.5, 0.068 * human);
        });
      }
      // 溫暖吉他分解撥弦
      if (beatStep % 2 === 0) {
        const arpIdx = (beatStep / 2) % bar.chord.length;
        playGuitarPluck(midiToFreq(bar.chord[arpIdx]), t, stepDur * 2.6, 0.095 * human);
      }
      if (beatStep === 0 || beatStep === 10) {
        playBass(midiToFreq(bar.bass), t, stepDur * 4.2, 0.24 * human);
      }
      if (beatStep === 0 || beatStep === 10) {
        playKick(t, 0.19);
      }
      if (beatStep === 4 || beatStep === 12) {
        playRim(t, 0.068 * human);
      }
      if (beatStep % 2 === 0) {
        playShaker(t, (beatStep % 4 === 2 ? 0.03 : 0.018) * human);
      }
    } else if (track.style === "groove") {
      // City-Pop 輕快切分電鋼琴
      if (beatStep === 0 || beatStep === 6 || beatStep === 10 || beatStep === 14) {
        bar.chord.forEach((midi, idx) => {
          playRhodes(midiToFreq(midi), t + idx * 0.008, stepDur * 2.4, 0.088 * human);
        });
      }
      // 跳躍八度低音線
      if (beatStep === 0 || beatStep === 4 || beatStep === 6 || beatStep === 10 || beatStep === 12) {
        const octaveLift = beatStep === 6 || beatStep === 12 ? 12 : 0;
        playBass(midiToFreq(bar.bass + octaveLift), t, stepDur * 1.8, 0.24 * human);
      }
      if (beatStep === 0 || beatStep === 8 || beatStep === 10) {
        playKick(t, beatStep === 10 ? 0.14 : 0.22);
      }
      if (beatStep === 4 || beatStep === 12) {
        playRim(t, 0.085 * human);
      }
      if (beatStep % 2 === 0) {
        playShaker(t, (beatStep % 4 === 2 ? 0.038 : 0.02) * human);
      }
    } else if (track.style === "kalimba") {
      // 柔和電鋼琴和弦長音
      if (beatStep === 0) {
        bar.chord.forEach((midi, idx) => {
          playRhodes(midiToFreq(midi), t + idx * 0.018, stepDur * 12, 0.064 * human);
        });
      }
      // 輕透拇指琴琶音伴奏
      if (beatStep % 4 === 2) {
        const note = bar.chord[(beatStep / 2) % bar.chord.length] + 12;
        playLeadPluck(midiToFreq(note), t, stepDur * 3.5, 0.075 * human, "kalimba");
      }
      if (beatStep === 0 || beatStep === 8) {
        playBass(midiToFreq(bar.bass), t, stepDur * 6, 0.2 * human);
      }
      if (beatStep === 0) {
        playKick(t, 0.14);
      }
      if (beatStep % 4 === 2) {
        playShaker(t, 0.022 * human);
      }
    }

    // 主旋律（每輪循環略有高八度／休止呼吸變化，久聽不膩）
    const melodyMidi = bar.melody[beatStep];
    if (typeof melodyMidi === "number") {
      // 第 2 輪偶爾溫和省略少許過渡音增加空間感
      const skipOrnament = loopCycle % 2 === 1 && (beatStep === 3 || beatStep === 14) && barIndex % 2 === 0;
      if (!skipOrnament) {
        const vel = (beatStep === 0 ? 0.155 : 0.125) * human;
        playLeadPluck(midiToFreq(melodyMidi), t, stepDur * 3.1, vel, track.leadVoice);
      }
    }
  }

  function runScheduler() {
    if (!audioCtx || !state.isPlaying || state.trackId === "custom") return;
    if (audioCtx.state !== "running") return;
    const lookahead = 0.13;
    const track = getActiveTrack();
    const stepDur = 60 / track.bpm / 4;

    // 行動裝置縮放或背景節流後若排程時間落後過多，直接重對齊避免爆音或卡死
    if (nextStepTime < audioCtx.currentTime - 0.25) {
      nextStepTime = audioCtx.currentTime + 0.05;
    }

    while (nextStepTime < audioCtx.currentTime + lookahead) {
      scheduleStep(currentStep, nextStepTime);
      nextStepTime += stepDur;
      currentStep = (currentStep + 1) % (track.bars.length * 16);
      if (currentStep === 0) {
        loopCycle += 1;
      }
    }
  }

  function startSynth() {
    const ctx = ensureAudioContext();
    if (!ctx) return false;
    if (ctx.state !== "running") {
      ctx.resume().catch(() => {});
    }
    stopSchedulerOnly();
    nextStepTime = ctx.currentTime + 0.05;
    schedulerTimer = window.setInterval(runScheduler, 25);
    syncOutputVolume(0.24);
    return true;
  }

  function stopSchedulerOnly() {
    if (schedulerTimer !== null) {
      window.clearInterval(schedulerTimer);
      schedulerTimer = null;
    }
  }

  /* --------------------------------------------------------------------------
   * 3.5 自動播放解鎖與行動裝置防中斷恢復機制
   * -------------------------------------------------------------------------- */
  let unlockArmed = false;

  function disarmAutoplayUnlock() {
    if (!unlockArmed) return;
    unlockArmed = false;
    window.removeEventListener("pointerdown", onFirstGestureUnlock, true);
    window.removeEventListener("touchstart", onFirstGestureUnlock, true);
    window.removeEventListener("keydown", onFirstGestureUnlock, true);
    window.removeEventListener("click", onFirstGestureUnlock, true);
  }

  function onFirstGestureUnlock(e) {
    // 若使用者第一個動作就是點擊暫停／播放鍵，交由該按鈕自行處理
    if (e?.target?.closest?.("[data-bgm-play-toggle]")) {
      disarmAutoplayUnlock();
      return;
    }
    if (state.userPaused) {
      disarmAutoplayUnlock();
      return;
    }
    const ctx = ensureAudioContext();
    if (ctx && ctx.state !== "running") {
      ctx.resume().then(() => {
        if (ctx.state === "running" && !state.userPaused) {
          disarmAutoplayUnlock();
          state.isPlaying = true;
          startSynth();
          notify(`開始播放：${getActiveTrack().name}`);
        }
      }).catch(() => {});
    } else if (ctx && ctx.state === "running") {
      disarmAutoplayUnlock();
      if (!state.isPlaying) {
        state.isPlaying = true;
        startSynth();
        notify();
      }
    }
  }

  function armAutoplayUnlock() {
    if (unlockArmed || state.userPaused) return;
    unlockArmed = true;
    window.addEventListener("pointerdown", onFirstGestureUnlock, { capture: true, passive: true });
    window.addEventListener("touchstart", onFirstGestureUnlock, { capture: true, passive: true });
    window.addEventListener("keydown", onFirstGestureUnlock, { capture: true, passive: true });
    window.addEventListener("click", onFirstGestureUnlock, { capture: true, passive: true });
  }

  function ensurePlaying() {
    if (state.userPaused) return;
    if (state.trackId === "custom" && state.customAudioUrl) {
      if (state.isPlaying && customAudio.paused) {
        customAudio.play().catch(() => {});
      }
      return;
    }
    if (!state.isPlaying) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    if (ctx.state !== "running") {
      ctx.resume().then(() => {
        if (ctx.state === "running" && state.isPlaying && !state.userPaused) {
          nextStepTime = ctx.currentTime + 0.05;
          if (schedulerTimer === null) {
            schedulerTimer = window.setInterval(runScheduler, 25);
          }
          syncOutputVolume(0.14);
        }
      }).catch(() => {
        armAutoplayUnlock();
      });
    } else if (schedulerTimer === null) {
      nextStepTime = ctx.currentTime + 0.05;
      schedulerTimer = window.setInterval(runScheduler, 25);
      syncOutputVolume(0.14);
    }
  }

  // 監聽頁面顯示、焦點、視窗／行動版縮放事件，確保放大畫面或切回分頁時音樂不中斷
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") ensurePlaying();
  });
  window.addEventListener("pageshow", ensurePlaying);
  window.addEventListener("focus", ensurePlaying);
  window.addEventListener("resize", ensurePlaying, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", ensurePlaying, { passive: true });
  }

  /* --------------------------------------------------------------------------
   * 4. 公開播放控制 API
   * -------------------------------------------------------------------------- */
  async function play({ isAuto = false } = {}) {
    if (!isAuto) {
      state.userPaused = false;
      savePrefs();
    }

    if (state.trackId === "custom" && state.customAudioUrl) {
      stopSchedulerOnly();
      state.isPlaying = true;
      syncOutputVolume(0.08);
      try {
        await customAudio.play();
      } catch {
        state.isPlaying = false;
        if (!isAuto) notify("瀏覽器阻擋自動播放，請再點一次播放鍵");
        return;
      }
      notify(`正在播放本機音樂：${state.customTrackName}`);
      return;
    }

    customAudio.pause();
    const ctx = ensureAudioContext();
    if (!ctx) {
      state.isPlaying = false;
      if (!isAuto) notify("目前瀏覽器不支援 Web Audio 音訊合成");
      return;
    }

    if (isAuto) {
      // 嘗試靜默啟動自動播放；若瀏覽器阻擋（仍處於 suspended），掛載首次觸碰自動解鎖
      try {
        await ctx.resume();
      } catch {}
      if (ctx.state === "running") {
        disarmAutoplayUnlock();
        state.isPlaying = true;
        startSynth();
        notify();
      } else {
        state.isPlaying = false;
        armAutoplayUnlock();
        notify();
      }
      return;
    }

    disarmAutoplayUnlock();
    state.isPlaying = true;
    startSynth();
    const track = getActiveTrack();
    notify(`開始播放：${track.name}`);
  }

  function pause() {
    state.isPlaying = false;
    state.userPaused = true;
    disarmAutoplayUnlock();
    savePrefs();
    customAudio.pause();
    stopSchedulerOnly();
    syncOutputVolume(0.14);
    notify("已暫停背景音樂");
  }

  function togglePlay() {
    if (state.isPlaying) {
      pause();
    } else {
      play();
    }
  }

  function selectTrack(trackId) {
    if (trackId === "custom") {
      if (!state.customAudioUrl) return;
      state.trackId = "custom";
      state.userPaused = false;
      savePrefs();
      stopSchedulerOnly();
      syncOutputVolume(0.1);
      if (state.isPlaying) {
        customAudio.play().catch(() => {});
      } else {
        play();
      }
      notify(`已切換至本機音樂：${state.customTrackName}`);
      return;
    }

    const found = TRACKS.find((t) => t.id === trackId);
    if (!found) return;
    state.trackId = found.id;
    state.userPaused = false;
    currentStep = 0;
    loopCycle = 0;
    customAudio.pause();
    savePrefs();
    if (state.isPlaying) {
      startSynth();
      notify(`已切換樂曲：${found.name}`);
    } else {
      play();
    }
  }

  function nextTrack() {
    const idx = TRACKS.findIndex((t) => t.id === state.trackId);
    const next = TRACKS[(idx + 1) % TRACKS.length];
    selectTrack(next.id);
  }

  function setVolume(vol) {
    const clamped = Math.min(1, Math.max(0, Number(vol)));
    state.volume = Number.isFinite(clamped) ? clamped : 0.45;
    if (state.volume > 0 && state.muted) {
      state.muted = false;
    }
    savePrefs();
    syncOutputVolume(0.05);
    notify();
  }

  function toggleMute() {
    state.muted = !state.muted;
    savePrefs();
    syncOutputVolume(0.06);
    notify(state.muted ? "背景音樂已靜音" : "已取消靜音");
  }

  function loadCustomFile(file) {
    if (!file) return;
    if (state.customAudioUrl) {
      URL.revokeObjectURL(state.customAudioUrl);
    }
    state.customAudioUrl = URL.createObjectURL(file);
    state.customTrackName = file.name.replace(/\.[^.]+$/, "");
    customAudio.src = state.customAudioUrl;
    customAudio.currentTime = 0;
    selectTrack("custom");
  }

  function getCurrentTrackDisplay() {
    if (state.trackId === "custom" && state.customTrackName) {
      return { name: state.customTrackName, mood: "本機自訂音訊" };
    }
    const t = getActiveTrack();
    return { name: t.name, mood: t.mood };
  }

  const api = {
    TRACKS,
    play,
    pause,
    togglePlay,
    ensurePlaying,
    selectTrack,
    nextTrack,
    setVolume,
    toggleMute,
    loadCustomFile,
    getCurrentTrackDisplay,
    getState: () => ({ ...state }),
    onStateChange: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };
  window.ChenganBGM = api;

  /* --------------------------------------------------------------------------
   * 5. Popover Polyfill 條件載入（Modern Web Guidance: viewport-aware-dropdowns）
   *    僅在原生不支援 popover 屬性時才載入，絕不無條件載入。
   * -------------------------------------------------------------------------- */
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    const polyfillScript = document.createElement("script");
    polyfillScript.type = "module";
    polyfillScript.src = "https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js";
    document.head.appendChild(polyfillScript);
  }

  /* --------------------------------------------------------------------------
   * 6. 樣式注入（獨立子頁與主頁皆可直接使用，支援深淺色主題與 slider/popover 規範）
   * -------------------------------------------------------------------------- */
  function injectStyles() {
    if (document.getElementById("chengan-bgm-styles")) return;
    const style = document.createElement("style");
    style.id = "chengan-bgm-styles";
    style.textContent = `
      /* --------------------------------------------------------------------
         BGM 播放器共用樣式（Modern Web Guidance: slider + viewport-aware-dropdowns）
         使用原生 popovertarget 隱式錨點關聯，支援多個觸發按鈕自動定位
         -------------------------------------------------------------------- */

      /* 舊瀏覽器在 polyfill 載入前先隱藏 popover */
      @supports not selector(:popover-open) {
        [popover].bgm-panel:not(.\\:popover-open) {
          display: none;
        }
      }

      [popover].bgm-panel {
        width: min(calc(100vw - 1.5rem), 21.5rem);
        padding: 1rem;
        border-radius: 1rem;
        color: var(--ink, #f1f5f9);
        background-color: var(--surface, var(--card, #1e293b));
        border: 1px solid var(--border-strong, var(--border, rgba(148, 163, 184, 0.35)));
        box-shadow: 0 18px 44px rgba(2, 6, 23, 0.42);
        font-family: var(--font-sans, "Noto Sans TC", system-ui, sans-serif);
      }

      [popover].bgm-panel:is(:popover-open, .\\:popover-open) {
        display: flex;
        flex-direction: column;
        gap: 0.875rem;
      }

      /* 僅在支援 CSS Anchor Positioning 時重置 inset/margin，避免舊瀏覽器定位在 (0,0) */
      @supports (position-area: block-end) {
        [popover].bgm-panel {
          inset: auto;
          margin: 0.5rem 0;
          position-area: block-end span-inline-start;
          position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
        }
      }

      /* 不支援 position-area 時的穩健退回（固定在右下角或底部抽屜，不擋主內容） */
      @supports not (position-area: block-end) {
        [popover].bgm-panel {
          position: fixed;
          inset: auto 0.75rem 4.5rem auto;
          margin: 0;
        }
      }

      .bgm-track-btn {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.625rem;
        width: 100%;
        padding: 0.55rem 0.75rem;
        border-radius: 0.75rem;
        text-align: left;
        cursor: pointer;
        border: 1px solid var(--border, rgba(148, 163, 184, 0.25));
        background-color: var(--surface-subtle, var(--subtle, rgba(15, 23, 42, 0.35)));
        color: var(--ink, #f1f5f9);
        font-size: 0.8125rem;
      }

      @media (hover: hover) {
        .bgm-track-btn:hover {
          border-color: var(--accent, #38bdf8);
        }
      }

      .bgm-track-btn[aria-pressed="true"] {
        background-color: var(--accent-soft, rgba(56, 189, 248, 0.16));
        border-color: var(--accent, #38bdf8);
      }

      .bgm-track-btn:focus-visible,
      .bgm-icon-btn:focus-visible,
      .bgm-float-pill button:focus-visible {
        outline: 2px solid var(--accent, #38bdf8);
        outline-offset: 2px;
      }

      .bgm-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 2.25rem;
        min-block-size: 2.25rem;
        border-radius: 0.65rem;
        border: 1px solid var(--border, rgba(148, 163, 184, 0.28));
        background-color: var(--surface-subtle, var(--subtle, rgba(15, 23, 42, 0.35)));
        color: var(--ink, #f1f5f9);
        cursor: pointer;
      }

      .bgm-icon-btn[aria-pressed="true"] {
        background-color: var(--accent, #38bdf8);
        color: var(--accent-ink, #082032);
        border-color: var(--accent, #38bdf8);
      }

      /* --------------------------------------------------------------------
         原生音量滑桿（Modern Web Guidance: slider）
         WebKit 與 Firefox 偽元素獨立宣告，避免瀏覽器捨棄整段規則
         -------------------------------------------------------------------- */
      input[type="range"].bgm-slider {
        --slider-track-size: 0.45rem;
        --slider-thumb-size: 1.15rem;
        --slider-track-radius: 999px;
        --slider-thumb-radius: 50%;
        --slider-track-color: var(--border, #64748b);
        --slider-fill-color: var(--accent, #38bdf8);
        --slider-thumb-color: var(--accent, #38bdf8);
        --slider-direction: to right;
        --attr-min: attr(min type(<number>), 0);
        --attr-max: attr(max type(<number>), 100);
        --control-value: attr(value type(<number>), 45);
        --slider-progress: calc(
          progress(var(--control-value), var(--attr-min), var(--attr-max)) * 100%
        );

        appearance: none;
        inline-size: 100%;
        block-size: 2.25rem;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        cursor: pointer;
      }

      input[type="range"].bgm-slider:dir(rtl) {
        --slider-direction: to left;
      }

      @supports not (opacity: progress(1, 0, 100)) {
        input[type="range"].bgm-slider {
          --slider-progress: calc(
            (var(--control-value) - var(--attr-min)) /
            (var(--attr-max) - var(--attr-min)) * 100%
          );
        }
      }

      input[type="range"].bgm-slider::-webkit-slider-runnable-track {
        block-size: var(--slider-track-size);
        border: 0;
        border-radius: var(--slider-track-radius);
        background: linear-gradient(
          var(--slider-direction),
          var(--slider-fill-color) var(--slider-progress),
          var(--slider-track-color) var(--slider-progress)
        );
      }

      input[type="range"].bgm-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        inline-size: var(--slider-thumb-size);
        block-size: var(--slider-thumb-size);
        margin-block-start: calc(
          (var(--slider-track-size) - var(--slider-thumb-size)) / 2
        );
        border: 2px solid var(--surface, var(--card, #1e293b));
        border-radius: var(--slider-thumb-radius);
        background: var(--slider-thumb-color);
        box-shadow: 0 1px 4px rgba(2, 6, 23, 0.35);
      }

      input[type="range"].bgm-slider::-moz-range-track {
        block-size: var(--slider-track-size);
        border: 0;
        border-radius: var(--slider-track-radius);
        background: var(--slider-track-color);
      }

      input[type="range"].bgm-slider::-moz-range-progress {
        block-size: var(--slider-track-size);
        border-radius: var(--slider-track-radius);
        background: var(--slider-fill-color);
      }

      input[type="range"].bgm-slider::-moz-range-thumb {
        inline-size: var(--slider-thumb-size);
        block-size: var(--slider-thumb-size);
        border: 2px solid var(--surface, var(--card, #1e293b));
        border-radius: var(--slider-thumb-radius);
        background: var(--slider-thumb-color);
      }

      input[type="range"].bgm-slider:focus-visible {
        outline: 2px solid var(--slider-fill-color);
        outline-offset: 4px;
      }

      /* 動態等化器音柱（僅於使用者未開啟減弱動態時律動） */
      .bgm-eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 0.85rem;
        width: 0.9rem;
      }

      .bgm-eq span {
        display: block;
        width: 2.5px;
        border-radius: 999px;
        background-color: currentColor;
        height: 30%;
      }

      .bgm-eq[data-playing="true"] span:nth-child(1) { height: 75%; }
      .bgm-eq[data-playing="true"] span:nth-child(2) { height: 100%; }
      .bgm-eq[data-playing="true"] span:nth-child(3) { height: 55%; }

      @media (prefers-reduced-motion: no-preference) {
        .bgm-eq[data-playing="true"] span {
          animation: bgm-eq-bounce 0.85s ease-in-out infinite alternate;
        }
        .bgm-eq[data-playing="true"] span:nth-child(2) {
          animation-duration: 0.62s;
          animation-delay: 0.14s;
        }
        .bgm-eq[data-playing="true"] span:nth-child(3) {
          animation-duration: 0.74s;
          animation-delay: 0.28s;
        }
      }

      @keyframes bgm-eq-bounce {
        0% { transform: scaleY(0.32); transform-origin: bottom; }
        100% { transform: scaleY(1); transform-origin: bottom; }
      }

      /* 獨立工具頁專用：右下角低干擾迷你膠囊播放器 */
      .bgm-float-pill {
        position: fixed;
        right: 1rem;
        bottom: max(1rem, env(safe-area-inset-bottom));
        z-index: 45;
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.3rem 0.45rem;
        border-radius: 999px;
        background-color: var(--surface-glass, var(--card, rgba(30, 41, 59, 0.92)));
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid var(--border-strong, var(--border, rgba(148, 163, 184, 0.35)));
        box-shadow: 0 10px 28px rgba(2, 6, 23, 0.32);
        color: var(--ink, #f1f5f9);
        font-family: var(--font-sans, "Noto Sans TC", system-ui, sans-serif);
      }

      @media print {
        .bgm-float-pill,
        [popover].bgm-panel {
          display: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 7. 建立共用 Popover 音樂控制面板 + 綁定介面元素
   * -------------------------------------------------------------------------- */
  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function svgIcon(name) {
    switch (name) {
      case "play":
        return '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
      case "pause":
        return '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
      case "next":
        return '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>';
      case "vol":
        return '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
      case "mute":
        return '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>';
      case "upload":
        return '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';
      case "music":
      default:
        return '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
    }
  }

  function mountUI() {
    injectStyles();

    // 1) 建立無障礙即時公告區（放在面板外，螢幕閱讀器可可靠播報）
    let liveRegion = document.getElementById("bgm-live-status");
    if (!liveRegion) {
      liveRegion = document.createElement("p");
      liveRegion.id = "bgm-live-status";
      liveRegion.setAttribute("role", "status");
      liveRegion.setAttribute("aria-live", "polite");
      liveRegion.className = "sr-only";
      liveRegion.style.cssText =
        "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;";
      document.body.appendChild(liveRegion);
    }

    // 2) 建立共用原生 Popover 面板（使用 setAttribute 確保與 polyfill 相容）
    let panel = document.getElementById("bgm-popover");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "bgm-popover";
      panel.setAttribute("popover", "auto");
      panel.className = "bgm-panel";
      panel.setAttribute("aria-label", "背景音樂控制台");

      const tracksHtml = TRACKS.map(
        (t) => `
          <button type="button" class="bgm-track-btn" data-bgm-select="${t.id}" aria-pressed="false">
            <span style="min-width:0;">
              <span style="display:block;font-weight:700;line-height:1.3;">${escapeHtml(t.name)}</span>
              <span style="display:block;font-size:11px;color:var(--ink-muted, var(--muted, #94a3b8));margin-top:2px;">${escapeHtml(t.mood)}</span>
            </span>
            <span class="font-mono-num" style="font-size:11px;color:var(--accent, #38bdf8);flex-shrink:0;">${t.bpm} BPM</span>
          </button>
        `
      ).join("");

      panel.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
          <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
            <span style="width:2rem;height:2rem;border-radius:0.65rem;display:inline-flex;align-items:center;justify-content:center;background-color:var(--accent-soft, rgba(56,189,248,0.15));color:var(--accent, #38bdf8);flex-shrink:0;">
              ${svgIcon("music")}
            </span>
            <div style="min-width:0;">
              <div style="font-size:0.875rem;font-weight:700;line-height:1.25;">輕快背景音樂</div>
              <div id="bgm-panel-subtitle" style="font-size:11px;color:var(--ink-muted, var(--muted, #94a3b8));white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                未播放 · 離線即時合成
              </div>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:0.35rem;flex-shrink:0;">
            <button type="button" class="bgm-icon-btn" data-bgm-play-toggle aria-pressed="false" aria-label="播放或暫停背景音樂" title="播放／暫停">
              <span data-bgm-play-icon>${svgIcon("play")}</span>
            </button>
            <button type="button" class="bgm-icon-btn" data-bgm-next aria-label="切換下一首樂曲" title="下一首">
              ${svgIcon("next")}
            </button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.4rem;" role="group" aria-label="選擇背景樂曲">
          ${tracksHtml}
          <button type="button" class="bgm-track-btn" data-bgm-select="custom" id="bgm-custom-track-btn" aria-pressed="false" hidden>
            <span style="min-width:0;">
              <span id="bgm-custom-track-name" style="display:block;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">本機自訂音樂</span>
              <span style="display:block;font-size:11px;color:var(--ink-muted, var(--muted, #94a3b8));margin-top:2px;">本機檔案循環播放（不上傳）</span>
            </span>
            <span class="font-mono-num" style="font-size:11px;color:var(--warn, #f59e0b);flex-shrink:0;">本機</span>
          </button>
        </div>

        <div style="display:flex;align-items:center;gap:0.6rem;padding-top:0.4rem;border-top:1px solid var(--border, rgba(148,163,184,0.22));">
          <button type="button" class="bgm-icon-btn" id="bgm-mute-btn" aria-pressed="false" aria-label="靜音切換" title="靜音／取消靜音">
            <span id="bgm-mute-icon">${svgIcon("vol")}</span>
          </button>
          <div style="flex:1;display:flex;flex-direction:column;">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink-muted, var(--muted, #94a3b8));margin-bottom:-0.25rem;">
              <label for="bgm-volume-slider">音量</label>
              <span id="bgm-volume-readout" class="font-mono-num" style="font-weight:600;color:var(--ink, #f1f5f9);">45%</span>
            </div>
            <input
              type="range"
              id="bgm-volume-slider"
              class="bgm-slider"
              min="0"
              max="100"
              step="1"
              value="45"
              aria-valuetext="45%"
            />
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding-top:0.4rem;border-top:1px solid var(--border, rgba(148,163,184,0.22));">
          <label
            for="bgm-file-input"
            style="display:inline-flex;align-items:center;gap:0.4rem;font-size:12px;font-weight:600;color:var(--accent, #38bdf8);cursor:pointer;"
          >
            ${svgIcon("upload")}
            <span>改播本機 MP3 / 音訊</span>
          </label>
          <input id="bgm-file-input" type="file" accept="audio/*" style="display:none;" />
          <span style="font-size:11px;color:var(--ink-muted, var(--muted, #94a3b8));">100% 離線不耗流量</span>
        </div>
      `;

      document.body.appendChild(panel);
    }

    // 3) 若頁面未提供自訂頂部音樂按鈕（例如獨立開啟子計算機頁面），自動掛載右下角低干擾膠囊
    const hasHeaderTrigger = document.querySelector("[data-bgm-panel-trigger]");
    if (!hasHeaderTrigger && !document.getElementById("bgm-float-pill")) {
      const pill = document.createElement("div");
      pill.id = "bgm-float-pill";
      pill.className = "bgm-float-pill";
      pill.setAttribute("role", "region");
      pill.setAttribute("aria-label", "背景音樂快捷控制");
      pill.innerHTML = `
        <button
          type="button"
          data-bgm-play-toggle
          aria-pressed="false"
          aria-label="播放或暫停背景音樂"
          title="播放／暫停背景音樂"
          style="width:2rem;height:2rem;border-radius:999px;border:0;display:inline-flex;align-items:center;justify-content:center;background-color:var(--accent-soft, rgba(56,189,248,0.16));color:var(--accent, #38bdf8);cursor:pointer;"
        >
          <span data-bgm-play-icon>${svgIcon("play")}</span>
        </button>
        <button
          type="button"
          class="bgm-popover-trigger"
          data-bgm-panel-trigger
          popovertarget="bgm-popover"
          aria-label="開啟背景音樂選單"
          title="選擇樂曲與調整音量"
          style="display:inline-flex;align-items:center;gap:0.4rem;border:0;background:transparent;color:inherit;padding:0.25rem 0.5rem 0.25rem 0.2rem;font-size:12px;font-weight:600;cursor:pointer;"
        >
          <span class="bgm-eq" data-bgm-eq data-playing="false" style="color:var(--accent, #38bdf8);" aria-hidden="true">
            <span></span><span></span><span></span>
          </span>
          <span data-bgm-track-label style="max-width:6.5rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">背景音樂</span>
        </button>
      `;
      document.body.appendChild(pill);
    }

    // 4) 綁定事件
    const volumeSlider = document.getElementById("bgm-volume-slider");
    const volumeReadout = document.getElementById("bgm-volume-readout");
    const muteBtn = document.getElementById("bgm-mute-btn");
    const muteIcon = document.getElementById("bgm-mute-icon");
    const fileInput = document.getElementById("bgm-file-input");
    const customBtn = document.getElementById("bgm-custom-track-btn");
    const customNameEl = document.getElementById("bgm-custom-track-name");
    const panelSubtitle = document.getElementById("bgm-panel-subtitle");

    function syncSliderVars(percent) {
      if (!volumeSlider) return;
      // 同步 --attr-min / --attr-max / --control-value，支援不具備 typed attr() 的瀏覽器
      volumeSlider.style.setProperty("--attr-min", volumeSlider.min || "0");
      volumeSlider.style.setProperty("--attr-max", volumeSlider.max || "100");
      volumeSlider.style.setProperty("--control-value", String(percent));
      volumeSlider.setAttribute("aria-valuetext", `${percent}%`);
      if (volumeReadout) {
        volumeReadout.textContent = `${percent}%`;
      }
    }

    document.addEventListener("click", (e) => {
      const playBtn = e.target.closest("[data-bgm-play-toggle]");
      if (playBtn) {
        togglePlay();
        return;
      }
      const nextBtn = e.target.closest("[data-bgm-next]");
      if (nextBtn) {
        nextTrack();
        return;
      }
      const selectBtn = e.target.closest("[data-bgm-select]");
      if (selectBtn) {
        selectTrack(selectBtn.dataset.bgmSelect);
      }
    });

    muteBtn?.addEventListener("click", toggleMute);

    if (volumeSlider) {
      volumeSlider.addEventListener("input", () => {
        const pct = Number(volumeSlider.value);
        syncSliderVars(pct);
        setVolume(pct / 100);
      });
    }

    fileInput?.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (file) {
        loadCustomFile(file);
        fileInput.value = "";
      }
    });

    // 5) 狀態同步渲染
    function renderUI(currentState, announcement = "") {
      const info = getCurrentTrackDisplay();
      const pct = Math.round((currentState.muted ? 0 : currentState.volume) * 100);

      for (const btn of document.querySelectorAll("[data-bgm-play-toggle]")) {
        btn.setAttribute("aria-pressed", String(currentState.isPlaying));
        const iconHolder = btn.querySelector("[data-bgm-play-icon]");
        if (iconHolder) {
          iconHolder.innerHTML = svgIcon(currentState.isPlaying ? "pause" : "play");
        }
      }

      for (const eq of document.querySelectorAll("[data-bgm-eq]")) {
        eq.dataset.playing = String(currentState.isPlaying && !currentState.muted);
      }

      for (const label of document.querySelectorAll("[data-bgm-track-label]")) {
        label.textContent = currentState.isPlaying ? info.name : "背景音樂";
      }

      for (const btn of document.querySelectorAll("[data-bgm-select]")) {
        btn.setAttribute("aria-pressed", String(btn.dataset.bgmSelect === currentState.trackId));
      }

      if (customBtn) {
        customBtn.hidden = !currentState.customAudioUrl;
        if (customNameEl && currentState.customTrackName) {
          customNameEl.textContent = currentState.customTrackName;
        }
      }

      if (panelSubtitle) {
        panelSubtitle.textContent = currentState.isPlaying
          ? `播放中 · ${info.name}（${info.mood}）`
          : `已暫停 · ${info.name}`;
      }

      if (muteBtn && muteIcon) {
        const isMutedVisual = currentState.muted || currentState.volume <= 0.001;
        muteBtn.setAttribute("aria-pressed", String(isMutedVisual));
        muteIcon.innerHTML = svgIcon(isMutedVisual ? "mute" : "vol");
      }

      if (volumeSlider) {
        volumeSlider.value = String(pct);
        syncSliderVars(pct);
      }

      if (announcement && liveRegion) {
        liveRegion.textContent = announcement;
      }
    }

    api.onStateChange(renderUI);
    renderUI(state);

    // 網站預設自動播放背景音樂（若使用者先前未手動暫停）
    if (!state.userPaused) {
      play({ isAuto: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountUI, { once: true });
  } else {
    mountUI();
  }
})();
