import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-facturas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './facturas.component.html',
})
export class FacturasComponent implements OnInit {

  facturas: any[] = [];

  ngOnInit(): void {
    // prueba rápida (para verificar que renderiza)
    this.facturas = [
      { id: 1, numeroFactura: 'F001', fecha: '2026-06-29', total: 100 },
      { id: 2, numeroFactura: 'F002', fecha: '2026-06-29', total: 200 },
    ];
  }

  descargar(id: number) {
    console.log('PDF factura:', id);
  }
}

