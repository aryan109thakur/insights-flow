import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { AuthService, User } from '../core/services/auth.service';

@Component({
  selector: 'app-app-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MenubarModule,
    ButtonModule,
    AvatarModule,
    MenuModule
  ],
  template: `
    <div class="app-shell">
      <!-- Left Sidebar -->
      <div class="sidebar">
        <div class="sidebar-header">
          <div class="app-logo">
            <h2>Campaigns & Learnings</h2>
          </div>
        </div>
        
        <div class="sidebar-menu">
          <div class="menu-section" *ngFor="let item of menuItems">
            <div class="menu-item" 
                 [class.active]="isActiveRoute(item.routerLink)"
                 (click)="navigateTo(item.routerLink)"
                 *ngIf="item.routerLink">
              <i [class]="item.icon"></i>
              <span>{{ item.label }}</span>
            </div>
            
            <div class="menu-group" *ngIf="item.items">
              <div class="menu-group-header">
                <i [class]="item.icon"></i>
                <span>{{ item.label }}</span>
              </div>
              <div class="menu-group-items">
                <div class="menu-item sub-item"
                     [class.active]="isActiveRoute(subItem.routerLink)"
                     (click)="navigateTo(subItem.routerLink)"
                     *ngFor="let subItem of item.items">
                  <i [class]="subItem.icon"></i>
                  <span>{{ subItem.label }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="sidebar-footer">
          <div class="user-info">
            <p-avatar 
              [image]="currentUser?.avatarUrl" 
              [label]="getInitials(currentUser?.name)"
              shape="circle"
              class="user-avatar"
            ></p-avatar>
            <div class="user-details">
              <span class="user-name">{{ currentUser?.name }}</span>
              <span class="user-role">{{ currentUser?.role }}</span>
            </div>
            <p-button 
              icon="pi pi-sign-out" 
              [text]="true"
              (onClick)="logout()"
              pTooltip="Logout"
              class="logout-btn"
            ></p-button>
          </div>
        </div>
      </div>
      
      <!-- Main Content Area -->
      <div class="main-content">
        <div class="content-wrapper">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .app-shell {
      min-height: 100vh;
      display: flex;
      background: #f8f9fa;
    }

    /* Left Sidebar */
    .sidebar {
      width: 280px;
      background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
      border-right: 1px solid #e2e8f0;
      box-shadow: 4px 0 12px rgba(0, 0, 0, 0.05);
      display: flex;
      flex-direction: column;
      position: fixed;
      height: 100vh;
      left: 0;
      top: 0;
      z-index: 1000;
    }

    .sidebar-header {
      padding: 2rem 1.5rem;
      border-bottom: 1px solid #e2e8f0;
      background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
      color: white;
    }

    .app-logo h2 {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 700;
      text-align: center;
    }

    /* Sidebar Menu */
    .sidebar-menu {
      flex: 1;
      padding: 1.5rem 0;
      overflow-y: auto;
    }

    .menu-section {
      margin-bottom: 0.5rem;
    }

    .menu-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.5rem;
      color: #64748b;
      cursor: pointer;
      transition: all 0.3s ease;
      border-left: 3px solid transparent;
      font-weight: 500;
    }

    .menu-item:hover {
      background: rgba(30, 64, 175, 0.1);
      color: #1e40af;
      border-left-color: #1e40af;
      transform: translateX(4px);
    }

    .menu-item.active {
      background: linear-gradient(135deg, rgba(30, 64, 175, 0.1) 0%, rgba(30, 58, 138, 0.1) 100%);
      color: #1e40af;
      border-left-color: #1e40af;
      font-weight: 600;
    }

    .menu-item i {
      font-size: 1.1rem;
      width: 20px;
      text-align: center;
    }

    .menu-item span {
      font-size: 0.9rem;
    }

    /* Menu Groups */
    .menu-group {
      margin-bottom: 1rem;
    }

    .menu-group-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem 1.5rem;
      color: #374151;
      font-weight: 600;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      background: rgba(30, 64, 175, 0.05);
      border-left: 3px solid #1e40af;
    }

    .menu-group-items {
      padding-left: 0.5rem;
    }

    .sub-item {
      padding-left: 3rem !important;
      font-size: 0.85rem;
    }

    /* Sidebar Footer */
    .sidebar-footer {
      padding: 1.5rem;
      border-top: 1px solid #e2e8f0;
      background: rgba(248, 250, 252, 0.8);
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.5rem;
      border-radius: 8px;
      transition: background-color 0.2s ease;
    }

    .user-info:hover {
      background: rgba(30, 64, 175, 0.05);
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      flex-shrink: 0;
    }

    .user-details {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }

    .user-name {
      font-weight: 600;
      color: #1f2937;
      font-size: 0.9rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-role {
      font-size: 0.75rem;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .logout-btn {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      transition: all 0.2s ease;
    }

    .logout-btn:hover {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }

    /* Main Content */
    .main-content {
      flex: 1;
      margin-left: 280px;
      min-height: 100vh;
      background: #f8f9fa;
    }

    .content-wrapper {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .sidebar {
        width: 240px;
      }
      
      .main-content {
        margin-left: 240px;
      }
    }

    @media (max-width: 768px) {
      .sidebar {
        width: 100%;
        transform: translateX(-100%);
        transition: transform 0.3s ease;
      }
      
      .sidebar.open {
        transform: translateX(0);
      }
      
      .main-content {
        margin-left: 0;
        padding: 1rem;
      }
      
      .content-wrapper {
        padding: 1rem;
      }
    }

    /* Custom Scrollbar for Sidebar */
    .sidebar-menu::-webkit-scrollbar {
      width: 4px;
    }

    .sidebar-menu::-webkit-scrollbar-track {
      background: transparent;
    }

    .sidebar-menu::-webkit-scrollbar-thumb {
      background: rgba(30, 64, 175, 0.3);
      border-radius: 2px;
    }

    .sidebar-menu::-webkit-scrollbar-thumb:hover {
      background: rgba(30, 64, 175, 0.5);
    }
  `]
})
export class AppShellComponent implements OnInit {
  currentUser: User | null = null;
  menuItems: any[] = [];

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.auth.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.updateMenuItems();
    });
  }

  private updateMenuItems(): void {
    if (!this.currentUser) return;

    this.menuItems = [
      {
        label: 'Log Learning',
        icon: 'pi pi-plus',
        routerLink: '/app/log-learning'
      },
      {
        label: 'AAR Themes',
        icon: 'pi pi-list',
        routerLink: '/app/aar-themes'
      },
      {
        label: 'Common Themes',
        icon: 'pi pi-globe',
        routerLink: '/app/common-themes'
      }
    ];

    // Add admin menu if user is admin
    if (this.currentUser.role === 'admin') {
      this.menuItems.unshift({
        label: 'Admin',
        icon: 'pi pi-cog',
        items: [
          {
            label: 'Campaigns',
            icon: 'pi pi-briefcase',
            routerLink: '/admin/campaigns'
          },
          {
            label: 'Users',
            icon: 'pi pi-users',
            routerLink: '/admin/users'
          }
        ]
      });
    }
  }

  getInitials(name?: string): string {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  isActiveRoute(route: string): boolean {
    return this.router.url === route;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
