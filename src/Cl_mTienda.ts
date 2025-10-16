import Cl_mLineaBlanca from "./Cl_mLineaBlanca.js";
import Cl_mLineaMarron from "./Cl_mLineaMarron.js";
import Cl_mElectrodomestico from "./Cl_mElectrodomestico.js";

export default class Cl_mTienda {
  private acInicialLineaBlanca: number = 0;
  private acInicialLineaMarron: number = 0;
  

  procesarElectrodomestico(electrodomestico: Cl_mElectrodomestico) { 
    if (electrodomestico instanceof Cl_mLineaBlanca) {
      this.acInicialLineaBlanca += electrodomestico.inicial();
    } else if (electrodomestico instanceof Cl_mLineaMarron) {
      this.acInicialLineaMarron += electrodomestico.inicial();
    }
  }
  
  electrodomesticoMasVendido(): string {
    if (this.acInicialLineaBlanca > this.acInicialLineaMarron) {
      return "Línea Blanca";
    } else if (this.acInicialLineaMarron > this.acInicialLineaBlanca) {
      return "Línea Marrón";
    } else {
      return "Igual";
    }
  }
}