const form = document.querySelector("#entry-form");
const label = document.querySelector("#label");
const amount = document.querySelector("#amount");
const error = document.querySelector("#error");
const filter = document.querySelector("#filter");
const entries = document.querySelector("#entries");
const summary = document.querySelector("#summary");
const empty = document.querySelector("#empty");
const currency = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB" });

let expenses = [];
let nextId = 1;

function render() {
  entries.replaceChildren();
  const query = filter.value.trim().toLocaleLowerCase("ru");
  const visible = expenses.filter(({ label }) => label.toLocaleLowerCase("ru").includes(query));
  for (const expense of visible) {
    const row = document.createElement("li");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Удалить";
    remove.addEventListener("click", () => {
      expenses = expenses.filter(({ id }) => id !== expense.id);
      render();
    });
    const amountLabel = currency.format(expense.kopecks / 100);
    row.append(document.createTextNode(`${expense.label} — ${amountLabel} `), remove);
    entries.append(row);
  }
  const total = expenses.reduce((sum, expense) => sum + expense.kopecks, 0);
  summary.textContent = `Всего расходов: ${expenses.length}. Итого: ${currency.format(total / 100)}.`;
  empty.textContent = visible.length ? "" : (expenses.length ? "Совпадений нет." : "Расходов пока нет.");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = label.value.trim();
  const value = amount.valueAsNumber;
  if (!title || !Number.isFinite(value) || !amount.validity.valid) {
    error.textContent = "Введите название и сумму от 0,01 до 1 000 000 000 ₽ с точностью до копеек.";
    return;
  }
  error.textContent = "";
  expenses.push({ id: nextId++, label: title, kopecks: Math.round(value * 100) });
  form.reset();
  render();
});

filter.addEventListener("input", render);
render();
