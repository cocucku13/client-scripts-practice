const currency = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
});

export function fillCategories(select, products) {
  const categories = new Set(products.map(product => product.category));
  for (const category of categories) {
    select.add(new Option(category, category));
  }
}

export function renderProducts(container, products) {
  const cards = products.map(({ title, category, price }) => {
    const card = document.createElement("article");
    const name = document.createElement("h3");
    const description = document.createElement("p");
    name.textContent = title;
    description.textContent = `${category} · ${currency.format(price)}`;
    card.append(name, description);
    return card;
  });
  container.replaceChildren(...cards);
}
