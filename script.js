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
updateRelationship();
