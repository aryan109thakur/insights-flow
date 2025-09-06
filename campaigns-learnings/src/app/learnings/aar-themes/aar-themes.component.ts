import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { SelectModule } from 'primeng/select';
import { LearningsService, Learning } from '../../core/services/learnings.service';
import { CampaignsService, Campaign } from '../../core/services/campaigns.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { ConfirmService } from '../../core/services/confirm.service';

@Component({
  selector: 'app-aar-themes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    InputTextModule,
    ButtonModule,
    AvatarModule,
    TagModule,
    DialogModule,
    SelectModule
  ],
  template: `
    <div class="aar-themes">
      <div class="page-header">
        <h1>AAR Themes</h1>
        <p>Review and manage learning insights</p>
      </div>

      <div class="filters-section">
        <div class="filter-group">
          <label for="campaign-filter">Campaign</label>
          <p-select 
            id="campaign-filter"
            [(ngModel)]="selectedCampaignId"
            [options]="campaignOptions"
            placeholder="All Campaigns"
            optionLabel="name"
            optionValue="id"
            (onChange)="onCampaignChange()"
          ></p-select>
        </div>
        
        <div class="filter-group">
          <label for="search">Search</label>
          <input 
            pInputText 
            id="search"
            [(ngModel)]="searchTerm"
            (input)="onSearch()"
            placeholder="Search learnings..."
          />
        </div>
      </div>

      <div class="learnings-grid">
        <p-card 
          *ngFor="let learning of learnings" 
          class="learning-card"
          [style]="{'margin-bottom': '1rem'}"
        >
          <ng-template pTemplate="header">
            <div class="learning-header">
              <h3>{{ learning.title }}</h3>
              <div class="learning-meta">
                <p-tag 
                  [value]="learning.anonymous ? 'Anonymous' : 'Named'"
                  [severity]="learning.anonymous ? 'secondary' : 'info'"
                ></p-tag>
              </div>
            </div>
          </ng-template>

          <div class="learning-content">
            <p>{{ learning.content }}</p>
          </div>

          <ng-template pTemplate="footer">
            <div class="learning-footer">
              <div class="author-info">
                <p-avatar 
                  [image]="getAuthorAvatar(learning)" 
                  [label]="getAuthorInitials(learning)"
                  shape="circle"
                ></p-avatar>
                <span class="author-name">{{ getAuthorName(learning) }}</span>
              </div>
              
              <div class="learning-actions">
                <p-button 
                  icon="pi pi-eye"
                  [text]="true"
                  (onClick)="viewLearning(learning)"
                  pTooltip="View Details"
                ></p-button>
                
                <p-button 
                  *ngIf="canEdit(learning)"
                  icon="pi pi-pencil"
                  [text]="true"
                  (onClick)="editLearning(learning)"
                  pTooltip="Edit"
                ></p-button>
                
                <p-button 
                  *ngIf="canDelete(learning)"
                  icon="pi pi-trash"
                  [text]="true"
                  severity="danger"
                  (onClick)="deleteLearning(learning)"
                  pTooltip="Delete"
                ></p-button>
              </div>
            </div>
            
            <div class="learning-date">
              {{ formatDate(learning.createdAt) }}
            </div>
          </ng-template>
        </p-card>
      </div>

      <div *ngIf="learnings.length === 0 && !loading" class="empty-state">
        <p>No learnings found. Start by logging your first learning!</p>
      </div>

      <!-- Learning Detail Dialog -->
      <p-dialog 
        [visible]="showDetailDialog"
        [modal]="true"
        [closable]="true"
        [draggable]="false"
        [resizable]="false"
        [header]="selectedLearning?.title"
        (onHide)="closeDetailDialog()"
        styleClass="learning-detail-dialog"
      >
        <div *ngIf="selectedLearning" class="learning-detail">
          <div class="detail-meta">
            <div class="author-info">
              <p-avatar 
                [image]="getAuthorAvatar(selectedLearning)" 
                [label]="getAuthorInitials(selectedLearning)"
                size="normal"
                shape="circle"
              ></p-avatar>
              <div class="author-details">
                <span class="author-name">{{ getAuthorName(selectedLearning) }}</span>
                <span class="learning-date">{{ formatDate(selectedLearning.createdAt) }}</span>
              </div>
            </div>
            <p-tag 
              [value]="selectedLearning.anonymous ? 'Anonymous' : 'Named'"
              [severity]="selectedLearning.anonymous ? 'secondary' : 'info'"
            ></p-tag>
          </div>
          
          <div class="detail-content">
            <p>{{ selectedLearning.content }}</p>
          </div>
        </div>

        <ng-template pTemplate="footer">
          <div class="dialog-footer">
            <p-button 
              label="Close"
              [text]="true"
              (onClick)="closeDetailDialog()"
            ></p-button>
            <p-button 
              *ngIf="selectedLearning && canEdit(selectedLearning)"
              label="Edit"
              (onClick)="editLearning(selectedLearning)"
            ></p-button>
          </div>
        </ng-template>
      </p-dialog>
    </div>
  `,
  styles: [`
    .aar-themes {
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

    .filters-section {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .filter-group {
      display: flex;
      flex-direction: column;
      min-width: 200px;
    }

    .filter-group label {
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #2c3e50;
    }

    .filter-group input,
    .filter-group ::ng-deep .p-dropdown {
      width: 100%;
    }

    .learnings-grid {
      display: grid;
      gap: 1rem;
    }

    .learning-card {
      transition: box-shadow 0.2s;
    }

    .learning-card:hover {
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .learning-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }

    .learning-header h3 {
      margin: 0;
      color: #2c3e50;
      font-size: 1.2rem;
      flex: 1;
    }

    .learning-content {
      margin-bottom: 1rem;
    }

    .learning-content p {
      margin: 0;
      color: #34495e;
      line-height: 1.6;
    }

    .learning-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }

    .author-info {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .author-name {
      font-weight: 500;
      color: #2c3e50;
    }

    .learning-actions {
      display: flex;
      gap: 0.25rem;
    }

    .learning-date {
      color: #7f8c8d;
      font-size: 0.8rem;
    }

    .empty-state {
      text-align: center;
      padding: 3rem;
      color: #7f8c8d;
    }

    .learning-detail {
      padding: 1rem 0;
    }

    .detail-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #ecf0f1;
    }

    .author-details {
      display: flex;
      flex-direction: column;
      margin-left: 0.75rem;
    }

    .detail-content {
      line-height: 1.6;
    }

    .dialog-footer {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
  `]
})
export class AarThemesComponent implements OnInit {
  learnings: Learning[] = [];
  campaigns: Campaign[] = [];
  campaignOptions: any[] = [];
  selectedCampaignId: string = '';
  searchTerm = '';
  loading = false;

  showDetailDialog = false;
  selectedLearning: Learning | null = null;

  constructor(
    private learningsService: LearningsService,
    private campaignsService: CampaignsService,
    private auth: AuthService,
    private toast: ToastrService,
    private confirm: ConfirmService
  ) {}

  ngOnInit(): void {
    this.loadCampaigns();
    this.loadLearnings();
  }

  loadCampaigns(): void {
    this.campaignsService.getCampaigns({ isActive: true }).subscribe({
      next: (response) => {
        this.campaigns = response.data;
        this.campaignOptions = [
          { label: 'All Campaigns', value: '' },
          ...this.campaigns.map(campaign => ({
            label: campaign.name,
            value: campaign.id
          }))
        ];
      },
      error: (error) => {
        this.toast.error(error.message, 'Failed to load campaigns');
      }
    });
  }

  loadLearnings(): void {
    this.loading = true;
    
    // Mock data for now
    this.learnings = [
      {
        _id: '1',
        campaignId: '1',
        groupId: 'group1',
        userId: '2',
        title: 'Learning about project management',
        content: 'Key insights from managing the Q1 project. We learned that regular check-ins with team members significantly improve project outcomes.',
        anonymous: false,
        authorSnapshot: {
          name: 'Jane Member',
          email: 'member@example.com'
        },
        createdAt: '2024-01-10T00:00:00Z'
      },
      {
        _id: '2',
        campaignId: '1',
        groupId: 'group1',
        userId: '2',
        title: 'Anonymous feedback',
        content: 'This is anonymous feedback about the process. Sometimes it\'s easier to share honest feedback when identity is protected.',
        anonymous: true,
        authorSnapshot: {
          name: 'Anonymous',
          email: 'anonymous@example.com'
        },
        createdAt: '2024-01-12T00:00:00Z'
      }
    ];
    
    this.loading = false;
  }

  onCampaignChange(): void {
    this.loadLearnings();
  }

  onSearch(): void {
    // Implement search logic
  }

  viewLearning(learning: Learning): void {
    this.selectedLearning = learning;
    this.showDetailDialog = true;
  }

  editLearning(learning: Learning): void {
    this.toast.info(`Editing ${learning.title}`, 'Edit Learning');
  }

  deleteLearning(learning: Learning): void {
    this.confirm.delete(
      `learning "${learning.title}"`,
      () => {
        this.toast.success('The learning has been permanently deleted from the system.', 'Learning Deleted');
        this.loadLearnings();
      }
    );
  }

  closeDetailDialog(): void {
    this.showDetailDialog = false;
    this.selectedLearning = null;
  }

  getAuthorName(learning: Learning): string {
    if (learning.anonymous) {
      return 'Anonymous';
    }
    return learning.authorSnapshot.name;
  }

  getAuthorAvatar(learning: Learning): string | null {
    if (learning.anonymous) {
      return null;
    }
    return 'https://via.placeholder.com/40';
  }

  getAuthorInitials(learning: Learning): string {
    if (learning.anonymous) {
      return 'A';
    }
    return learning.authorSnapshot.name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  canEdit(learning: Learning): boolean {
    const currentUser = this.auth.currentUser;
    if (!currentUser) return false;
    
    // Can edit if user is admin or the author
    return currentUser.role === 'admin' || currentUser.id === learning.userId;
  }

  canDelete(learning: Learning): boolean {
    const currentUser = this.auth.currentUser;
    if (!currentUser) return false;
    
    // Can delete if user is admin or the author
    return currentUser.role === 'admin' || currentUser.id === learning.userId;
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }
}
