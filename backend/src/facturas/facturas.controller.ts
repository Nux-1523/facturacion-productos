import { Controller, Get, Post, Body, Param, Res } from '@nestjs/common';
import type { Response } from 'express';

import { FacturasService } from './facturas.service';
import { FacturaPdfService } from './factura-pdf.service';
import { CreateFacturaDto } from './dto/create-factura.dto';

@Controller('facturas')
export class FacturasController {
  constructor(
    private readonly facturasService: FacturasService,
    private readonly facturaPdfService: FacturaPdfService,
  ) {}

  @Post()
  create(@Body() dto: CreateFacturaDto) {
    return this.facturasService.create(dto);
  }

  @Get()
  findAll() {
    return this.facturasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.facturasService.findOne(Number(id));
  }

  @Get(':id/pdf')
  async pdf(@Param('id') id: string, @Res() res: Response) {
    const buffer = await this.facturaPdfService.generarPdf(Number(id));

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=factura-${id}.pdf`,
    });

    res.send(buffer);
  }
}
