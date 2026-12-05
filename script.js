/*
  PERSONALIZE AQUI:
  1. Troque os caminhos das imagens pelos seus arquivos dentro da pasta assets.
  2. Para adicionar posts, copie um objeto da lista POSTS.
  3. Os vídeos do REELS também aparecem no feed automaticamente.
*/

// Remove o cache e o service worker deixados pela versão PWA anterior.
if ("serviceWorker" in navigator && "caches" in window) {
  Promise.all([navigator.serviceWorker.getRegistrations(), caches.keys()])
    .then(([registrations, cacheNames]) => {
      if (!cacheNames.includes("nosso-cantinho-v2")) return;
      const oldWorkers = registrations.filter(registration => {
        const workers = [registration.active, registration.waiting, registration.installing];
        return workers.some(worker => worker?.scriptURL.endsWith("/service-worker.js"));
      });
      return Promise.all([
        ...oldWorkers.map(registration => registration.unregister()),
        caches.delete("nosso-cantinho-v2")
      ]);
    })
    .catch(() => {});
}

const START_DATE = "2026-04-11"; // Altere se a data de início do namoro for outra.
const COUPLE_PHOTO = "assets/a4690ada-2dab-4bd6-88b7-f542df358197.JPEG";

const STORIES = [
  { name: "Nós dois", image: "assets/story-1.jpg", caption: "Um dos nossos momentos favoritos. ❤️" },
  { name: "Meu amor", image: "assets/story-2.jpg", caption: "Você deixa tudo mais bonito." },
  { name: "Memórias", image: "assets/story-3.jpg", caption: "Mais uma lembrança para guardar." },
  { name: "Sempre nós", image: "assets/story-4.jpg", caption: "Que venham muitos outros momentos!" }
];

const PHOTO_FILES = [
  "1BA702E5-E120-437A-9A94-E8229ACA3655.jpg",
  "3bf7cfcf-9c5a-46ef-8291-38abd63e36be.jpg",
  "22fba033-df0d-426c-8c60-ad33e893cd36.jpg",
  "176fdee2-f5f7-4b25-80e2-2d417c0a2efb.jpg",
  "4539a98b-b2f9-4e43-8c93-f5504eaa69cb.jpg",
  "4564cf92-3b3e-4cee-98e7-3ceb6dd33942.jpg",
  "3856265d-de7e-4968-b888-e0a088ca2d0e.jpg",
  "a20dec82-01f8-40b2-a12b-dc8f0cb0d156.jpg",
  "a72eb703-1d48-472d-90bf-7b4222a1322c.jpg",
  "a4690ada-2dab-4bd6-88b7-f542df358197.jpg",
  "b38e45eb-5204-461a-8d32-ca522536f8de.jpg",
  "bc8a3ce8-8974-430c-aabc-cbb07a009441.jpg",
  "c29faa01-125a-4494-a655-e167aca68a61.jpg",
  "c39cb26f-50a6-46d1-9d1a-4c128e36e650.jpg",
  "c83e753c-6625-45a4-a8e5-ca253b69fa7f.jpg",
  "cf3c6fa6-fc49-4bf7-b12e-70dd91f94fd7.jpg",
  "de0a74c4-dacf-4f34-9349-c59831289df3.jpg",
  "df2782a5-256d-47e9-bcd8-a2b96a91c1f1.jpg",
  "e5e415ea-902b-4b64-a083-e8325a1c017a.jpg",
  "e24685c4-1993-48b4-87fb-9a98ba865ab7.jpg",
  "f4b873a8-c96f-4a37-bf27-9a8a34c4e5d1.jpg",
  "f6e71d06-dbc0-4720-86b9-b704d1fb6755.jpg",
  "IMG_0300.JPEG",
  "IMG_0302.JPEG",
  "IMG_0310.JPEG",
  "IMG_0316.JPEG"
];

const POSTS = [
  ...PHOTO_FILES.map(file => ({
    type: "image",
    media: `assets/${file}`,
    date: "Uma lembrança",
    caption: "Mais um momento nosso para guardar com carinho. ❤️"
  }))
  // Para incluir vídeos, acrescente aqui um objeto como:
  // ,{ type: "video", media: "assets/video-1.mp4", date: "Nosso vídeo", caption: "Eu amo viver isso com você. ❤️" }
];

const MUSIC_TRACKS = [
  { title: "golden hour", artist: "JVKE", src: "assets/musicas/golden hour_spotdown.org.mp3", cover: "https://pbs.twimg.com/media/FXrhP1DUYAA4DQV.jpg" },
  { title: "Os Anjos Cantam", artist: "Jorge & Mateus", src: "assets/musicas/Os Anjos Cantam_spotdown.org.mp3", cover: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/9ee32724242445.563319ce9cdc2.jpg" },
  { title: "Die For You", artist: "Joji", src: "assets/musicas/Die For You_spotdown.org.mp3", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02cdd1a8a427b3f81f4f4f4f7d" },
  { title: "Aliança", artist: "Tribalistas", src: "assets/musicas/Aliança_spotdown.org.mp3", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e1fda94a0865012f0bdf349b" },
  { title: "Eternamente", artist: "Gal Costa", src: "assets/musicas/Eternamente_spotdown.org.mp3", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e23d92dee8de17a0680bb278" },
  { title: "Carinhoso", artist: "Marisa Monte, Paulinho da Viola", src: "assets/musicas/Carinhoso_spotdown.org.mp3", cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e5f9d12436a969f0d35a2bf3" },
  { title: "Totalmente Seu", artist: "Marisa Monte", src: "assets/musicas/Totalmente Seu_spotdown.org.mp3", cover: "https://static.wixstatic.com/media/138537_0a30aaa5d8c24d308353d7160aba068d~mv2.jpg/v1/fill/w_2000%2Ch_2000%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/138537_0a30aaa5d8c24d308353d7160aba068d~mv2.jpg" },
  { title: "Dois Rios", artist: "Skank", src: "assets/musicas/Dois Rios_spotdown.org.mp3", cover: "https://cdn.awsli.com.br/800x800/769/769081/produto/34547456/1deb622831.jpg" },
  { title: "Só Nós Dois", artist: "Tim Bernardes", src: "assets/musicas/Só Nós Dois_spotdown.org.mp3", cover: "https://i.scdn.co/image/ab67616d0000b2734c13c0ccec794b20803e7f69" },
  { title: "Alinhamento Milenar", artist: "Jão", src: "assets/musicas/Alinhamento Milenar_spotdown.org.mp3", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ab/0f/f6/ab0ff604-6b3f-490c-faaf-5ad97324ef41/23UMGIM90082.rgb.jpg/1200x1200bf-60.jpg" },
  { title: "Por Você", artist: "Jão", src: "assets/musicas/Por Você_spotdown.org.mp3", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9c/07/a7/9c07a740-a651-f8be-40d3-afee76974367/26UMGIM97503.rgb.jpg/1200x1200bf-60.jpg" }
];

const FEED_BATCH_SIZE = 6;
let feedOrder = [];
let feedOrderIndex = 0;
let lastFeedMedia = "";

function shufflePosts(posts) {
  const shuffled = [...posts];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function startNextFeedCycle() {
  feedOrder = shufflePosts(POSTS);
  feedOrderIndex = 0;
  if (feedOrder.length > 1 && feedOrder[0].media === lastFeedMedia) {
    const differentPost = feedOrder.findIndex((post, index) => index > 0 && post.media !== lastFeedMedia);
    if (differentPost > 0) [feedOrder[0], feedOrder[differentPost]] = [feedOrder[differentPost], feedOrder[0]];
  }
}

const LETTER = `Meu amor,

Escreva aqui a sua carta. Conte o que sente, relembre momentos especiais e diga tudo aquilo que às vezes não cabe em uma conversa.

Você pode escrever quantos parágrafos quiser. Esta página é um espaço só de vocês dois.

Eu te amo! ❤️`;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderStories() {
  const container = document.getElementById("stories");
  container.innerHTML = STORIES.map((story, index) => `
    <div class="story" data-story="${index}">
      <div class="story-ring"><img src="${story.image}" alt="${story.name}" onerror="this.style.opacity='.15'"></div>
      <div class="story-name">${story.name}</div>
    </div>`).join("");
  container.querySelectorAll(".story").forEach(item => {
    item.addEventListener("click", () => openStory(Number(item.dataset.story)));
  });
}

function createPostMarkup(post) {
    const media = post.type === "video"
      ? `<video class="post-media" src="${post.media}" controls playsinline preload="metadata"></video>`
      : `<img class="post-media" src="${post.media}" alt="Lembrança de vocês" loading="lazy" decoding="async" onerror="this.style.minHeight='260px';this.style.objectFit='contain';this.style.padding='30px';this.alt='Confira o arquivo ${post.media}'">`;
    return `<article class="post">
      <div class="post-header"><img class="avatar" src="${COUPLE_PHOTO}" alt="Foto de vocês"><div class="post-user">nosso cantinho<span class="post-date">${post.date}</span></div></div>
      ${media}
      <div class="post-actions"><span>♡</span><span>⌯</span><span>↗</span><span>♧</span></div>
      <div class="post-caption"><strong>nosso cantinho</strong>${post.caption}</div>
    </article>`;
}

function loadMoreFeedPosts() {
  const container = document.getElementById("feed");
  if (!POSTS.length) {
    container.innerHTML = '<div class="reel-empty">As primeiras lembranças de vocês vão aparecer aqui. ❤️</div>';
    return;
  }

  const batch = [];
  while (batch.length < FEED_BATCH_SIZE) {
    if (feedOrderIndex >= feedOrder.length) startNextFeedCycle();
    const post = feedOrder[feedOrderIndex++];
    batch.push(post);
    lastFeedMedia = post.media;
  }
  container.insertAdjacentHTML("beforeend", batch.map(createPostMarkup).join(""));
}

function renderFeed() {
  const container = document.getElementById("feed");
  container.innerHTML = "";
  feedOrder = shufflePosts(POSTS);
  feedOrderIndex = 0;
  lastFeedMedia = "";
  loadMoreFeedPosts();
}

function formatMusicTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderMusic() {
  const list = document.getElementById("musicList");
  const count = document.getElementById("musicCount");
  const audio = document.getElementById("musicAudio");
  const player = document.getElementById("musicPlayer");
  const playButton = document.getElementById("musicPlay");
  const previousButton = document.getElementById("musicPrevious");
  const nextButton = document.getElementById("musicNext");
  const seek = document.getElementById("musicSeek");
  let currentTrackIndex = 0;

  count.textContent = `${MUSIC_TRACKS.length} ${MUSIC_TRACKS.length === 1 ? "faixa" : "faixas"}`;
  if (!MUSIC_TRACKS.length) {
    list.innerHTML = '<div class="music-empty"><span class="music-empty-icon">♫</span><strong>A playlist de vocês começa aqui</strong><p>Quando você escolher as músicas, elas vão aparecer aqui para tocar e relembrar momentos especiais.</p></div>';
    return;
  }

  list.innerHTML = `<div class="music-track-list">${MUSIC_TRACKS.map((track, index) => `
    <button class="music-track-row" type="button" data-track-index="${index}">
      <span class="track-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="track-thumb" ${track.cover ? `style="background-image:url('${escapeHTML(track.cover)}')"` : ""}>♫</span>
      <span class="track-copy"><strong>${escapeHTML(track.title)}</strong><small>${escapeHTML(track.artist)}</small></span>
      <span class="track-row-play">▶</span>
    </button>`).join("")}</div>`;

  function updatePlaybackState() {
    const isPlaying = !audio.paused;
    playButton.innerHTML = isPlaying ? "<span>Ⅱ</span>" : "<span>▶</span>";
    playButton.setAttribute("aria-label", isPlaying ? "Pausar" : "Reproduzir");
    player.classList.toggle("is-playing", isPlaying);
  }

  function selectTrack(index, autoplay = false) {
    currentTrackIndex = (index + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
    const track = MUSIC_TRACKS[currentTrackIndex];
    document.getElementById("musicTitle").textContent = track.title;
    document.getElementById("musicArtist").textContent = track.artist;
    const cover = document.getElementById("musicCover");
    cover.style.backgroundImage = track.cover ? `url("${track.cover}")` : "";
    cover.classList.toggle("has-cover", Boolean(track.cover));
    audio.src = track.src;
    audio.load();
    seek.value = 0;
    document.getElementById("musicCurrentTime").textContent = "0:00";
    document.getElementById("musicDuration").textContent = "0:00";
    list.querySelectorAll(".music-track-row").forEach((row, rowIndex) => {
      row.classList.toggle("active", rowIndex === currentTrackIndex);
    });
    if (autoplay) audio.play().then(updatePlaybackState).catch(() => showToast("Não foi possível reproduzir esse arquivo de áudio."));
    else updatePlaybackState();
  }

  playButton.disabled = false;
  previousButton.disabled = false;
  nextButton.disabled = false;
  list.querySelectorAll(".music-track-row").forEach(row => {
    row.addEventListener("click", () => selectTrack(Number(row.dataset.trackIndex), true));
  });
  playButton.addEventListener("click", () => {
    if (audio.paused) audio.play().then(updatePlaybackState).catch(() => showToast("Não foi possível reproduzir esse arquivo de áudio."));
    else audio.pause();
  });
  audio.addEventListener("play", updatePlaybackState);
  audio.addEventListener("pause", updatePlaybackState);
  audio.addEventListener("ended", () => selectTrack(currentTrackIndex + 1, true));
  audio.addEventListener("timeupdate", () => {
    document.getElementById("musicCurrentTime").textContent = formatMusicTime(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) seek.value = String((audio.currentTime / audio.duration) * 100);
  });
  audio.addEventListener("loadedmetadata", () => {
    document.getElementById("musicDuration").textContent = formatMusicTime(audio.duration);
  });
  seek.disabled = false;
  seek.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = audio.duration * Number(seek.value) / 100;
  });
  previousButton.addEventListener("click", () => selectTrack(currentTrackIndex - 1, true));
  nextButton.addEventListener("click", () => selectTrack(currentTrackIndex + 1, true));
  selectTrack(0);
}

function openStory(index) {
  const story = STORIES[index];
  document.getElementById("storyImage").src = story.image;
  document.getElementById("storyCaption").textContent = story.caption;
  document.getElementById("storyViewer").classList.remove("hidden");
}
document.getElementById("closeStory").addEventListener("click", () => {
  document.getElementById("storyViewer").classList.add("hidden");
});

function dateParts(start, end) {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  if (days < 0) {
    months--;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }
  if (months < 0) { years--; months += 12; }
  return { years, months, days };
}

function updateRelationship() {
  const start = new Date(`${START_DATE}T00:00:00`);
  const today = new Date();
  const days = Math.max(0, Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - start) / 86400000));
  const parts = dateParts(start, today);
  document.getElementById("daysTogether").textContent = days.toLocaleString("pt-BR");
  document.getElementById("monthsTogether").textContent = parts.years * 12 + parts.months;
  document.getElementById("yearsTogether").textContent = parts.years;
  document.getElementById("startDateLabel").textContent = start.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  if (COUPLE_PHOTO) {
    document.getElementById("couplePhoto").style.backgroundImage = `url("${COUPLE_PHOTO}")`;
    document.getElementById("couplePhoto").textContent = "";
  }
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.page).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

window.addEventListener("scroll", () => {
  if (!document.getElementById("feedPage").classList.contains("active")) return;
  const distanceToBottom = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
  if (distanceToBottom < 900) loadMoreFeedPosts();
}, { passive: true });

document.getElementById("helpButton").addEventListener("click", () => showToast("Um cantinho feito com amor, só para nós. ❤️"));
document.getElementById("addButton").addEventListener("click", () => showToast("Suas fotos estão no nosso feed. ❤️"));

document.getElementById("letterText").textContent = LETTER;
renderStories();
renderFeed();
renderMusic();
updateRelationship();
