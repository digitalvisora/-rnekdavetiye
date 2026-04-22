const targetDate = new Date("2026-08-23T20:00:00");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    if (daysEl) daysEl.textContent = "0";
    if (hoursEl) hoursEl.textContent = "0";
    if (minutesEl) minutesEl.textContent = "0";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  if (daysEl) daysEl.textContent = days;
  if (hoursEl) hoursEl.textContent = hours;
  if (minutesEl) minutesEl.textContent = minutes;
}

updateCountdown();
setInterval(updateCountdown, 60000);

document.getElementById("calendarBtn")?.addEventListener("click", () => {
  const title = encodeURIComponent("Senem & Mehmet Düğünü");
  const details = encodeURIComponent("Düğün daveti");
  const location = encodeURIComponent("Gloria Meram, Konya");
  const start = "20260823T170000Z";
  const end = "20260823T210000Z";
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${start}/${end}`;
  window.open(url, "_blank");
});

const photoInput = document.getElementById("photoInput");
const videoInput = document.getElementById("videoInput");
const uploadState = document.getElementById("uploadState");
const photoStatus = document.getElementById("photoStatus");
const photoProgress = document.getElementById("photoProgress");
const videoStatus = document.getElementById("videoStatus");
const videoProgress = document.getElementById("videoProgress");
const photoPreview = document.getElementById("photoPreview");
const videoPreview = document.getElementById("videoPreview");
const audioState = document.getElementById("audioState");
const audioPreview = document.getElementById("audioPreview");
const senderName = document.getElementById("senderName");
const noteText = document.getElementById("noteText");
const noteFocusBtn = document.getElementById("noteFocusBtn");
const sendBtn = document.querySelector(".send-btn");

let selectedPhotos = [];
let selectedVideos = [];
let recordedAudioBlob = null;

function showUploadState() {
  uploadState?.classList.remove("hidden");
}

function hideUploadStateIfEmpty() {
  if (
    selectedPhotos.length === 0 &&
    selectedVideos.length === 0 &&
    !recordedAudioBlob
  ) {
    uploadState?.classList.add("hidden");
  }
}

function renderPhotos() {
  if (!photoPreview || !photoStatus || !photoProgress) return;

  photoPreview.innerHTML = "";

  selectedPhotos.forEach((file, index) => {
    const url = URL.createObjectURL(file);
    const item = document.createElement("div");
    item.className = "preview-item";
    item.innerHTML = `
      <img src="${url}" alt="Fotoğraf önizleme">
      <button class="remove-btn" type="button" data-index="${index}" data-type="photo">×</button>
    `;
    photoPreview.appendChild(item);
  });

  photoStatus.textContent = `Fotoğraf: ${selectedPhotos.length}`;
  photoProgress.textContent = `Yükleniyor: ${selectedPhotos.length} · Kalan: 0`;
}

function renderVideos() {
  if (!videoPreview || !videoStatus || !videoProgress) return;

  videoPreview.innerHTML = "";

  selectedVideos.forEach((file, index) => {
    const url = URL.createObjectURL(file);
    const item = document.createElement("div");
    item.className = "video-item";
    item.innerHTML = `
      <video src="${url}" controls></video>
      <button class="remove-btn" type="button" data-index="${index}" data-type="video">×</button>
    `;
    videoPreview.appendChild(item);
  });

  videoStatus.textContent = `Video: ${selectedVideos.length}`;
  videoProgress.textContent = `Yükleniyor: ${selectedVideos.length} · Kalan: 0`;
}

photoInput?.addEventListener("change", (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;

  selectedPhotos = [...selectedPhotos, ...files];
  showUploadState();
  renderPhotos();
  photoInput.value = "";
});

videoInput?.addEventListener("change", (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;

  selectedVideos = [...selectedVideos, ...files];
  showUploadState();
  renderVideos();
  videoInput.value = "";
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-btn");
  if (!btn) return;

  const index = Number(btn.dataset.index);
  const type = btn.dataset.type;

  if (type === "photo") {
    selectedPhotos.splice(index, 1);
    renderPhotos();
  }

  if (type === "video") {
    selectedVideos.splice(index, 1);
    renderVideos();
  }

  hideUploadStateIfEmpty();
});

document.querySelectorAll(".attend-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".attend-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

const galleryTrack = document.getElementById("galleryTrack");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");
const galleryDots = document.getElementById("galleryDots");
const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));
let currentSlide = 0;

function visibleCount() {
  return window.innerWidth <= 420 ? 3 : 4;
}

function maxSlide() {
  return Math.max(0, galleryCards.length - visibleCount());
}

function createDots() {
  if (!galleryDots) return;

  galleryDots.innerHTML = "";
  const total = maxSlide() + 1;

  for (let i = 0; i < total; i++) {
    const dot = document.createElement("button");
    if (i === currentSlide) dot.classList.add("active");

    dot.addEventListener("click", () => {
      currentSlide = i;
      updateSlider();
    });

    galleryDots.appendChild(dot);
  }
}

function updateSlider() {
  if (!galleryTrack || !galleryCards.length) return;

  const card = galleryCards[0];
  const style = getComputedStyle(galleryTrack);
  const gap = parseFloat(style.gap) || 0;
  const step = card.getBoundingClientRect().width + gap;

  galleryTrack.style.transform = `translateX(-${currentSlide * step}px)`;

  [...galleryDots.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

nextSlide?.addEventListener("click", () => {
  if (currentSlide < maxSlide()) currentSlide++;
  updateSlider();
});

prevSlide?.addEventListener("click", () => {
  if (currentSlide > 0) currentSlide--;
  updateSlider();
});

window.addEventListener("resize", () => {
  if (currentSlide > maxSlide()) currentSlide = maxSlide();
  createDots();
  updateSlider();
});

createDots();
updateSlider();

/* SES KAYDI */
let mediaRecorder = null;
let audioChunks = [];
let recordingStream = null;
let recordingState = "idle"; // idle | recording | paused

const recordBtn = document.getElementById("recordBtn");

async function setupRecorder() {
  if (mediaRecorder) return true;

  try {
    recordingStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(recordingStream);

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        audioChunks.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      recordedAudioBlob = new Blob(audioChunks, { type: "audio/webm" });
      const url = URL.createObjectURL(recordedAudioBlob);

      if (audioPreview) {
        audioPreview.src = url;
        audioPreview.hidden = false;
      }

      showUploadState();
      if (audioState) audioState.textContent = "Ses: Hazır";
      audioChunks = [];
      recordingState = "idle";
      if (recordBtn) recordBtn.textContent = "SESLİ MESAJ";
    };

    return true;
  } catch (error) {
    alert("Mikrofon izni verilmedi ya da tarayıcı desteklemiyor.");
    console.error(error);
    return false;
  }
}

recordBtn?.addEventListener("click", async () => {
  const ok = await setupRecorder();
  if (!ok) return;

  if (recordingState === "idle") {
    audioChunks = [];
    mediaRecorder.start();
    recordingState = "recording";
    showUploadState();
    if (audioState) audioState.textContent = "Ses: Kaydediliyor...";
    recordBtn.textContent = "DURDUR";
    return;
  }

  if (recordingState === "recording") {
    mediaRecorder.stop();
    if (audioState) audioState.textContent = "Ses: İşleniyor...";
    recordBtn.textContent = "SESLİ MESAJ";
  }
});

/* NOT GÖNDER BUTONU */
noteFocusBtn?.addEventListener("click", () => {
  if (senderName && senderName.value.trim() === "") {
    senderName.focus();
    return;
  }

  noteText?.focus();
  noteText?.scrollIntoView({ behavior: "smooth", block: "center" });
});

/* GÖNDER BUTONU - DEMO */
sendBtn?.addEventListener("click", () => {
  const attendance =
    document.querySelector(".attend-btn.active")?.dataset.attendance || "";

  const payload = {
    gonderen: senderName?.value.trim() || "",
    not: noteText?.value.trim() || "",
    katilim: attendance,
    fotografSayisi: selectedPhotos.length,
    videoSayisi: selectedVideos.length,
    sesVarMi: !!recordedAudioBlob,
  };

  console.log("Gönderilen demo veri:", payload);

  alert("Demo gönderim hazır. Şu an veriler console'a yazdırıldı.");
});








const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");
const icon = document.getElementById("musicIcon");

let isPlaying = false;
let started = false;

const START_TIME = 96;

// 👉 SAYFADA İLK DOKUNUŞTA MÜZİK BAŞLAT
document.addEventListener("click", async () => {
  if (!started) {
    try {
      music.currentTime = START_TIME;
      music.volume = 0;
      await music.play();

      // fade in
      let vol = 0;
      const fade = setInterval(() => {
        if (vol < 1) {
          vol += 0.05;
          music.volume = vol;
        } else {
          clearInterval(fade);
        }
      }, 100);

      icon.textContent = "❚❚";
      isPlaying = true;
      started = true;

    } catch (e) {
      console.log("autoplay engellendi");
    }
  }
});

// 👉 BUTON KONTROLÜ AYNI KALIR
btn.addEventListener("click", () => {

  if (isPlaying) {
    music.pause();
    icon.textContent = "▶";
  } else {
    music.play();
    icon.textContent = "❚❚";
  }

  isPlaying = !isPlaying;
});