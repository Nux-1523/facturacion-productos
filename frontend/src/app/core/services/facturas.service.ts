import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Factura } from '../../shared/models/factura.model';

@Injectable({
  providedIn: 'root',
})
export class FacturasService {
  private api = 'http://localhost:3000/api/facturas';

  constructor(private http: HttpClient) {}

  findAll(): Observable<Factura[]> {
    return this.http.get<Factura[]>(this.api);
  }

  findOne(id: number): Observable<Factura> {
    return this.http.get<Factura>(`${this.api}/${id}`);
  }

  descargarPdf(id: number) {
    window.open(`${this.api}/${id}/pdf`, '_blank');
  }
}
