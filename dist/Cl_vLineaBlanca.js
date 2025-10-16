import Cl_vElectrodomestico from "./Cl_vElectrodomestico.js";
export default class Cl_vLineaBlanca extends Cl_vElectrodomestico {
    constructor() {
        super();
        this.divInPrecio = this.crearHTMLElement({ elementName: "divInPrecio" });
        this.divInTipo = this.crearHTMLElement({ elementName: "divInTipo" });
        this.btAceptarBlanca = this.crearHTMLButtonElement({
            elementName: "btAceptarLineaBlanca",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarLineaBlanca({
                    codigo: this.codigo,
                    precio: this.precio
                });
            },
        });
        this.btAceptarMarron = this.crearHTMLButtonElement({ elementName: "btAceptarLineaMarron" });
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreLinea: "Blanca" });
        this.divInPrecio.hidden = !ver;
        this.divInTipo.hidden = true;
        this.btAceptarBlanca.hidden = !ver;
        this.btAceptarMarron.hidden = true;
    }
}
