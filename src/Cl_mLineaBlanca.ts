import Cl_mElectrodomestico from "./Cl_mElectrodomestico.js";
import { iLineaBlanca } from "./_data.js"; 

export default class Cl_mLineaBlanca extends Cl_mElectrodomestico {

  constructor(data: iLineaBlanca) {

    super ({codigo: data.codigo, precio: data.precio, tipo: 1}); 
  }

  precioBase(): number {
    return this.precio; 
  }
  

  inicial(): number {
    return this.precioBase() * 0.50; 
  }
    resta(): number {
    return this.precioFinal() - this.inicial(); 
  }
  

  nroGiros(): number {
    
    if (this.resta() <= 0) {
      return 0;
    } else if (this.resta() > 500) {
      return 24;
    } else if (this.resta() >= 300 && this.resta() <= 500) {
      return 12;
    } else { 
      return 6;
    }
  }
  montoGiro(): number {
    let giros = this.nroGiros();
    return giros > 0 ? this.resta() / giros : 0;
  }

  toJSON() {
    return {
      ...super.toJSON(),
      linea: "Línea Blanca",
    };
  }
}