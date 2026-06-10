import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-demo-binding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './demo-binding.html',
  styleUrl: './demo-binding.css'
})
export class DemoBindingComponent {
  titulo = 'Angular 22 en 2026';
  imagenUrl = 'https://angular.io/assets/images/logos/angular/angular.svg';
  contador = 0;
  textoInput = 'Escribe aquí...';
  estaActivo = true;

  incrementar() {
    this.contador++;
  }

  decrementar() {
    this.contador--;
  }

  alternarEstado() {
    this.estaActivo = !this.estaActivo;
  }

  mostrarMensaje() {
    alert(`¡Hola! El contador va en: ${this.contador}`);
  }
}