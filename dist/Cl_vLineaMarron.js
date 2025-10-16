import Cl_vElectrodomestico from "./Cl_vElectrodomestico.js";
export default class Cl_vLineaMarron extends Cl_vElectrodomestico {
    constructor() {
        super();
        this.divInPrecio = this.crearHTMLElement({ elementName: "divInPrecio" });
        this.divInTipo = this.crearHTMLElement({ elementName: "divInTipo" });
        this.btAceptarMarron = this.crearHTMLButtonElement({
            elementName: "btAceptarLineaMarron",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarLineaMarron({
                    codigo: this.codigo,
                    tipo: this.tipo
                });
            },
        });
        this.btAceptarBlanca = this.crearHTMLButtonElement({ elementName: "btAceptarLineaBlanca" });
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreLinea: "Marrón" });
        this.divInPrecio.hidden = true;
        this.divInTipo.hidden = !ver;
        this.btAceptarBlanca.hidden = true;
        this.btAceptarMarron.hidden = !ver;
    }
}
