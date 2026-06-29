import { Injectable } from '@nestjs/common';
import * as puppeteer from 'puppeteer';
import { FacturasService } from './facturas.service';
import { Factura } from './entities/factura.entity';

@Injectable()
export class FacturaPdfService {
  constructor(private readonly facturasService: FacturasService) {}

  async generarPdf(id: number): Promise<Buffer> {
    const factura = await this.facturasService.findOne(id);

    const html = this.buildHtml(factura);

    const browser = await puppeteer.launch({
      headless: true,
    });

    const page = await browser.newPage();

    await page.setContent(html, {
      waitUntil: 'load', // FIX TS2322 (no networkidle0)
    });

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
    });

    await browser.close();

    return Buffer.from(pdf);
  }

  private buildHtml(factura: Factura): string {
    return `
      <html>
        <body>
          <h2>Factura ${factura.numeroFactura}</h2>
          <p>Fecha: ${factura.fecha.toISOString()}</p>

          <table border="1" width="100%">
            <tr>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Precio</th>
              <th>Subtotal</th>
            </tr>

            ${factura.detalles
              .map(
                (d) => `
                <tr>
                  <td>${d.producto.nombre}</td>
                  <td>${d.cantidad}</td>
                  <td>${d.precioUnitario}</td>
                  <td>${d.subtotal}</td>
                </tr>
              `,
              )
              .join('')}
          </table>

          <h3>Total: ${factura.total}</h3>
        </body>
      </html>
    `;
  }
}
