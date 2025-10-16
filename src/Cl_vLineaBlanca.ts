import Cl_vElectrodomestico from "./Cl_vElectrodomestico.js";
import { iLineaBlanca } from "./_data.js";

export default class Cl_vLineaBlanca extends Cl_vElectrodomestico {
  private divInPrecio: HTMLElement;
  private divInTipo: HTMLElement;
  private btAceptarBlanca: HTMLButtonElement;
  private btAceptarMarron: HTMLButtonElement;

  constructor() {
    super();
    this.divInPrecio = this.crearHTMLElement({ elementName: "divInPrecio" });
    this.divInTipo = this.crearHTMLElement({ elementName: "divInTipo" });
    
    this.btAceptarBlanca = this.crearHTMLButtonElement({
      elementName: "btAceptarLineaBlanca",
      onclick: () => this.controlador?.procesarLineaBlanca({
        codigo: this.codigo,
        precio: this.precio
      }),
    });
    this.btAceptarMarron = this.crearHTMLButtonElement({ elementName: "btAceptarLineaMarron" });
  }

  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreLinea: "Blanca" });
    
    this.divInPrecio.hidden = !ver; 
    this.divInTipo.hidden = true; 
    

    this.btAceptarBlanca.hidden = !ver;
    this.btAceptarMarron.hidden = true;
  }
}
export { iLineaBlanca };