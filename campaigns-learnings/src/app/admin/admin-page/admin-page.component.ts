import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabsModule } from 'primeng/tabs';
import { CampaignsTabComponent } from '../campaigns-tab/campaigns-tab.component';
import { UsersTabComponent } from '../users-tab/users-tab.component';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [
    CommonModule,
    TabsModule,
    CampaignsTabComponent,
    UsersTabComponent
  ],
  template: `
    <div class="admin-page">
      <div class="page-header">
        <h1>Admin Dashboard</h1>
        <p>Manage campaigns and users</p>
      </div>
      
      <p-tabs>
        <p-tabpanels>
          <p-tabpanel header="Campaigns" leftIcon="pi pi-briefcase">
            <app-campaigns-tab></app-campaigns-tab>
          </p-tabpanel>
          
          <p-tabpanel header="Users" leftIcon="pi pi-users">
            <app-users-tab></app-users-tab>
          </p-tabpanel>
        </p-tabpanels>
      </p-tabs>
    </div>
  `,
  styles: [`
    .admin-page {
      max-width: 1200px;
      margin: 0 auto;
    }

    .page-header {
      margin-bottom: 2rem;
    }

    .page-header h1 {
      margin: 0 0 0.5rem 0;
      color: #2c3e50;
      font-size: 2rem;
    }

    .page-header p {
      margin: 0;
      color: #7f8c8d;
      font-size: 1rem;
    }
  `]
})
export class AdminPageComponent {}
