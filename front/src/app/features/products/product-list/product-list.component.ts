import { Component } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {
  products = [
    { id: 1, name: 'Laptop HP', category: 'Electrónica', price: 899.00, stock: 15, status: 'active' },
    { id: 2, name: 'Mouse Logitech', category: 'Accesorios', price: 29.99, stock: 50, status: 'active' },
    { id: 3, name: 'Teclado Mecánico', category: 'Periféricos', price: 149.99, stock: 8, status: 'active' },
    { id: 4, name: 'Monitor Samsung', category: 'Electrónica', price: 299.00, stock: 0, status: 'out_of_stock' },
    { id: 5, name: 'Auriculares Sony', category: 'Accesorios', price: 79.99, stock: 25, status: 'active' }
  ];

  getStatusClass(status: string): string {
    return status === 'active' ? 'tag-secondary' : 'tag-destructive';
  }
}
