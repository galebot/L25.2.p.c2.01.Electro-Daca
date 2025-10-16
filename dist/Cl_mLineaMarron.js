import Cl_mElectrodomestico from "./Cl_mElectrodomestico.js";
export default class Cl_mLineaMarron extends Cl_mElectrodomestico {
    constructor(data) {
        super({ codigo: data.codigo, precio: 0, tipo: data.tipo });
    }
    precioBase() {
        if (this.tipo === 1) { // TV
            return 200;
        }
        else if (this.tipo === 2) {
            return 100;
        }
        else if (this.tipo === 3) {
            return 150;
        }
        else {
            return 0;
        }
    }
    resta() {
        return this.precioFinal() - this.inicial();
    }
    inicial() {
        return this.precioBase() * 0.30;
    }
    // Lógica de giros
    nroGiros() {
        if (this.resta() <= 0) {
            return 0;
        }
        else if (this.resta() < 150) {
            return 12;
        }
        else {
            return 24;
        }
    }
    montoGiro() {
        let giros = this.nroGiros();
        return giros > 0 ? this.resta() / giros : 0;
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { linea: "Línea Marrón" });
    }
}
