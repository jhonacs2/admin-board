import { Component } from '@angular/core';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss']
})
export class OrderListComponent {
  orders = [
    { id: '#ORD-001', customer: 'Juan Pérez', total: 899.00, status: 'completed', date: '2024-01-15', items: 3 },
    { id: '#ORD-002', customer: 'María García', total: 29.99, status: 'pending', date: '2024-01-15', items: 1 },
    { id: '#ORD-003', customer: 'Carlos López', total: 149.99, status: 'processing', date: '2024-01-14', items: 2 },
    { id: '#ORD-004', customer: 'Ana Martínez', total: 299.00, status: 'completed', date: '2024-01-14', items: 1 },
    { id: '#ORD-005', customer: 'Luis Rodríguez', total: 79.99, status: 'cancelled', date: '2024-01-13', items: 1 }
  ];

  getStatusClass(status: string): string {
    const map: any = {
      'completed': 'tag-secondary',
      'pending': 'tag-destructive',
      'processing': 'tag-accent',
      'cancelled': 'tag-default'
    };
    return map[status];
  }

  getStatusLabel(status: string): string {
    const map: any = {
      'completed': 'Completado',
      'pending': 'Pendiente',
      'processing': 'Procesando',
      'cancelled': 'Cancelado'
    };
    return map[status];
  }
}
