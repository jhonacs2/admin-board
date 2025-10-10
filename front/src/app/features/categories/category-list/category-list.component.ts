import { Component } from '@angular/core';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.scss']
})
export class CategoryListComponent {
  categories = [
    { id: 1, name: 'Electrónica', description: 'Dispositivos electrónicos', products: 45, status: 'active' },
    { id: 2, name: 'Accesorios', description: 'Accesorios y complementos', products: 120, status: 'active' },
    { id: 3, name: 'Periféricos', description: 'Teclados, mouse, etc.', products: 67, status: 'active' },
    { id: 4, name: 'Audio', description: 'Auriculares y altavoces', products: 32, status: 'active' }
  ];
}
