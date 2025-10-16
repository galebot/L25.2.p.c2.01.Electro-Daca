import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vElectrodomestico extends Cl_vGeneral {
    constructor() {
        super({ formName: "electrodomesticoForm" });
        this.lblLinea = this.crearHTMLElement({ elementName: "lblTipo" });
        this.inCodigo = this.crearHTMLInputElement({ elementName: "inCodigo" });
        this.inPrecio = this.crearHTMLInputElement({ elementName: "inPrecio" });
        this.inTipo = this.crearHTMLInputElement({ elementName: "inTipo" });
        this.btCancelar = this.crearHTMLButtonElement({
            elementName: "btCancelar",
            onclick: () => {
                var _a;
                this.show({ ver: false });
                (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.vista.show();
            },
        });
    }
    get codigo() { return +this.inCodigo.value; }
    get precio() { return +this.inPrecio.value; }
    get tipo() { return +this.inTipo.value; }
    show({ ver = true, nombreLinea = "" } = { ver: true }) {
        super.show({ ver });
        this.lblLinea.innerHTML = nombreLinea;
        this.inCodigo.value = "";
        this.inPrecio.value = "";
        this.inTipo.value = "";
        this.inCodigo.focus();
    }
}
