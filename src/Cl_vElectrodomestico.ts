import Cl_vGeneral from "./Cl_vGeneral.js";

export default class Cl_vElectrodomestico extends Cl_vGeneral {
  protected inCodigo: HTMLInputElement;
  protected inPrecio: HTMLInputElement;
  protected inTipo: HTMLInputElement;
  protected lblLinea: HTMLElement;
  protected btCancelar: HTMLButtonElement;

  constructor() {
    super({ formName: "electrodomesticoForm" });
    
    this.lblLinea = this.crearHTMLElement({ elementName: "lblTipo" }); 
    this.inCodigo = this.crearHTMLInputElement({ elementName: "inCodigo" });
    this.inPrecio = this.crearHTMLInputElement({ elementName: "inPrecio" });
    this.inTipo = this.crearHTMLInputElement({ elementName: "inTipo" });
    
    this.btCancelar = this.crearHTMLButtonElement({
      elementName: "btCancelar",
      onclick: () => {
        this.show({ ver: false });
        this.controlador?.vista.show(); 
      },
    });
  }

  get codigo(): number { return +this.inCodigo.value; }
  get precio(): number { return +this.inPrecio.value; }
  get tipo(): number { return +this.inTipo.value; }

  show({ ver = true, nombreLinea = "" }: { ver?: boolean; nombreLinea?: string } = { ver: true }): void {
    super.show({ ver });
    this.lblLinea.innerHTML = nombreLinea;
    this.inCodigo.value = "";
    this.inPrecio.value = "";
    this.inTipo.value = "";
    this.inCodigo.focus();
  }
}