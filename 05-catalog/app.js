import { products } from "./data.js";
import { fillCategories, renderProducts } from "./ui.js";

const search = document.querySelector("#search");
const category = document.querySelector("#category");
const order = document.querySelector("#order");
const catalog = document.querySelector("#catalog");
const empty = document.querySelector("#empty");

function update() {
  const query = search.value.trim().toLocaleLowerCase("ru");
  const selectedCategory = category.value;
  const visible = products.filter((product) =>
    product.title.toLocaleLowerCase("ru").includes(query) &&
    (!selectedCategory || product.category === selectedCategory));
  const direction = order.value === "desc" ? -1 : 1;
  visible.sort((first, second) => direction * (first.price - second.price));
  renderProducts(catalog, visible);
  empty.textContent = visible.length ? "" : "Товары не найдены";
}

fillCategories(category, products);
search.addEventListener("input", update);
category.addEventListener("change", update);
order.addEventListener("change", update);
update();
