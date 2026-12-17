const api = "https://jsonplaceholder.typicode.com";
const load = document.querySelector("#load");
const search = document.querySelector("#search");
const userList = document.querySelector("#users");
const postList = document.querySelector("#posts");
const status = document.querySelector("#status");
let users = [];
let busy = false;

async function request(path) {
  if (busy) return null;
  busy = true;
  load.disabled = true;
  status.textContent = "Загрузка…";
  try {
    const response = await fetch(`${api}${path}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    status.textContent = "";
    return data;
  } catch (error) {
    status.textContent = `Ошибка запроса (${error.message}). Повторите попытку.`;
    return null;
  } finally {
    busy = false;
    load.disabled = false;
  }
}

function renderUsers() {
  userList.replaceChildren();
  const query = search.value.trim().toLowerCase();
  const visible = users.filter(({ name }) => name.toLowerCase().includes(query));
  for (const user of visible) {
    const card = document.createElement("article");
    const title = document.createElement("h3");
    const details = document.createElement("p");
    const button = document.createElement("button");
    title.textContent = user.name;
    details.textContent = `${user.email} · ${user.address.city}`;
    button.textContent = "Показать публикации";
    button.addEventListener("click", () => showPosts(user));
    card.append(title, details, button);
    userList.append(card);
  }
  if (users.length && !visible.length) userList.textContent = "Пользователи не найдены";
}

async function showPosts(user) {
  const data = await request(`/posts?userId=${encodeURIComponent(user.id)}`);
  if (data === null) return;
  const heading = document.createElement("h3");
  heading.textContent = `Публикации · ${user.name}`;
  const cards = data.slice(0, 3).map(({ title, body }) => {
    const card = document.createElement("article");
    const postTitle = document.createElement("h4");
    const text = document.createElement("p");
    postTitle.textContent = title;
    text.textContent = body;
    card.append(postTitle, text);
    return card;
  });
  postList.replaceChildren(heading, ...cards);
  if (!cards.length) postList.append("Публикаций нет.");
}

load.addEventListener("click", async () => {
  const data = await request("/users");
  if (data) {
    users = data;
    postList.replaceChildren();
    renderUsers();
  }
});
search.addEventListener("input", renderUsers);
