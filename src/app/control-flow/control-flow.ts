import { Component } from '@angular/core';

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  disponible: boolean;
  categoria: 'tecnologia' | 'hogar' | 'deportes';
}

@Component({
  selector: 'app-control-flow',
  standalone: true,
  imports: [],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css'
})
export class ControlFlowComponent {
  usuarioLogueado = true;
  nombreUsuario = 'Carlos';
  edad = 17;

  productos: Producto[] = [
    { id: 1, nombre: 'Laptop Gamer', precio: 1200, disponible: true, categoria: 'tecnologia' },
    { id: 2, nombre: 'Silla Ergonómica', precio: 300, disponible: true, categoria: 'hogar' },
    { id: 3, nombre: 'Balón de Fútbol', precio: 45, disponible: false, categoria: 'deportes' },
    { id: 4, nombre: 'Monitor 4K', precio: 500, disponible: true, categoria: 'tecnologia' },
    { id: 5, nombre: 'Mancuernas', precio: 80, disponible: true, categoria: 'deportes' }
  ];

  vistaActual: 'lista' | 'grid' | 'tabla' = 'lista';

  cambiarVista(vista: 'lista' | 'grid' | 'tabla') {
    this.vistaActual = vista;
  }

  toggleLogin() {
    this.usuarioLogueado = !this.usuarioLogueado;
  }
}