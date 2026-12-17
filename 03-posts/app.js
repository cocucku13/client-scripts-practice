const endpoint = "https://jsonplaceholder.typicode.com/posts";
const load = document.querySelector("#load");
const status = document.querySelector("#status");
const posts = document.querySelector("#posts");
const form = document.querySelector("#post-form");
const submit = document.querySelector("#submit");
const formStatus = document.querySelector("#form-status");

function makePost({ title, body }) {
  const card = document.createElement("article");
  const heading = document.createElement("h3");
  const text = document.createElement("p");
  heading.textContent = title;
  text.textContent = body;
  card.append(heading, text);
  return card;
}

load.addEventListener("click", async () => {
  load.disabled = true;
  status.textContent = "Загрузка…";
  try {
    const response = await fetch(`${endpoint}?_limit=5`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    posts.replaceChildren(...data.map(makePost));
    status.textContent = `Публикаций: ${data.length}`;
  } catch (error) {
    status.textContent = `Не удалось загрузить публикации (${error.message}).`;
  } finally {
    load.disabled = false;
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = document.querySelector("#title").value.trim();
  const body = document.querySelector("#body").value.trim();
  if (!title || !body) {
    formStatus.textContent = "Заполните заголовок и текст.";
    return;
  }
  const result = document.querySelector("#result");
  result.textContent = "";
  submit.disabled = true;
  formStatus.textContent = "Отправка…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body, userId: 1 }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const created = await response.json();
    result.textContent = `ID ${created.id} · ${created.title}`;
    formStatus.textContent = "Публикация создана.";
  } catch (error) {
    formStatus.textContent = `Не удалось создать публикацию (${error.message}).`;
  } finally {
    submit.disabled = false;
  }
});
