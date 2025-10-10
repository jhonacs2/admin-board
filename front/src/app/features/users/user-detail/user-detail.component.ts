import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss']
})
export class UserDetailComponent implements OnInit {
  user = {
    id: 1,
    name: 'Juan Pérez',
    email: 'juan.perez@example.com',
    role: 'admin',
    status: 'active',
    phone: '+52 123 456 7890',
    address: 'Calle Principal #123, Ciudad, País',
    bio: 'Administrador del sistema con amplia experiencia en gestión de proyectos.',
    createdAt: '2024-01-15',
    lastLogin: '2024-01-20 10:30 AM',
    avatar: 'JP'
  };

  recentActivity = [
    { action: 'Creó un nuevo producto', date: '2024-01-20 10:30 AM' },
    { action: 'Actualizó el perfil', date: '2024-01-19 03:15 PM' },
    { action: 'Eliminó una orden', date: '2024-01-18 09:45 AM' }
  ];

  constructor() {}

  ngOnInit(): void {}

  editUser(): void {
    console.log('Edit user');
  }

  deleteUser(): void {
    console.log('Delete user');
  }
}
