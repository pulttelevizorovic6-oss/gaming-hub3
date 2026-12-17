// GAMING HUB v3 — YouTube video guides.
// Add curated public videos to the array below. Use the YouTube video URL, not a playlist URL.
const starterVideoGuides = [
  {id:"cs2-mirage",game:"CS2",category:"Раскидки",title:"CS2: раскидки на Mirage",description:"Подборка видео по смокам, флешкам и молотовым на Mirage.",search:"CS2 Mirage smokes guide"},
  {id:"cs2-dust2",game:"CS2",category:"Раскидки",title:"CS2: гранаты на Dust 2",description:"Ищи демонстрации бросков и тренируй их на локальном сервере.",search:"CS2 Dust 2 smoke lineup guide"},
  {id:"dota2-builds",game:"Dota 2",category:"Герои и билды",title:"Dota 2: разбор героев и сборок",description:"Видео с объяснением предметов, прокачки и игровых решений.",search:"Dota 2 hero guide build"},
  {id:"dota2-basics",game:"Dota 2",category:"Для новичков",title:"Dota 2: основы для новичков",description:"Позиции, карта, фарм и командная игра.",search:"Dota 2 beginner guide"},
  {id:"deadlock-builds",game:"Deadlock",category:"Герои и билды",title:"Deadlock: герои и билды",description:"Разбор способностей, предметов и вариантов развития героя.",search:"Deadlock hero build guide"},
  {id:"deadlock-basics",game:"Deadlock",category:"Тактика",title:"Deadlock: основы и тактика",description:"Линии, экономика, перемещения и командные сражения.",search:"Deadlock beginner guide"}
];

(() => {
  const $ = id => document.getElementById(id);
  const grid = $("videoGrid");
  if (!grid) return;
  let filter = "Все";
  let query = "";
  let userVideos = [];
  try { userVideos = JSON.parse(localStorage.getItem("gh-user-videos") || "[]"); } catch (_) { userVideos = []; }
  const safe = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const allVideos = () => [...starterVideoGuides, ...userVideos];
  const youtubeId = raw => {
    try {
      const u = new URL(raw);
      let id = "";
      if (u.hostname === "youtu.be") id = u.pathname.slice(1).split("/")[0];
      else if (u.hostname.endsWith("youtube.com") || u.hostname.endsWith("youtube-nocookie.com")) {
        if (u.pathname === "/watch") id = u.searchParams.get("v") || "";
        else if (u.pathname.startsWith("/embed/") || u.pathname.startsWith("/shorts/")) id = u.pathname.split("/")[2] || "";
      }
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
    } catch (_) { return ""; }
  };
  function render() {
    const list = allVideos().filter(v => (filter === "Все" || v.game === filter) &&
      (v.title + " " + v.description + " " + v.category + " " + v.game).toLowerCase().includes(query.toLowerCase()));
    grid.innerHTML = list.map(v => {
      const id = v.youtubeId || "";
      const thumb = id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "";
      const thumbHtml = thumb ? `<img src="${thumb}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="video-thumb-fallback">${safe(v.game)}</span>`;
      const action = id ? `<button class="video-watch" data-play="${safe(id)}" data-title="${safe(v.title)}">▶ Смотреть на сайте</button>` :
        `<a class="video-youtube" href="https://www.youtube.com/results?search_query=${encodeURIComponent(v.search || (v.game+" "+v.title))}" target="_blank" rel="noopener noreferrer">Найти на YouTube ↗</a>`;
      return `<article class="video-card"><div class="video-thumb">${thumbHtml}<button class="video-play" data-card-play="${safe(id)}" data-title="${safe(v.title)}" aria-label="Открыть видео" ${id ? "" : "disabled title='Сначала добавь прямую ссылку на видео'"}>▶</button></div><div class="video-card-body"><div class="video-card-meta"><span>${safe(v.game)}</span><span>${safe(v.category)}</span></div><h3>${safe(v.title)}</h3><p>${safe(v.description)}</p><div class="video-card-actions">${action}<span style="font-size:9px;color:#777b8e">${id ? "Встроенное видео" : "Подборка поиска"}</span></div></div></article>`;
    }).join("");
    $("videoEmpty").hidden = list.length > 0;
  }
  function play(id, title) {
    if (!id) return;
    $("videoModalTitle").textContent = title || "Видео-гайд";
    $("videoFrame").src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    $("videoModal").classList.add("open");
    $("videoModal").setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
  }
  function close() {
    $("videoModal").classList.remove("open");
    $("videoModal").setAttribute("aria-hidden","true");
    $("videoFrame").src = "about:blank";
    document.body.style.overflow = "";
  }
  $("videoTabs").addEventListener("click", e => {
    const b = e.target.closest("[data-video-filter]");
    if (!b) return;
    filter = b.dataset.videoFilter;
    document.querySelectorAll(".video-tab").forEach(x => x.classList.toggle("active", x === b));
    render();
  });
  $("videoSearch").addEventListener("input", e => { query = e.target.value; render(); });
  grid.addEventListener("click", e => {
    const b = e.target.closest("[data-play], [data-card-play]");
    if (b && !b.disabled) play(b.dataset.play || b.dataset.cardPlay, b.dataset.title);
  });
  document.querySelectorAll("[data-video-close]").forEach(b => b.addEventListener("click", close));
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  $("videoAddForm").addEventListener("submit", e => {
    e.preventDefault();
    const title = $("videoTitle").value.trim();
    const game = $("videoGame").value;
    const category = $("videoCategory").value;
    const url = $("videoUrl").value.trim();
    const id = youtubeId(url);
    const error = $("videoFormError");
    if (!id) { error.textContent = "Не удалось распознать ссылку. Вставь обычную ссылку на YouTube-видео (watch?v=… или youtu.be/…)."; error.hidden = false; return; }
    error.hidden = true;
    userVideos.unshift({id:"user-"+Date.now(), game, category, title, description:"Видео добавлено в этом браузере.", youtubeId:id});
    localStorage.setItem("gh-user-videos", JSON.stringify(userVideos));
    e.target.reset();
    filter = "Все";
    document.querySelectorAll(".video-tab").forEach(x => x.classList.toggle("active", x.dataset.videoFilter === filter));
    query = ""; $("videoSearch").value = "";
    render();
    grid.scrollIntoView({behavior:"smooth", block:"start"});
  });
  // Make the new video section reachable from the nav on mobile as well.
  render();
})();
