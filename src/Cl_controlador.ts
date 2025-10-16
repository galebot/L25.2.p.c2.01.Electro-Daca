import Cl_mTienda from "./Cl_mTienda.js";
import Cl_mLineaMarron from "./Cl_mLineaMarron.js";
import Cl_mLineaBlanca from "./Cl_mLineaBlanca.js";
import Cl_mElectrodomestico from "./Cl_mElectrodomestico.js";
import Cl_vTienda from "./Cl_vTienda.js";
import { iLineaBlanca, iLineaMarron } from "./_data.js"; 

export default class Cl_controlador {
  public modelo: Cl_mTienda;
  public vista: Cl_vTienda;
  
  constructor(modelo: Cl_mTienda, vista: Cl_vTienda) {
    this.modelo = modelo;
    this.vista = vista;
  }
  
  procesarLineaBlanca(data: iLineaBlanca) {
   
    let mLineaBlanca = new Cl_mLineaBlanca(data); 
    this.modelo.procesarElectrodomestico(mLineaBlanca); 
    this.reportarElectrodomestico({ mElectrodomestico: mLineaBlanca });
  }
  
  procesarLineaMarron(data: iLineaMarron) {
 
    let mLineaMarron = new Cl_mLineaMarron(data); 
    this.modelo.procesarElectrodomestico(mLineaMarron); 
    this.reportarElectrodomestico({ mElectrodomestico: mLineaMarron });
  }
  
  reportarElectrodomestico({ mElectrodomestico }: { mElectrodomestico: Cl_mElectrodomestico }) {

    this.vista.reportarElectrodomestico({ 
      dataLinea: mElectrodomestico.toJSON() as any, 
      electrodomesticoMasVendido: this.modelo.electrodomesticoMasVendido(),
    });
  }
}