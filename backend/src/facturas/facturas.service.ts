import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Factura } from './entities/factura.entity';
import { DetalleFactura } from '../detalle-factura/entities/detalle-factura.entity';
import { Producto } from '../productos/entities/producto.entity';
import { CreateFacturaDto } from './dto/create-factura.dto';

@Injectable()
export class FacturasService {
  constructor(
    @InjectRepository(Factura)
    private readonly facturaRepository: Repository<Factura>,

    @InjectRepository(DetalleFactura)
    private readonly detalleRepository: Repository<DetalleFactura>,

    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  async create(data: CreateFacturaDto): Promise<Factura> {
    const numeroFactura = `FAC-${Date.now()}`;

    let subtotalGeneral = 0;
    const detalles: DetalleFactura[] = [];

    for (const item of data.productos) {
      const producto = await this.productoRepository.findOne({
        where: { id: item.productoId },
      });

      if (!producto) {
        throw new NotFoundException(
          `Producto ${item.productoId} no encontrado`,
        );
      }

      const subtotal = Number(producto.precio) * item.cantidad;

      const detalle = this.detalleRepository.create({
        producto,
        cantidad: item.cantidad,
        precioUnitario: Number(producto.precio),
        subtotal,
      });

      subtotalGeneral += subtotal;
      detalles.push(detalle);
    }

    const iva = subtotalGeneral * 0.15;
    const total = subtotalGeneral + iva;

    const factura = this.facturaRepository.create({
      numeroFactura,
      fecha: new Date(),
      subtotal: subtotalGeneral,
      iva,
      total,
    });

    const facturaGuardada = await this.facturaRepository.save(factura);

    for (const detalle of detalles) {
      detalle.factura = facturaGuardada;
      await this.detalleRepository.save(detalle);
    }

    return facturaGuardada;
  }

  async findAll(): Promise<Factura[]> {
    return this.facturaRepository.find({
      relations: {
        detalles: true,
      },
    });
  }

  async findOne(id: number): Promise<Factura> {
    const factura = await this.facturaRepository.findOne({
      where: { id },
      relations: {
        detalles: true,
      },
    });

    if (!factura) {
      throw new NotFoundException(`Factura ${id} no encontrada`);
    }

    return factura;
  }
}
