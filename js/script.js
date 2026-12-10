import { Menu } from "./Menu.js";
const menu = new Menu();

function pintar() {
  const zonas = [
    { lista: menu.dishes.principal, caja: document.getElementById("lista-principales") },
    { lista: menu.dishes.postre, caja: document.getElementById("lista-postres") },
    { lista: menu.dishes.bebida, caja: document.getElementById("lista-bebidas")}
  ];

  zonas.forEach((zona) => {
    zona.caja.innerHTML = "";
    zona.lista.forEach((dish) => {
      const card = dish.createCard();
    
    card.addEventListener("click", () => {
        menu.selectDish(dish);
        actualizarPanel();
      });
      zona.caja.append(card)
    }
  )})
}