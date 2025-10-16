import Cl_mLineaBlanca from "./Cl_mLineaBlanca.js";
import Cl_mLineaMarron from "./Cl_mLineaMarron.js";
export default class Cl_mTienda {
    constructor() {
        this.acInicialLineaBlanca = 0;
        this.acInicialLineaMarron = 0;
    }
    procesarElectrodomestico(electrodomestico) {
        if (electrodomestico instanceof Cl_mLineaBlanca) {
            this.acInicialLineaBlanca += electrodomestico.inicial();
        }
        else if (electrodomestico instanceof Cl_mLineaMarron) {
            this.acInicialLineaMarron += electrodomestico.inicial();
        }
    }
    electrodomesticoMasVendido() {
        if (this.acInicialLineaBlanca > this.acInicialLineaMarron) {
            return "Línea Blanca";
        }
        else if (this.acInicialLineaMarron > this.acInicialLineaBlanca) {
            return "Línea Marrón";
        }
        else {
            return "Igual";
        }
    }
}
