import Cl_mLineaMarron from "./Cl_mLineaMarron.js";
import Cl_mLineaBlanca from "./Cl_mLineaBlanca.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarLineaBlanca(data) {
        let mLineaBlanca = new Cl_mLineaBlanca(data);
        this.modelo.procesarElectrodomestico(mLineaBlanca);
        this.reportarElectrodomestico({ mElectrodomestico: mLineaBlanca });
    }
    procesarLineaMarron(data) {
        let mLineaMarron = new Cl_mLineaMarron(data);
        this.modelo.procesarElectrodomestico(mLineaMarron);
        this.reportarElectrodomestico({ mElectrodomestico: mLineaMarron });
    }
    reportarElectrodomestico({ mElectrodomestico }) {
        this.vista.reportarElectrodomestico({
            dataLinea: mElectrodomestico.toJSON(),
            electrodomesticoMasVendido: this.modelo.electrodomesticoMasVendido(),
        });
    }
}
