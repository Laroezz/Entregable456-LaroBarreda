import { Dish } from "./Dish.js";

export class Menu {
  constructor() {
    this.dishes = { principal: [], postre: [], bebida: [] };
    this.chosenDishes = { principal: null, postre: null, bebida: null };
  }
  //nombre archivo sirve para diferenciar la el tipo de imagen, luego, en generateRandomDishes, se haran tres random y pondre los nombres segun como eten escritas las imagenes de las fotos que usare, despues el numero se pegara al nombre, y por ultimo se pondra un .png y esto creara la ruta de una imagen aleatoria que se insertara despues;
  crearLista(categoria, limite, total, nombreArchivo, nombre) {
    const lista = [];
    const nums = [];
    for (let i = 0; nums.length < total; i++) {
      const r = Math.floor(Math.random() * limite) + 1;
      if (!nums.includes(r)) {
        nums.push(r);
        lista.push(new Dish(categoria, r, nombre + " " + r, "img/" + nombreArchivo + r + ".png"));
      }
    }
    return lista;
  }

  generateRandomDishes() {
    this.dishes.principal = this.crearLista("principal", 10, 4, "comida", "Plato");
    this.dishes.postre = this.crearLista("postre", 10, 4, "postre", "Postre");
    this.dishes.bebida = this.crearLista("bebida", 5, 2, "bebida", "Bebida");
  }

}
