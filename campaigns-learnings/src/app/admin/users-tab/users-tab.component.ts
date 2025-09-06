import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AvatarModule } from 'primeng/avatar';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { UsersService, User } from '../../core/services/users.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-users-tab',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    AvatarModule,
    TagModule,
    DialogModule,
    SelectModule,
    TooltipModule
  ],
  template: `
    <div class="space-y-6">
      <!-- Header Section -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">Users</h2>
          <p class="text-gray-600 mt-1">Manage user accounts and permissions</p>
        </div>
        <button 
          (click)="showCreateDialog()"
          class="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          Add User
        </button>
      </div>

      <!-- Search and Filters -->
      <div class="bg-white rounded-lg border border-gray-200 p-4">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1">
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <input 
                type="text"
                [(ngModel)]="searchTerm"
                (input)="onSearch()"
                placeholder="Search users..."
                class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>
          <div class="flex gap-2">
            <select class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
              <option>All Roles</option>
              <option>Admin</option>
              <option>Member</option>
            </select>
            <select class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Users Table -->
      <div class="bg-white rounded-xl border border-gray-200 overflow-hidden" *ngIf="!loading && users.length > 0">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <!-- Table Header -->
            <thead class="bg-gray-50">
              <tr>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Joined
                </th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            
            <!-- Table Body -->
            <tbody class="bg-white divide-y divide-gray-200">
              <tr 
                *ngFor="let user of users" 
                class="hover:bg-gray-50 transition-colors duration-150"
              >
                <!-- User Info -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <div class="h-10 w-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {{ getInitials(user.name) }}
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ user.name }}</div>
                      <div class="text-sm text-gray-500">{{ user.email }}</div>
                    </div>
                  </div>
                </td>
                
                <!-- Role -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <span 
                    [class]="getRoleBadgeClass(user.role)"
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                  >
                    {{ user.role }}
                  </span>
                </td>
                
                <!-- Status -->
                <td class="px-6 py-4 whitespace-nowrap">
                  <span 
                    [class]="user.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                  >
                    <span 
                      [class]="user.isActive ? 'bg-green-400' : 'bg-gray-400'"
                      class="w-2 h-2 rounded-full mr-1.5"
                    ></span>
                    {{ user.isActive ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                
                <!-- Joined Date -->
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ formatDate(user.createdAt) }}
                </td>
                
                <!-- Actions -->
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex items-center space-x-2">
                    <!-- Manage Campaigns -->
                    <button 
                      (click)="manageCampaigns(user)"
                      class="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200"
                      pTooltip="Manage Campaigns"
                      tooltipPosition="top"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                      </svg>
                    </button>

                    <!-- Edit User -->
                    <button 
                      (click)="editUser(user)"
                      class="p-2 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-all duration-200"
                      pTooltip="Edit User"
                      tooltipPosition="top"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                    </button>

                    <!-- Delete User -->
                    <button 
                      (click)="deleteUser(user)"
                      class="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                      pTooltip="Delete User"
                      tooltipPosition="top"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="flex items-center justify-center py-12">
        <div class="flex items-center space-x-2">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span class="text-gray-600">Loading users...</span>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="!loading && users.length === 0" class="text-center py-12">
        <div class="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No users found</h3>
        <p class="text-gray-600 mb-6">Get started by adding your first user.</p>
        <button 
          (click)="showCreateDialog()"
          class="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          Add User
        </button>
      </div>

      <!-- Create/Edit User Modal -->
      <div 
        *ngIf="showEditDialog" 
        class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
        (click)="closeEditDialog()"
      >
        <div 
          class="relative top-10 mx-auto p-6 border w-full max-w-md shadow-lg rounded-xl bg-white"
          (click)="$event.stopPropagation()"
        >
          <!-- Modal Header -->
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-semibold text-gray-900">
              {{ editingUser ? 'Edit User' : 'Create User' }}
            </h3>
            <button 
              (click)="closeEditDialog()"
              class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <!-- Modal Form -->
          <form (ngSubmit)="saveUser()" #userForm="ngForm" class="space-y-6">
            <!-- Name Field -->
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input 
                type="text"
                id="name"
                name="name"
                [(ngModel)]="formData.name"
                required
                #name="ngModel"
                placeholder="Enter full name"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                [class.border-red-300]="name.invalid && name.touched"
                [class.focus:ring-red-500]="name.invalid && name.touched"
                [class.focus:border-red-500]="name.invalid && name.touched"
              />
              <p *ngIf="name.invalid && name.touched" class="mt-1 text-sm text-red-600">
                Name is required
              </p>
            </div>

            <!-- Email Field -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input 
                type="email"
                id="email"
                name="email"
                [(ngModel)]="formData.email"
                required
                email
                #email="ngModel"
                placeholder="Enter email address"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                [class.border-red-300]="email.invalid && email.touched"
                [class.focus:ring-red-500]="email.invalid && email.touched"
                [class.focus:border-red-500]="email.invalid && email.touched"
              />
              <p *ngIf="email.invalid && email.touched" class="mt-1 text-sm text-red-600">
                Valid email is required
              </p>
            </div>

            <!-- Role Field -->
            <div>
              <label for="role" class="block text-sm font-medium text-gray-700 mb-2">
                Role *
              </label>
              <select 
                id="role"
                name="role"
                [(ngModel)]="formData.role"
                required
                #role="ngModel"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                [class.border-red-300]="role.invalid && role.touched"
                [class.focus:ring-red-500]="role.invalid && role.touched"
                [class.focus:border-red-500]="role.invalid && role.touched"
              >
                <option value="">Select role</option>
                <option value="Admin">Admin</option>
                <option value="Member">Member</option>
                <option value="Viewer">Viewer</option>
              </select>
              <p *ngIf="role.invalid && role.touched" class="mt-1 text-sm text-red-600">
                Role is required
              </p>
            </div>

            <!-- Modal Actions -->
            <div class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
              <button 
                type="button"
                (click)="closeEditDialog()"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Cancel
              </button>
              <button 
                type="submit"
                [disabled]="userForm.invalid"
                class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <span *ngIf="!saving">
                  {{ editingUser ? 'Update User' : 'Create User' }}
                </span>
                <span *ngIf="saving" class="flex items-center">
                  <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Delete User Modal -->
      <div 
        *ngIf="showDeleteDialog" 
        class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
        (click)="closeDeleteDialog()"
      >
        <div 
          class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-xl bg-white"
          (click)="$event.stopPropagation()"
        >
          <!-- Modal Header -->
          <div class="flex items-center justify-center mb-6">
            <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
          </div>

          <!-- Modal Content -->
          <div class="text-center mb-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              Delete User
            </h3>
            <p class="text-sm text-gray-600 mb-4">
              Are you sure you want to delete 
              <span class="font-semibold text-gray-900">"{{ userToDelete?.name }}"</span>? 
              This action cannot be undone.
            </p>
            <div class="bg-red-50 border border-red-200 rounded-lg p-3">
              <div class="flex items-start">
                <svg class="w-5 h-5 text-red-400 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div class="text-left">
                  <p class="text-sm font-medium text-red-800">Warning</p>
                  <p class="text-xs text-red-700 mt-1">
                    All data associated with this user will be permanently removed.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Modal Actions -->
          <div class="flex items-center justify-end space-x-3">
            <button 
              type="button"
              (click)="closeDeleteDialog()"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
            >
              Cancel
            </button>
            <button 
              type="button"
              (click)="confirmDeleteUser()"
              class="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200"
            >
              <svg class="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
              Delete User
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class UsersTabComponent implements OnInit {
  users: User[] = [];
  loading = false;
  searchTerm = '';
  showDeleteDialog = false;
  userToDelete: User | null = null;
  
  showDialog = false;
  showEditDialog = false;
  editingUser: User | null = null;
  saving = false;
  formData: any = {
    name: '',
    email: '',
    role: ''
  };

  roleOptions = [
    { label: 'Admin', value: 'admin' },
    { label: 'Member', value: 'member' }
  ];

  constructor(
    private usersService: UsersService,
    private toast: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    // Mock data for now
    this.users = [
      {
        id: '1',
        name: 'John Admin',
        email: 'admin@example.com',
        role: 'admin',
        avatarUrl: 'https://via.placeholder.com/40',
        createdAt: '2024-01-01T00:00:00Z',
        isActive: true
      },
      {
        id: '2',
        name: 'Jane Member',
        email: 'member@example.com',
        role: 'member',
        avatarUrl: 'https://via.placeholder.com/40',
        createdAt: '2024-01-02T00:00:00Z',
        isActive: true
      }
    ];
    this.loading = false;
  }

  onSearch(): void {
    // Implement search logic
  }

  showCreateDialog(): void {
    this.editingUser = null;
    this.formData = {
      name: '',
      email: '',
      role: ''
    };
    this.showDialog = true;
  }

  editUser(user: User): void {
    this.editingUser = user;
    this.formData = {
      name: user.name,
      email: user.email,
      role: user.role
    };
    this.showEditDialog = true;
  }

  manageCampaigns(user: User): void {
    this.toast.info(`Managing campaigns for ${user.name}`, 'Manage Campaigns');
  }

  deleteUser(user: User): void {
    this.userToDelete = user;
    this.showDeleteDialog = true;
  }

  closeDeleteDialog(): void {
    this.showDeleteDialog = false;
    this.userToDelete = null;
  }

  confirmDeleteUser(): void {
    if (this.userToDelete) {
      // TODO: Implement actual delete API call
      this.toast.success('User has been permanently deleted from the system.', 'User Deleted');
      this.loadUsers();
      this.closeDeleteDialog();
    }
  }

  saveUser(): void {
    if (this.editingUser) {
      this.updateUser();
    } else {
      this.createUser();
    }
  }

  createUser(): void {
    // TODO: Implement create user
    this.toast.success('New user has been successfully created and added to the system.', 'User Created');
    this.closeEditDialog();
    this.loadUsers();
  }

  updateUser(): void {
    // TODO: Implement update user
    this.toast.success('User information has been successfully updated.', 'User Updated');
    this.closeEditDialog();
    this.loadUsers();
  }

  closeEditDialog(): void {
    this.showEditDialog = false;
    this.editingUser = null;
    this.formData = {
      name: '',
      email: '',
      role: ''
    };
  }

  closeDialog(): void {
    this.showDialog = false;
    this.editingUser = null;
    this.formData = {
      name: '',
      email: '',
      role: ''
    };
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getRoleBadgeClass(role: string): string {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800';
      case 'member':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }
}
