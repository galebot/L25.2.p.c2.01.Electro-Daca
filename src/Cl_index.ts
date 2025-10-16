/**
⦁	ELECTRO-DACA
Una tienda que vende electrodomésticos a crédito, define
 ciertas políticas cuando otorga crédito a sus clientes.
  De cada electrodoméstico que vende se conocen los
   siguientes datos: código y tipo de línea del
    electrodoméstico (1. Línea Blanca, 2. Línea Marrón).
⦁	Todo electrodoméstico debe ser incrementado con 
un 25% de impuesto, para calcular su precio final.
⦁	Las políticas de crédito dependen de la línea del
 electrodoméstico, de tal manera que: 
Para Línea Blanca: 
⦁	La inicial que debe cancelar el cliente es el 50%
 del precio base del electrodoméstico. 
⦁	Si el monto que resta por pagar supera los $500,
 éste deberá ser pagado en 24 giros. Pero si el monto
  está entre $300 y $500, incluyendo ambos valores,
   deberá ser pagado en 12 giros y en caso contrario,
    deberá ser pagado en 6 giros. 
Para Línea Marrón: 
⦁	La inicial que debe cancelar es el 30% del precio 
base del electrodoméstico (1:TV=$200, 2:Cámara=$100,
 3:Sonido=$150). 
⦁	Si el monto que resta por pagar es inferior de $150,
 éste deberá ser pagado en 12 giros, y en caso contrario,
  deberá ser pagado en 24 giros. 
Elabore un programa haciendo uso de herencia, 
que permita obtener: 
⦁	Por cada electrodoméstico vendido: código,
 precio final, monto de la inicial, número de giros
  a cancelar y monto en $ de cada giro. 
⦁	Por la tienda: Tipo de electrodoméstico (en letras) 
que proporciona más dinero a la tienda por concepto de 
Inicial. Ejemplo (Línea Blanca, Línea Marrón o Por Igual).
 */
import Cl_mTienda from "./Cl_mTienda.js";
import Cl_controlador from "./Cl_controlador.js";
import Cl_vTienda from "./Cl_vTienda.js";
import { lineaBlanca, lineaMarron } from "./_data.js";

export default class Cl_index {
  private controlador: Cl_controlador;
  
  constructor() {
    let vista = new Cl_vTienda();
    let modelo = new Cl_mTienda();
    this.controlador = new Cl_controlador(modelo, vista);
    vista.controlador = this.controlador;
    vista.show(); 
    this.iniciarData();
  }
  
  iniciarData() {

    lineaBlanca.forEach(data => {
        this.controlador.procesarLineaBlanca(data);
    });

    lineaMarron.forEach(data => {
        this.controlador.procesarLineaMarron(data);
    });
  }
}