import { Routes } from '@angular/router';
import { SaludoComponent } from './saludo/saludo';
import { DemoBindingComponent } from './demo-binding/demo-binding';
import { ControlFlowComponent } from './control-flow/control-flow';
import { DirectivasPipesComponent } from './directivas-pipes/directivas-pipes';

export const routes: Routes = [
  { path: '', redirectTo: 'leccion1', pathMatch: 'full' },
  { path: 'leccion1', component: SaludoComponent },
  { path: 'leccion2', component: DemoBindingComponent },
  { path: 'leccion3', component: ControlFlowComponent },
  { path: 'leccion4', component: DirectivasPipesComponent },
];