import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { FacturasService } from './facturas.service';
import { FacturasController } from './facturas.controller';
import { FacturaPdfService } from './factura-pdf.service';

import { Factura } from './entities/factura.entity';
import { DetalleFactura } from '../detalle-factura/entities/detalle-factura.entity';
import { Producto } from '../productos/entities/producto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Factura, DetalleFactura, Producto])],
  controllers: [FacturasController],
  providers: [FacturasService, FacturaPdfService],
})
export class FacturasModule {}
