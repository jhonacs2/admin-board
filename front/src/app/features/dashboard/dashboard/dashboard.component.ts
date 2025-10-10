import {ChangeDetectionStrategy, Component, NgModule, OnInit} from '@angular/core';
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent implements OnInit {
  metrics = [
    {
      label: 'Ventas totales',
      value: '$45,231',
      trend: '+20.1%',
      trendType: 'positive',
      subtitle: 'vs mes anterior'
    },
    {
      label: 'Usuarios activos',
      value: '2,345',
      trend: '+12.5%',
      trendType: 'positive',
      subtitle: 'este mes'
    },
    {
      label: 'Órdenes',
      value: '892',
      trend: '-5.2%',
      trendType: 'negative',
      subtitle: 'vs semana anterior'
    },
    {
      label: 'Productos',
      value: '1,234',
      trend: '+3.7%',
      trendType: 'positive',
      subtitle: 'en inventario'
    }
  ];

  recentOrders = [
    {
      id: '#ORD-001',
      customer: 'Juan Pérez',
      product: 'Laptop HP',
      amount: '$899.00',
      status: 'completed',
      date: '2024-01-15'
    },
    {
      id: '#ORD-002',
      customer: 'María García',
      product: 'Mouse Logitech',
      amount: '$29.99',
      status: 'pending',
      date: '2024-01-15'
    },
    {
      id: '#ORD-003',
      customer: 'Carlos López',
      product: 'Teclado Mecánico',
      amount: '$149.99',
      status: 'processing',
      date: '2024-01-14'
    },
    {
      id: '#ORD-004',
      customer: 'Ana Martínez',
      product: 'Monitor Samsung',
      amount: '$299.00',
      status: 'completed',
      date: '2024-01-14'
    },
    {
      id: '#ORD-005',
      customer: 'Luis Rodríguez',
      product: 'Auriculares Sony',
      amount: '$79.99',
      status: 'cancelled',
      date: '2024-01-13'
    }
  ];

  topProducts = [
    {name: 'Laptop HP', sales: 234, revenue: '$210,366', trend: '+12%'},
    {name: 'Mouse Logitech', sales: 512, revenue: '$15,349', trend: '+8%'},
    {name: 'Teclado Mecánico', sales: 189, revenue: '$28,331', trend: '+5%'},
    {name: 'Monitor Samsung', sales: 145, revenue: '$43,355', trend: '-3%'},
    {name: 'Auriculares Sony', sales: 298, revenue: '$23,830', trend: '+15%'}
  ];

  constructor() {
  }

  ngOnInit(): void {
  }

  getStatusClass(status: string): string {
    const statusMap: any = {
      'completed': 'tag-secondary',
      'pending': 'tag-destructive',
      'processing': 'tag-accent',
      'cancelled': 'tag-default'
    };
    return statusMap[status] || 'tag-default';
  }

  getStatusLabel(status: string): string {
    const labelMap: any = {
      'completed': 'completado',
      'pending': 'pendiente',
      'processing': 'procesando',
      'cancelled': 'cancelado'
    };
    return labelMap[status] || status;
  }
}
