import Cl_vElectrodomestico from "./Cl_vElectrodomestico.js";
import { iLineaMarron } from "./_data.js";

export default class Cl_vLineaMarron extends Cl_vElectrodomestico {
  private divInPrecio: HTMLElement;
  private divInTipo: HTMLElement;
  private btAceptarBlanca: HTMLButtonElement;
  private btAceptarMarron: HTMLButtonElement;

  constructor() {
    super();

    this.divInPrecio = this.crearHTMLElement({ elementName: "divInPrecio" });
    this.divInTipo = this.crearHTMLElement({ elementName: "divInTipo" });

    this.btAceptarMarron = this.crearHTMLButtonElement({
      elementName: "btAceptarLineaMarron",
      onclick: () => this.controlador?.procesarLineaMarron({
        codigo: this.codigo,
        tipo: this.tipo
      }),
    });
    this.btAceptarBlanca = this.crearHTMLButtonElement({ elementName: "btAceptarLineaBlanca" });
  }

  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreLinea: "Marrón" });
    

    this.divInPrecio.hidden = true;
    this.divInTipo.hidden = !ver; 
    
    
    this.btAceptarBlanca.hidden = true;
    this.btAceptarMarron.hidden = !ver;
  }
}
export { iLineaMarron };