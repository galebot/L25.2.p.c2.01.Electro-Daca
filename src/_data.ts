interface iLineaBlanca {
  codigo: number;
  precio: number; 
}
interface iLineaMarron {
  codigo: number;
  tipo: number;
}
let lineaBlanca: iLineaBlanca[], lineaMarron: iLineaMarron[];
lineaBlanca = [
  { codigo: 222, precio: 1600},
  { codigo: 111, precio: 400},
  { codigo: 555, precio: 800},
  { codigo: 888, precio: 2000},
];
lineaMarron = [
  { codigo: 444, tipo: 1},
  { codigo: 333, tipo: 1},
  { codigo: 777, tipo: 2},
  { codigo: 666, tipo: 3},
];
export { lineaBlanca, lineaMarron, iLineaBlanca, iLineaMarron};