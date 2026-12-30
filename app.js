const listEl = document.getElementById("comic-list");
const viewerEl = document.getElementById("viewer");
const viewerTitleEl = document.getElementById("viewer-title");
const viewerImgEl = document.getElementById("viewer-img");
const viewerNoteEl = document.getElementById("viewer-note");
const viewerCloseEl = document.getElementById("viewer-close");

function sortKey(post) {
  return post.createdAt || post.date || "";
}

async function loadComics() {
  try { //例の。
    const res = await fetch("./posts.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const posts = await res.json();

    const sorted = [...posts].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
    listEl.replaceChildren(...sorted.map(renderCard));
  } catch (err) {
    const p = document.createElement("p");
    p.textContent = "画像を読み込めませんでした。";
    listEl.replaceChildren(p);
    console.error(err);
  }
}

function renderCard(post) {
  const article = document.createElement("article");
  article.className = "comic-card";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "comic-btn";
  btn.addEventListener("click", () => openViewer(post));

  const img = document.createElement("img");
  img.src = post.image;
  img.alt = post.alt || post.title || "";
  img.loading = "lazy";
  img.decoding = "async";

  btn.append(img);

  const date = document.createElement("time");
  date.className = "comic-date";
  date.dateTime = post.date;
  date.textContent = post.date;

  const title = document.createElement("h2");
  title.className = "comic-title";
  title.textContent = post.title || "";

  article.append(btn, date, title);

  if (post.note) {
    const note = document.createElement("p");
    note.className = "comic-note";
    note.textContent = post.note;
    article.append(note);
  }

  return article;
}

function openViewer(post) {
  viewerTitleEl.textContent = post.title || post.date || "";
  viewerImgEl.src = post.image;
  viewerImgEl.alt = post.alt || post.title || "";
  viewerNoteEl.textContent = post.note || "";
  viewerEl.showModal();
}

viewerCloseEl.addEventListener("click", () => viewerEl.close());
viewerEl.addEventListener("click", (e) => {
  if (e.target === viewerEl) viewerEl.close();
});

loadComics();