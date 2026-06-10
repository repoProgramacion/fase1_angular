import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe, LowerCasePipe, DecimalPipe, JsonPipe, NgClass, NgStyle, TitleCasePipe } from '@angular/common';
import { ReversoPipe } from '../reverso-pipe';

@Component({
  selector: 'app-directivas-pipes',
  standalone: true,
  imports: [
    CurrencyPipe,
    DatePipe,
    UpperCasePipe,
    LowerCasePipe,
    DecimalPipe,
    JsonPipe,
    TitleCasePipe,
    ReversoPipe,
    NgClass,
    NgStyle
  ],
  templateUrl: './directivas-pipes.html',
  styleUrl: './directivas-pipes.css'
})
export class DirectivasPipesComponent {
  estadoSistema = 'advertencia';
  progreso = 75;

  precio = 1234.56;
  fechaActual = new Date();
  nombreProducto = 'laptop gamer pro';
  pi = 3.14159265359;
  usuario = {
    nombre: 'Ana',
    rol: 'admin',
    activo: true,
    ultimoAcceso: new Date()
  };

  setEstado(estado: 'ok' | 'advertencia' | 'error') {
    this.estadoSistema = estado;
  }

  ajustarProgreso(cambio: number) {
    this.progreso = Math.max(0, Math.min(100, this.progreso + cambio));
  }
}