import { Producto } from './producto.model';

export interface DetalleFactura {
  producto: Producto;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Factura {
  id: number;
  numeroFactura: string;
  fecha: string;
  subtotal: number;
  iva: number;
  total: number;
  detalles: DetalleFactura[];
}
