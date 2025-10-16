import Cl_mElectrodomestico from "./Cl_mElectrodomestico.js";
export default class Cl_mLineaBlanca extends Cl_mElectrodomestico {
    constructor(data) {
        super({ codigo: data.codigo, precio: data.precio, tipo: 1 });
    }
    precioBase() {
        return this.precio;
    }
    inicial() {
        return this.precioBase() * 0.50;
    }
    resta() {
        return this.precioFinal() - this.inicial();
    }
    nroGiros() {
        if (this.resta() <= 0) {
            return 0;
        }
        else if (this.resta() > 500) {
            return 24;
        }
        else if (this.resta() >= 300 && this.resta() <= 500) {
            return 12;
        }
        else {
            return 6;
        }
    }
    montoGiro() {
        let giros = this.nroGiros();
        return giros > 0 ? this.resta() / giros : 0;
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { linea: "Línea Blanca" });
    }
}
