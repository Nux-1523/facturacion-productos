import { Routes } from '@angular/router';
import { FacturasComponent } from './features/facturas/facturas.component';

export const routes: Routes = [
  { path: '', redirectTo: 'facturas', pathMatch: 'full' },
  { path: 'facturas', component: FacturasComponent }
];

