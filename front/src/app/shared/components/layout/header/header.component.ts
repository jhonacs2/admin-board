import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  isDarkMode = true;
  showUserMenu = false;
  showNotifications = false;

  notifications = [
    {
      id: 1,
      title: 'Nuevo pedido #1234',
      message: 'Se ha recibido un nuevo pedido',
      time: 'Hace 5 min',
      unread: true
    },
    {
      id: 2,
      title: 'Usuario registrado',
      message: 'Nuevo usuario: john@example.com',
      time: 'Hace 1 hora',
      unread: true
    },
    {
      id: 3,
      title: 'Producto actualizado',
      message: 'Laptop HP actualizada',
      time: 'Hace 2 horas',
      unread: false
    }
  ];

  get unreadCount(): number {
    return this.notifications.filter(n => n.unread).length;
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
    if (this.showUserMenu) {
      this.showNotifications = false;
    }
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    if (this.showNotifications) {
      this.showUserMenu = false;
    }
  }

  logout(): void {
    // Implementar logout
    console.log('Logout');
  }
}
