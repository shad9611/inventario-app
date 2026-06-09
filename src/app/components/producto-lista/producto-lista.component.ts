import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { TableComponent } from '../../../shared/table/table.component';
import { Producto } from '../../producto';
import { ProductoService } from '../../producto.service';

@Component({
  selector: 'app-producto-lista',
  imports: [TableComponent],
  standalone: true,
  templateUrl: './producto-lista.component.html',
  styleUrl: './producto-lista.css',
  providers: [ProductoService]
})
export class ProductoListaComponent implements OnInit {
  private readonly productService = inject(ProductoService)
  products = signal<Producto[]>([])
  columns = computed(() => [
    { key: 'idProducto', label: 'ID' },
    { key: 'descripcion', label: 'Descripcion del producto' },
    { key: 'precio', label: 'Precio' },
    { key: 'existencia', label: 'Existencias' },
  ])

  async ngOnInit() {
    const data = await this.productService.getProducts()
    console.log(data)
    this.products.set(data);
  }



}
