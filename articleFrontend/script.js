const API_URL = "http://localhost:5000/api/articles";
const CACHE_KEY = "articles_cache";

/* LOAD */
window.onload = () => {
  loadFromCache();
  fetchFromServer();
};

function loadFromCache() {
  const cache = localStorage.getItem(CACHE_KEY);
  if (cache) renderArticles(JSON.parse(cache));
}

async function fetchFromServer() {
  const res = await fetch(API_URL);
  const data = await res.json();
  localStorage.setItem(CACHE_KEY, JSON.stringify(data.data));
  renderArticles(data.data);
}

/* CREATE */
async function createArticle() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });

  const result = await res.json();

  const cache = JSON.parse(localStorage.getItem(CACHE_KEY)) || [];
  cache.unshift(result.data);
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  renderArticles(cache);

  title.value = "";
  content.value = "";
}

/* UPDATE */
async function updateArticle(id) {
  const title = document.getElementById(`title-${id}`).value;
  const content = document.getElementById(`content-${id}`).value;

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });

  const result = await res.json();
  if (!res.ok) return alert(result.message);
  updateCache(result.data);
}

/* PUBLISH */
async function publishArticle(id) {
  const res = await fetch(`${API_URL}/${id}/publish`, { method: "PATCH" });
  const result = await res.json();
  if (!res.ok) return alert(result.message);
  updateCache(result.data);
}

/* ARCHIVE */
async function archiveArticle(id) {
  const res = await fetch(`${API_URL}/${id}/archive`, { method: "PATCH" });
  const result = await res.json();
  if (!res.ok) return alert(result.message);
  updateCache(result.data);
}

/* DELETE */
async function deleteArticle(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) return;

  let cache = JSON.parse(localStorage.getItem(CACHE_KEY));
  cache = cache.filter(a => a._id !== id);
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  renderArticles(cache);
}

/* CACHE */
function updateCache(article) {
  let cache = JSON.parse(localStorage.getItem(CACHE_KEY));
  cache = cache.map(a => a._id === article._id ? article : a);
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  renderArticles(cache);
}

/* RENDER */
function renderArticles(articles) {
  const published = document.getElementById("published");
  const draft = document.getElementById("draft");
  const archived = document.getElementById("archived");

  published.innerHTML = draft.innerHTML = archived.innerHTML = "";

  articles.forEach(a => {
    const div = document.createElement("div");
    div.className = `article ${a.status === "published" ? "large-card" : "small-card"} card`;

    div.innerHTML = `
      <input id="title-${a._id}" value="${a.title}">
      <textarea id="content-${a._id}">${a.content}</textarea>
      <p class="status ${a.status}">Status: ${a.status}</p>
      <div class="actions">
        ${a.status === "draft" ? `<button onclick="updateArticle('${a._id}')">Update</button>
        <button onclick="publishArticle('${a._id}')">Publish</button>` : ""}
        ${a.status === "published" ? `<button onclick="archiveArticle('${a._id}')">Archive</button>
        <button onclick="deleteArticle('${a._id}')">Delete</button>` : ""}
      </div>
    `;

    if (a.status === "published") published.appendChild(div);
    if (a.status === "draft") draft.appendChild(div);
    if (a.status === "archived") archived.appendChild(div);
  });
}
