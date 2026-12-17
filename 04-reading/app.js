const keys = {
  books: "reading.books",
  filter: "reading.filter",
  draft: "reading.draft",
};
const form = document.querySelector("#reading-form");
const input = document.querySelector("#book");
const list = document.querySelector("#books");
const filters = document.querySelector("#filters");
const error = document.querySelector("#error");
const warning = document.querySelector("#storage-warning");
let books = [];
let filter = "all";
const filtersByName = new Set(["all", "unread", "read"]);

function hasValidBooks(value) {
  if (!Array.isArray(value)) return false;
  const ids = new Set();
  return value.every((book) => {
    if (!book ||
        typeof book.id !== "string" || !book.id.trim() || ids.has(book.id) ||
        typeof book.title !== "string" || !book.title.trim() ||
        !["read", "unread"].includes(book.status)) return false;
    ids.add(book.id);
    return true;
  });
}

function restore() {
  try {
    const raw = localStorage.getItem(keys.books);
    const saved = raw === null ? [] : JSON.parse(raw);
    if (!hasValidBooks(saved)) throw new TypeError("Некорректный список");
    books = saved;
  } catch {
    warning.textContent = "Список из хранилища недоступен. Открыт пустой список.";
  }
  try {
    const savedFilter = localStorage.getItem(keys.filter);
    if (filtersByName.has(savedFilter)) filter = savedFilter;
  } catch {
    warning.textContent += " Сохранённый фильтр недоступен.";
  }
  try {
    input.value = sessionStorage.getItem(keys.draft) ?? "";
  } catch {
    warning.textContent += " Черновик недоступен.";
  }
}

function saveBooks() {
  try {
    localStorage.setItem(keys.books, JSON.stringify(books));
  } catch {
    warning.textContent = "Список остался в памяти. Сохранить его в браузере не удалось.";
  }
}

function render() {
  list.replaceChildren();
  const visible = filter === "all" ? books : books.filter(book => book.status === filter);
  for (const book of visible) {
    const item = document.createElement("li");
    item.textContent = `${book.title} · ${book.status === "read" ? "прочитано" : "к прочтению"}`;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = book.status === "read" ? "Вернуть к прочтению" : "Отметить прочитанным";
    toggle.addEventListener("click", () => {
      book.status = book.status === "read" ? "unread" : "read";
      saveBooks();
      render();
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Удалить";
    remove.addEventListener("click", () => {
      books = books.filter(({ id }) => id !== book.id);
      saveBooks();
      render();
    });
    item.append(" ", toggle, " ", remove);
    list.append(item);
  }
  if (!visible.length) {
    const empty = document.createElement("li");
    empty.textContent = "В этом режиме нет записей.";
    list.append(empty);
  }
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) {
    error.textContent = "Введите название.";
    return;
  }
  error.textContent = "";
  books.push({ id: crypto.randomUUID(), title, status: "unread" });
  form.reset();
  try {
    sessionStorage.removeItem(keys.draft);
  } catch {
    warning.textContent = "Не удалось удалить сохранённый черновик.";
  }
  saveBooks();
  render();
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  filter = button.dataset.filter;
  try {
    localStorage.setItem(keys.filter, filter);
  } catch {
    warning.textContent = "Фильтр применён. Сохранить его в браузере не удалось.";
  }
  render();
});
input.addEventListener("input", () => {
  try {
    sessionStorage.setItem(keys.draft, input.value);
  } catch {
    warning.textContent = "Не удалось сохранить черновик.";
  }
});
restore();
render();
