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
const COUPLE_PHOTO = ""; // Exemplo: "assets/foto-de-voces.jpg"

const STORIES = [
  { name: "Nós dois", image: "assets/story-1.jpg", caption: "Um dos nossos momentos favoritos. ❤️" },
  { name: "Meu amor", image: "assets/story-2.jpg", caption: "Você deixa tudo mais bonito." },
  { name: "Memórias", image: "assets/story-3.jpg", caption: "Mais uma lembrança para guardar." },
  { name: "Sempre nós", image: "assets/story-4.jpg", caption: "Que venham muitos outros momentos!" }
];

const POSTS = [
  { type: "image", media: "assets/foto-1.jpg", date: "Nossa lembrança", caption: "Um dos muitos momentos que eu quero guardar para sempre. ❤️" },
  { type: "image", media: "assets/foto-2.jpg", date: "Só a gente", caption: "Com você, até os dias comuns viram especiais." },
  // Exemplo de vídeo: { type: "video", media: "assets/video-1.mp4", date: "Nosso vídeo", caption: "Eu amo viver isso com você." }
];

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

function renderFeed() {
  const container = document.getElementById("feed");
  container.innerHTML = POSTS.map(post => {
    const media = post.type === "video"
      ? `<video class="post-media" src="${post.media}" controls playsinline preload="metadata"></video>`
      : `<img class="post-media" src="${post.media}" alt="Lembrança de vocês" onerror="this.style.minHeight='260px';this.style.objectFit='contain';this.style.padding='30px';this.alt='Adicione sua foto em ${post.media}'">`;
    return `<article class="post">
      <div class="post-header"><div class="avatar">♡</div><div class="post-user">nosso cantinho<span class="post-date">${post.date}</span></div></div>
      ${media}
      <div class="post-actions"><span>♡</span><span>⌯</span><span>↗</span><span>♧</span></div>
      <div class="post-caption"><strong>nosso cantinho</strong>${post.caption}</div>
    </article>`;
  }).join("");
  if (!POSTS.length) container.innerHTML = '<div class="reel-empty">As primeiras lembranças de vocês vão aparecer aqui. ❤️</div>';
}

function renderReels() {
  const videos = POSTS.filter(post => post.type === "video");
  const container = document.getElementById("reels");
  if (!videos.length) {
    container.innerHTML = '<div class="reel-empty">Seus vídeos vão aparecer aqui automaticamente quando você adicionar publicações do tipo <strong>video</strong> na lista POSTS do arquivo script.js. 🎬</div>';
    return;
  }
  container.innerHTML = videos.map(video => `
    <article class="reel-card">
      <video src="${video.media}" controls playsinline loop preload="metadata"></video>
    </article>`).join("");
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

document.getElementById("helpButton").addEventListener("click", () => showToast("Um cantinho feito com amor, só para nós. ❤️"));
document.getElementById("addButton").addEventListener("click", () => showToast("Para adicionar fotos, edite a lista POSTS no arquivo script.js. ❤️"));

document.getElementById("letterText").textContent = LETTER;
renderStories();
renderFeed();
renderReels();
updateRelationship();
