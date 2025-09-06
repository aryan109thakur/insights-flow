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
    SelectModule
  ],
  template: `
    <div class="users-tab">
      <div class="tab-header">
        <div class="search-section">
          <input 
            pInputText 
            [(ngModel)]="searchTerm"
            (input)="onSearch()"
            placeholder="Search users..."
            class="search-input"
          />
        </div>
        <div class="actions-section">
          <p-button 
            label="Add User"
            icon="pi pi-plus"
            (onClick)="showCreateDialog()"
          ></p-button>
        </div>
      </div>

      <p-table 
        [value]="users" 
        [loading]="loading"
        [paginator]="true"
        [rows]="20"
        styleClass="p-datatable-sm"
      >
        <ng-template pTemplate="header">
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </ng-template>
        
        <ng-template pTemplate="body" let-user>
          <tr>
            <td>
              <div class="user-info">
                <p-avatar 
                  [image]="user.avatarUrl" 
                  [label]="getInitials(user.name)"
                  size="normal"
                  shape="circle"
                ></p-avatar>
                <span class="user-name">{{ user.name }}</span>
              </div>
            </td>
            <td>{{ user.email }}</td>
            <td>
              <p-tag 
                [value]="user.role"
                [severity]="user.role === 'admin' ? 'danger' : 'info'"
              ></p-tag>
            </td>
            <td>{{ formatDate(user.createdAt) }}</td>
            <td>
              <div class="action-buttons">
                <p-button 
                  icon="pi pi-pencil"
                  [text]="true"
                  size="small"
                  (onClick)="editUser(user)"
                  pTooltip="Edit User"
                ></p-button>
                <p-button 
                  icon="pi pi-users"
                  [text]="true"
                  size="small"
                  (onClick)="manageCampaigns(user)"
                  pTooltip="Manage Campaigns"
                ></p-button>
              </div>
            </td>
          </tr>
        </ng-template>
      </p-table>

      <!-- Create/Edit User Dialog -->
      <p-dialog 
        [visible]="showDialog"
        [modal]="true"
        [closable]="true"
        [draggable]="false"
        [resizable]="false"
        [header]="editingUser ? 'Edit User' : 'Add User'"
        (onHide)="closeDialog()"
        styleClass="user-dialog"
      >
        <form (ngSubmit)="saveUser()" #userForm="ngForm">
          <div class="form-group">
            <label for="name">Full Name *</label>
            <input 
              pInputText 
              id="name"
              name="name"
              [(ngModel)]="userForm.name"
              required
              #name="ngModel"
              [class.ng-invalid]="name.invalid && name.touched"
              placeholder="Enter full name"
            />
            <small *ngIf="name.invalid && name.touched" class="error">
              Name is required
            </small>
          </div>

          <div class="form-group">
            <label for="email">Email *</label>
            <input 
              pInputText 
              id="email"
              name="email"
              type="email"
              [(ngModel)]="formData.email"
              required
              email
              #email="ngModel"
              [class.ng-invalid]="email.invalid && email.touched"
              placeholder="Enter email address"
            />
            <small *ngIf="email.invalid && email.touched" class="error">
              Valid email is required
            </small>
          </div>

          <div class="form-group">
            <label for="role">Role *</label>
            <p-select 
              id="role"
              name="role"
              [(ngModel)]="formData.role"
              [options]="roleOptions"
              required
              #role="ngModel"
              [class.ng-invalid]="role.invalid && role.touched"
              placeholder="Select role"
            ></p-select>
            <small *ngIf="role.invalid && role.touched" class="error">
              Role is required
            </small>
          </div>
        </form>

        <ng-template pTemplate="footer">
          <div class="dialog-footer">
            <p-button 
              label="Cancel"
              [text]="true"
              (onClick)="closeDialog()"
            ></p-button>
            <p-button 
              [label]="editingUser ? 'Update' : 'Create'"
              (onClick)="saveUser()"
              [disabled]="userForm.invalid"
            ></p-button>
          </div>
        </ng-template>
      </p-dialog>
    </div>
  `,
  styles: [`
    .users-tab {
      padding: 1rem;
    }

    .tab-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      gap: 1rem;
    }

    .search-section {
      flex: 1;
      max-width: 300px;
    }

    .search-input {
      width: 100%;
    }

    .actions-section {
      display: flex;
      gap: 0.5rem;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .user-name {
      font-weight: 500;
      color: #2c3e50;
    }

    .action-buttons {
      display: flex;
      gap: 0.25rem;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #2c3e50;
    }

    .form-group input,
    .form-group ::ng-deep .p-dropdown {
      width: 100%;
    }

    .error {
      color: #e74c3c;
      font-size: 0.8rem;
      margin-top: 0.25rem;
      display: block;
    }

    .dialog-footer {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
  `]
})
export class UsersTabComponent implements OnInit {
  users: User[] = [];
  loading = false;
  searchTerm = '';
  
  showDialog = false;
  editingUser: User | null = null;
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
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        id: '2',
        name: 'Jane Member',
        email: 'member@example.com',
        role: 'member',
        avatarUrl: 'https://via.placeholder.com/40',
        createdAt: '2024-01-02T00:00:00Z'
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
    this.showDialog = true;
  }

  manageCampaigns(user: User): void {
    this.toast.info(`Managing campaigns for ${user.name}`, 'Manage Campaigns');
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
    this.closeDialog();
    this.loadUsers();
  }

  updateUser(): void {
    // TODO: Implement update user
    this.toast.success('User information has been successfully updated.', 'User Updated');
    this.closeDialog();
    this.loadUsers();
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

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }
}
