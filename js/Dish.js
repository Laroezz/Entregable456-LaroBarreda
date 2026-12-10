export class Dish {
  constructor(category, number, name, image) {
    this.category = category;
    this.number = number;
    this.name = name;
    this.image = image;
    this.element = null;
  }

createCard() {
  const div = document.createElement("div");
  div.classList.add("tarjeta-plato");

  const img = document.createElement("img");
  img.src = this.image;

  const p = document.createElement("p");
  p.textContent = this.name;

  div.append(img);
  div.append(p);

  this.element = div;
  return div;
}

  setSelected(seleccionado) {
    if (this.element) {
      if (seleccionado) {
        this.element.classList.add("seleccionado");
      } else {
        this.element.classList.remove("seleccionado");
      }
    }  
  }
}
