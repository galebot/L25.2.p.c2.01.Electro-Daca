export default class Cl_mElectrodomestico {
  public _codigo: number = 0;
  public _tipo: number = 0;
  public _precio: number = 0; 

  constructor({ codigo, tipo = 0, precio = 0 }: { codigo: number, tipo?: number, precio?: number }) {
    this._codigo = +codigo;
    this._tipo = +tipo;
    this._precio = +precio;
  }

  set codigo(codigo: number) { this._codigo = +codigo; }
  get codigo(): number { return this._codigo; }


  set tipo(tipo: number) { this._tipo = +tipo; }
  get tipo(): number { return this._tipo; }

  set precio(precio: number) { this._precio = +precio; }
  get precio(): number { return this._precio; }

  precioBase(): number {
    return this._precio;
  }

  precioFinal(): number {
    return this.precioBase() * 1.25;
  }
 
  inicial(): number { return 0; }
  nroGiros(): number { return 0; }

 
  resta(): number {
    return this.precioFinal() - this.inicial();
  }

  montoGiro(): number {
    let giros = this.nroGiros();

    if (giros > 0) {
      return this.resta() / giros;
    } else {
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