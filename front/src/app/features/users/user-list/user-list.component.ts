import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users = [
    {
      id: 1,
      name: 'Juan Pérez',
      email: 'juan.perez@example.com',
      role: 'admin',
      status: 'active',
      createdAt: '2024-01-15',
      avatar: 'JP'
    },
    {
      id: 2,
      name: 'María García',
      email: 'maria.garcia@example.com',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-14',
      avatar: 'MG'
    },
    {
      id: 3,
      name: 'Carlos López',
      email: 'carlos.lopez@example.com',
      role: 'user',
      status: 'inactive',
      createdAt: '2024-01-13',
      avatar: 'CL'
    },
    {
      id: 4,
      name: 'Ana Martínez',
      email: 'ana.martinez@example.com',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-12',
      avatar: 'AM'
    },
    {
      id: 5,
      name: 'Luis Rodríguez',
      email: 'luis.rodriguez@example.com',
      role: 'admin',
      status: 'active',
      createdAt: '2024-01-11',
      avatar: 'LR'
    }
  ];

  filteredUsers = [...this.users];
  searchTerm = '';
  selectedRole = 'all';
  selectedStatus = 'all';
  currentPage = 1;
  itemsPerPage = 10;
  selectedUsers: number[] = [];

  constructor() {}

  ngOnInit(): void {}

  filterUsers(): void {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           user.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesRole = this.selectedRole === 'all' || user.role === this.selectedRole;
      const matchesStatus = this.selectedStatus === 'all' || user.status === this.selectedStatus;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  getRoleClass(role: string): string {
    return role === 'admin' ? 'tag-primary' : 'tag-default';
  }

  getStatusClass(status: string): string {
    return status === 'active' ? 'tag-secondary' : 'tag-destructive';
  }

  getRoleLabel(role: string): string {
    const labels: any = {
      'admin': 'Administrador',
      'user': 'Usuario'
    };
    return labels[role] || role;
  }

  getStatusLabel(status: string): string {
    const labels: any = {
      'active': 'Activo',
      'inactive': 'Inactivo'
    };
    return labels[status] || status;
  }

  toggleUserSelection(userId: number): void {
    const index = this.selectedUsers.indexOf(userId);
    if (index > -1) {
      this.selectedUsers.splice(index, 1);
    } else {
      this.selectedUsers.push(userId);
    }
  }

  isUserSelected(userId: number): boolean {
    return this.selectedUsers.includes(userId);
  }

  deleteUser(userId: number): void {
    console.log('Delete user', userId);
  }

  editUser(userId: number): void {
    console.log('Edit user', userId);
  }

  viewUser(userId: number): void {
    console.log('View user', userId);
  }
}
