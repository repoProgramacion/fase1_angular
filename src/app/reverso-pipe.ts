import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverso',
  standalone: true
})
export class ReversoPipe implements PipeTransform {
  transform(valor: string): string {
    return valor.split('').reverse().join('');
  }
}