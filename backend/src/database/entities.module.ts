import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Producto } from '../productos/entities/producto.entity';
import { Factura } from '../facturas/entities/factura.entity';
import { DetalleFactura } from '../detalle-factura/entities/detalle-factura.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Producto, Factura, DetalleFactura])],
  exports: [TypeOrmModule],
})
export class EntitiesModule {}
