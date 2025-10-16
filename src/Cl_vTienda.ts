import Cl_vLineaBlanca from "./Cl_vLineaBlanca.js";
import Cl_vLineaMarron from "./Cl_vLineaMarron.js";
import Cl_vGeneral from "./Cl_vGeneral.js";
import Cl_controlador from "./Cl_controlador.js";

interface iElectrodomestico {
  codigo: number;
   tipo: number;
   precioFinal: number;
 inicial: number;
 nroGiros: number;
  montoGiro: number;
  linea: string;
   precioBase: number;
 resta: number; 
}

export default class Cl_vTienda extends Cl_vGeneral {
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

  reportarElectrodomestico({
    dataLinea,
    electrodomesticoMasVendido,
  }: {
    dataLinea: iElectrodomestico;
    electrodomesticoMasVendido: string;
  }): void {
    this.dataLinea.innerHTML += `
      <tr>
        <td class="colNumber">${dataLinea.codigo}</td>
                <td class="colNumber">${dataLinea.tipo}</td>
        <td class="colCurrency">${dataLinea.precioBase.toFixed(2)}</td>
        <td class="colCurrency">${dataLinea.precioFinal.toFixed(2)}</td>
        <td class="colNumber">${dataLinea.inicial.toFixed(2)}</td>
     <td class="colNumber">${dataLinea.nroGiros}</td>
        <td class="colString">${dataLinea.linea}</td>
           <td class="colNumber">${dataLinea.resta.toFixed(2)}</td>
             <td class="colNumber">${dataLinea.montoGiro.toFixed(2)}</td>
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