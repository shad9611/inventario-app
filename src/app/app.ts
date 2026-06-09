import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductoListaComponent } from './components/producto-lista/producto-lista.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductoListaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})
export class App {
  protected readonly title = signal('inventario-app');
}
