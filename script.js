/*
  WHERE MEMORIES STAY — PERTHSANTA VIETNAM JOURNAL
  CẬP NHẬT NỘI DUNG TẠI 2 MẢNG milestones và memories bên dưới.
  Ngày PerthSanta trở lại Việt Nam: 09/01/2027.
*/
const returnDate = "2027-01-09T13:30:00+07:00";

// Mỗi lần đến Việt Nam là một chương riêng. Có thể thêm các chuyến mới vào cuối mảng.
const milestones = [
  {
    id: "perfect-10-liners",
    date: "11.10.2025",
    title: "Perfect 10 Liners — Vietnam Fan Meeting",
    desc: "Lần đầu tiên được chào đón PerthSanta tại Việt Nam. Một dấu mốc mở ra thật nhiều cảm xúc và kỷ niệm.",
    kind: "FIRST VIETNAM MEETING",
    venue: "Trung tâm Văn hóa Quận 10, TP. Hồ Chí Minh",
    time: "13:30",
    status: "PAST MEMORY"
  },
  {
    id: "time-stopper",
    date: "07.03.2026",
    title: "PerthSanta: Time Stopper",
    desc: "Một lần trở về đáng nhớ, nơi những tiếng reo hò và khoảnh khắc gặp gỡ trở thành ký ức đẹp.",
    kind: "VIETNAM FANCON",
    venue: "Nhà hát Hòa Bình, 240 đường 3/2, TP. Hồ Chí Minh",
    time: "Chương trình ngày 07/03/2026",
    status: "PAST MEMORY"
  },
  {
    id: "sweet-encounter",
    date: "09.01.2027",
    title: "PerthSanta: Sweet Encounter",
    desc: "Chờ cập nhật",
    kind: "UPCOMING FAN MEETING",
    venue: "Sân khấu C30 Hòa Bình, 141 Bắc Hải, TP. Hồ Chí Minh",
    time: "13:30 · 09/01/2027",
    status: "UPCOMING MEMORY",
    upcoming: true
  }
];

// Mỗi sự kiện trong memories có thể có nhiều ảnh trong mảng photos:
// { src: "assets/photos/ten-anh.jpg", caption: "Chú thích riêng cho ảnh này (có thể bỏ trống)" }
const memories = [
  {
    title: "Perfect 10 Liners — Vietnam",
    category: "event",
    label: "11.10.2025 · FIRST VISIT",
    caption: "Fan meeting Perfect 10 Liners tại Việt Nam. Một dấu mốc mở đầu cho những kỷ niệm đáng nhớ của PerthSanta và Little Devils.",
    photos: [
      {
        src: "assets/photos/ps_pf10l.png",
        caption: "Fan meeting Perfect 10 Liners tại Việt Nam. Một dấu mốc mở đầu cho những kỷ niệm đáng nhớ của PerthSanta và Little Devils."
      },
      { src: "assets/photos/pf10l_1.jpg" },
      { src: "assets/photos/pf10l_2.jpg" },
      { src: "assets/photos/pf10l_3.jpg" },
      { src: "assets/photos/pf10l_4.jpg" },
      { src: "assets/photos/pf10l_5.jpg" },
      { src: "assets/photos/pf10l_6.jpg" },
      { src: "assets/photos/pf10l_13.jpg" },
      { src: "assets/photos/pf10l_8.jpg" },
      { src: "assets/photos/pf10l_9.jpg" },
      { src: "assets/photos/pf10l_10.jpg" },
      { src: "assets/photos/pf10l_11.jpg" },
      { src: "assets/photos/pf10l_12.jpg" },
      { src: "assets/photos/pf10l_7.jpg" },

    ]
  },
  {
    title: "PerthSanta: Time Stopper",
    category: "event",
    label: "07.03.2026 · SECOND VISIT",
    caption: "Một lần trở về đáng nhớ với những khoảnh khắc gặp gỡ và cảm xúc khó quên tại Việt Nam.",
    photos: [
      {
        src: "assets/photos/ps_fcvn.png",
        caption: "Một lần trở về đáng nhớ với những khoảnh khắc gặp gỡ và cảm xúc khó quên tại Việt Nam."
      },
      { src: "assets/photos/fc_1.jpg" },
      { src: "assets/photos/fc_2.jpg" },
      { src: "assets/photos/fc_3.jpg" },
      { src: "assets/photos/fc_4.jpg" },
      { src: "assets/photos/fc_5.jpg" },
      { src: "assets/photos/fc_6.jpg" },
      { src: "assets/photos/fc_7.jpg" },
      { src: "assets/photos/fc_8.jpg" },
      { src: "assets/photos/fc_9.jpg" },
      { src: "assets/photos/fc_10.jpg" },
      { src: "assets/photos/fc_11.jpg" },
      { src: "assets/photos/fc_12.jpg" },
      { src: "assets/photos/fc_13.jpg" },
      { src: "assets/photos/fc_14.jpg" },
      { src: "assets/photos/fc_15.jpg" },
      { src: "assets/photos/fc_16.jpg" },
      { src: "assets/photos/fc_17.jpg" },
      { src: "assets/photos/fc_18.jpg" },
      { src: "assets/photos/fc_19.jpg" },

    ]
  },
  {
    title: "PerthSanta: Sweet Encounter",
    category: "event",
    label: "09.01.2027 · THIRD VISIT",
    caption: "Chuyến trở về tiếp theo của PerthSanta tại Việt Nam. Những hình ảnh và cảm nhận sẽ được cập nhật sau sự kiện.",
    photos: [
      {
        src: "assets/photos/ps_fmtSE.jpg",
        caption: "Chuyến trở về tiếp theo của PerthSanta tại Việt Nam. Những hình ảnh và cảm nhận sẽ được cập nhật sau sự kiện."
      }
      // Thêm ảnh khác của sự kiện này tại đây
    ]
  }
];

function getEventPhotos(memory) {
  if (Array.isArray(memory.photos) && memory.photos.length > 0) {
    return memory.photos.map(item =>
      typeof item === "string"
        ? { src: item, caption: memory.caption }
        : { src: item.src, caption: item.caption || memory.caption }
    );
  }
  if (memory.image) {
    return [{ src: memory.image, caption: memory.caption }];
  }
  return [];
}

const timelineList = document.getElementById("timelineList");
timelineList.innerHTML = milestones.map(m => `
  <article class="timeline-item ${m.upcoming ? "upcoming" : ""}">
    <a class="timeline-card timeline-link" href="memory.html?chapter=${m.id}" aria-label="Đọc nhật ký ${m.title}">
      <span class="mini-date">${m.date}</span>
      <h3>${m.title}</h3>
      <p>${m.desc}</p>
      <span class="timeline-kind">${m.kind}</span>
      <span class="read-chapter">READ THIS MEMORY ↗</span>
    </a>
  </article>`).join("");

const galleryGrid = document.getElementById("galleryGrid");
function renderGallery(filter = "all") {
  const filtered = memories.map((m, i) => ({ ...m, index: i }))
    .filter(m => filter === "all" || m.category === filter);

  galleryGrid.innerHTML = filtered.map(m => {
    const eventPhotos = getEventPhotos(m);
    const coverSrc = eventPhotos[0]?.src || "";
    const countBadge = eventPhotos.length > 1 ? ` · ${eventPhotos.length} ẢNH` : "";

    return `
      <article class="gallery-card" data-index="${m.index}" tabindex="0" role="button" aria-label="Mở ảnh ${m.title}">
        <div class="gallery-image photo-placeholder" data-image="${coverSrc}">
          <span>${m.label}${countBadge}</span><b>${m.title}</b><small>Thêm ảnh: ${coverSrc}</small>
        </div>
        <div class="gallery-meta">
          <span>${m.label}${countBadge}</span>
          <h3>${m.title}</h3>
          <p>${m.caption}</p>
        </div>
      </article>`;
  }).join("");

  galleryGrid.querySelectorAll(".gallery-card").forEach(card => {
    const imageBox = card.querySelector(".gallery-image");
    const imgSrc = imageBox.dataset.image;
    if (imgSrc) {
      const img = new Image();
      img.onload = () => {
        imageBox.style.backgroundImage = `url("${img.src}")`;
        imageBox.style.backgroundSize = "cover";
        imageBox.style.backgroundPosition = "center top";
        imageBox.querySelectorAll("span,b,small").forEach(el => el.style.display = "none");
      };
      img.src = imgSrc;
    }

    card.addEventListener("click", () => openLightbox(Number(card.dataset.index), 0));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(Number(card.dataset.index), 0);
      }
    });
  });
}
renderGallery();

document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelector(".filter.active")?.classList.remove("active");
  button.classList.add("active");
  renderGallery(button.dataset.filter);
}));

const lightbox = document.getElementById("lightbox");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const prevEventBtn = document.getElementById("prevEventBtn");
const nextEventBtn = document.getElementById("nextEventBtn");
const lightboxThumbs = document.getElementById("lightboxThumbs");

let currentEventIndex = 0;
let currentPhotoIndex = 0;

function renderLightboxView() {
  const memory = memories[currentEventIndex];
  const photos = getEventPhotos(memory);
  if (photos.length === 0) return;

  currentPhotoIndex = ((currentPhotoIndex % photos.length) + photos.length) % photos.length;
  const currentPhoto = photos[currentPhotoIndex];

  const box = document.getElementById("lightboxImage");
  box.style.backgroundImage = `url("${currentPhoto.src}")`;
  box.style.backgroundSize = "contain";
  box.style.backgroundRepeat = "no-repeat";
  box.style.backgroundPosition = "center";
  box.querySelectorAll("span,b,small").forEach(el => el.style.display = "none");

  document.getElementById("lightboxPhotoCounter").textContent =
    `ẢNH ${currentPhotoIndex + 1} / ${photos.length} · ${memory.label}`;
  document.getElementById("lightboxTitle").textContent = memory.title;
  document.getElementById("lightboxCaption").textContent = currentPhoto.caption || memory.caption;
  document.getElementById("lightboxEventLabel").textContent =
    `SỰ KIỆN ${currentEventIndex + 1} / ${memories.length}`;

  const hasMultiplePhotos = photos.length > 1;
  lightboxPrev.style.display = hasMultiplePhotos ? "" : "none";
  lightboxNext.style.display = hasMultiplePhotos ? "" : "none";

  lightboxThumbs.innerHTML = photos.map((p, idx) => `
    <button
      type="button"
      class="lightbox-thumb ${idx === currentPhotoIndex ? "active" : ""}"
      data-photo-index="${idx}"
      style="background-image: url('${p.src}')"
      aria-label="Xem ảnh ${idx + 1} của ${memory.title}">
    </button>
  `).join("");

  lightboxThumbs.querySelectorAll(".lightbox-thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      currentPhotoIndex = Number(thumb.dataset.photoIndex);
      renderLightboxView();
    });
  });
}

function openLightbox(eventIndex, photoIndex = 0) {
  currentEventIndex = ((eventIndex % memories.length) + memories.length) % memories.length;
  currentPhotoIndex = photoIndex;
  renderLightboxView();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

function movePhoto(step) {
  const photos = getEventPhotos(memories[currentEventIndex]);
  if (photos.length <= 1) return;
  currentPhotoIndex = (currentPhotoIndex + step + photos.length) % photos.length;
  renderLightboxView();
}

function moveEvent(step) {
  currentEventIndex = (currentEventIndex + step + memories.length) % memories.length;
  currentPhotoIndex = 0;
  renderLightboxView();
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => movePhoto(-1));
lightboxNext.addEventListener("click", () => movePhoto(1));
prevEventBtn.addEventListener("click", () => moveEvent(-1));
nextEventBtn.addEventListener("click", () => moveEvent(1));

lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") movePhoto(1);
  if (e.key === "ArrowLeft") movePhoto(-1);
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

function updateCountdown() {
  const distance = new Date(returnDate).getTime() - Date.now();
  const desc = document.querySelector(".vietnam-desc");
  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "00");
    desc.textContent = "Ngày gặp gỡ đã đến! Hãy lưu lại những khoảnh khắc PerthSanta tại Việt Nam trong chương này nhé.";
    return;
  }
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor(distance % 86400000 / 3600000);
  const minutes = Math.floor(distance % 3600000 / 60000);
  const seconds = Math.floor(distance % 60000 / 1000);
  document.getElementById("days").textContent = String(days).padStart(3, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);
