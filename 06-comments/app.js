const form = document.querySelector("#comment-form");
const author = document.querySelector("#author");
const message = document.querySelector("#message");
const error = document.querySelector("#error");
const count = document.querySelector("#count");
const comments = document.querySelector("#comments");
let nextId = 1;
const entries = [];

function validate(name, body) {
  const nameLength = Array.from(name).length;
  const bodyLength = Array.from(body).length;
  if (nameLength < 2 || nameLength > 30) return "Имя должно содержать от 2 до 30 символов.";
  if (bodyLength < 1 || bodyLength > 200) return "Комментарий должен содержать от 1 до 200 символов.";
  return "";
}

function render() {
  const cards = entries.map(({ id, name, body }) => {
    const card = document.createElement("article");
    const heading = document.createElement("h3");
    const text = document.createElement("p");
    heading.textContent = `№ ${id} · ${name}`;
    text.textContent = body;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Удалить";
    remove.setAttribute("aria-label", `Удалить комментарий № ${id}`);
    remove.addEventListener("click", () => {
      const index = entries.findIndex(entry => entry.id === id);
      if (index >= 0) entries.splice(index, 1);
      render();
    });
    card.append(heading, text, remove);
    return card;
  });
  comments.replaceChildren(...cards);
  count.textContent = `Комментариев: ${entries.length}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = author.value.trim();
  const body = message.value.trim();
  error.textContent = validate(name, body);
  if (error.textContent) return;
  entries.push({ id: nextId++, name, body });
  form.reset();
  render();
});
render();
