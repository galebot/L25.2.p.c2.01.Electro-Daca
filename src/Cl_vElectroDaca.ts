import Cl_vLineaBlanca from "./Cl_vLineaBlanca.js";
import Cl_vLineaMarron from "./Cl_vLineaMarron.js";
import Cl_vGeneral from "./Cl_vGeneral.js";
import Cl_controlador from "./Cl_controlador.js";

interface iElectrodomestico {
  codigo: number; 
  tipo: number;
  precioBase: number; 
  precioFinal: number; 
  inicial: number;
  resta: number;
  nroGiros: number;
  montoGiro: number;
}

export default class Cl_vElectroDaca extends Cl_vGeneral {
  private _vLineaBlanca: Cl_vLineaBlanca;
  private _vLineaMarron: Cl_vLineaMarron;
  private dataLinea: HTMLElement;
  private lblElectrodomesticoMasVendido: HTMLElement;
  private btAgregarLineaBlanca: HTMLElement;
  private btAgregarLineaMarron: HTMLElement;

  constructor() {
    super({ formName: "mainForm" });
    this._vLineaBlanca = new Cl_vLineaBlanca();
    this._vLineaMarron = new Cl_vLineaMarron();
    this.dataLinea = this.crearHTMLElement({ elementName: "dataLinea" });
    this.lblElectrodomesticoMasVendido = this.crearHTMLElement({ elementName: "lblElectrodomesticoMasVendido" });

    this.btAgregarLineaBlanca = this.crearHTMLButtonElement({
      elementName: "btAgregarLineaBlanca",
      onclick: () => {
        this.show({ ver: false });
        this._vLineaBlanca.show(); 
      },
    });

  
    this.btAgregarLineaMarron = this.crearHTMLButtonElement({
      elementName: "btAgregarLineaMarron",
      onclick: () => {
        this.show({ ver: false });
        this._vLineaMarron.show();
      },
    });

    this.dataLinea.innerHTML = "";
 
    this._vLineaBlanca.show({ ver: false });
    this._vLineaMarron.show({ ver: false });
  }

  set controlador(controlador: Cl_controlador) {
    super.controlador = controlador;
   
    this._vLineaBlanca.controlador = controlador;
    this._vLineaMarron.controlador = controlador;
  }

  get vLineaBlanca() {
    return this._vLineaBlanca;
  }
  get vLineaMarron() {
    return this._vLineaMarron;
  }

  reportarElectrodomestico({
    dataLinea,
    electrodomesticoMasVendido,
  }: {
    dataLinea: iElectrodomestico;
    electrodomesticoMasVendido: string;
  }): void {
   this.dataLinea.innerHTML += `
      <tr>
        <td class="colString">${dataLinea.codigo}</td>
        <td class="colString">${dataLinea.tipo}</td>
        <td class="colNumber">${dataLinea.precioBase.toFixed(2)}</td>
        <td class="colNumber">${dataLinea.precioFinal.toFixed(2)}</td>
        <td class="colNumber">${dataLinea.inicial.toFixed(2)}</td>
        <td class="colNumber">${dataLinea.nroGiros}</td>
        <td class="colNumber">${dataLinea.montoGiro.toFixed(2)}</td>
        <td class="colNumber">${dataLinea.resta.toFixed(2)}</td>
      </tr>
    `;
    this.lblElectrodomesticoMasVendido.innerHTML = electrodomesticoMasVendido;
  }

  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver });
    if (ver) {

      this._vLineaBlanca.show({ ver: false });
      this._vLineaMarron.show({ ver: false });
    }
  }
}