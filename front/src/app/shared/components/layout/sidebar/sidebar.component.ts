import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  isCollapsed = false;

  menuItems = [
    {
      icon: 'layout-dashboard',
      label: 'Dashboard',
      route: '/dashboard',
      active: true
    },
    {
      icon: 'users',
      label: 'Usuarios',
      route: '/users',
      active: false,
      children: [
        { label: 'Lista de usuarios', route: '/users/list' },
        { label: 'Nuevo usuario', route: '/users/new' }
      ]
    },
    {
      icon: 'package',
      label: 'Productos',
      route: '/products',
      active: false,
      children: [
        { label: 'Lista de productos', route: '/products/list' },
        { label: 'Nuevo producto', route: '/products/new' }
      ]
    },
    {
      icon: 'folder',
      label: 'Categorías',
      route: '/categories',
      active: false,
      children: [
        { label: 'Lista de categorías', route: '/categories/list' },
        { label: 'Nueva categoría', route: '/categories/new' }
      ]
    },
    {
      icon: 'shopping-cart',
      label: 'Órdenes',
      route: '/orders',
      active: false,
      children: [
        { label: 'Lista de órdenes', route: '/orders/list' }
      ]
    },
    {
      icon: 'settings',
      label: 'Configuración',
      route: '/settings',
      active: false
    }
  ];

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }

  toggleSubmenu(item: any): void {
    if (item.children) {
      item.expanded = !item.expanded;
    }
  }
}
