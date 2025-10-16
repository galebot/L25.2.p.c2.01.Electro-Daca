export default class Cl_mElectrodomestico {
    constructor({ codigo, tipo = 0, precio = 0 }) {
        this._codigo = 0;
        this._tipo = 0;
        this._precio = 0;
        this._codigo = +codigo;
        this._tipo = +tipo;
        this._precio = +precio;
    }
    set codigo(codigo) { this._codigo = +codigo; }
    get codigo() { return this._codigo; }
    set tipo(tipo) { this._tipo = +tipo; }
    get tipo() { return this._tipo; }
    set precio(precio) { this._precio = +precio; }
    get precio() { return this._precio; }
    precioBase() {
        return this._precio;
    }
    precioFinal() {
        return this.precioBase() * 1.25;
    }
    inicial() { return 0; }
    nroGiros() { return 0; }
    resta() {
        return this.precioFinal() - this.inicial();
    }
    montoGiro() {
        let giros = this.nroGiros();
        if (giros > 0) {
            return this.resta() / giros;
        }
        else {
            return 0;
        }
    }
    toJSON() {
        return {
            codigo: this.codigo,
            tipo: this.tipo,
            precioBase: this.precioBase(),
            precioFinal: this.precioFinal(),
            inicial: this.inicial(),
            nroGiros: this.nroGiros(),
            montoGiro: this.montoGiro(),
            linea: "General",
            resta: this.resta(),
        };
    }
}
