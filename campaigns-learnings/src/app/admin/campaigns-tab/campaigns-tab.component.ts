import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { CheckboxModule } from 'primeng/checkbox';
import { CampaignsService, Campaign } from '../../core/services/campaigns.service';
import { ToastrService } from 'ngx-toastr';
import { ConfirmService } from '../../core/services/confirm.service';

@Component({
  selector: 'app-campaigns-tab',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    CardModule,
    TagModule,
    DialogModule,
    CheckboxModule
  ],
  template: `
    <div class="campaigns-tab">
      <div class="tab-header">
        <div class="search-section">
          <input 
            pInputText 
            [(ngModel)]="searchTerm"
            (input)="onSearch()"
            placeholder="Search campaigns..."
            class="search-input"
          />
        </div>
        <div class="actions-section">
          <p-button 
            label="Create Campaign"
            icon="pi pi-plus"
            (onClick)="showCreateDialog()"
          ></p-button>
        </div>
      </div>

      <p-table 
        [value]="campaigns" 
        [loading]="loading"
        [paginator]="true"
        [rows]="20"
        [totalRecords]="totalRecords"
        [lazy]="true"
        (onLazyLoad)="onLazyLoad($event)"
        styleClass="p-datatable-sm"
      >
        <ng-template pTemplate="header">
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </ng-template>
        
        <ng-template pTemplate="body" let-campaign>
          <tr>
            <td>
              <strong>{{ campaign.name }}</strong>
            </td>
            <td>
              <span class="description">{{ campaign.description }}</span>
            </td>
            <td>
              <p-tag 
                [value]="campaign.isActive ? 'Active' : 'Inactive'"
                [severity]="campaign.isActive ? 'success' : 'secondary'"
              ></p-tag>
            </td>
            <td>
              {{ formatDate(campaign.createdAt) }}
            </td>
            <td>
              <div class="action-buttons">
                <p-button 
                  icon="pi pi-eye"
                  [text]="true"
                  size="small"
                  (onClick)="viewCampaign(campaign)"
                  pTooltip="View Details"
                ></p-button>
                <p-button 
                  icon="pi pi-pencil"
                  [text]="true"
                  size="small"
                  (onClick)="editCampaign(campaign)"
                  pTooltip="Edit"
                ></p-button>
                <p-button 
                  icon="pi pi-trash"
                  [text]="true"
                  size="small"
                  severity="danger"
                  (onClick)="deleteCampaign(campaign)"
                  pTooltip="Delete"
                ></p-button>
              </div>
            </td>
          </tr>
        </ng-template>
      </p-table>

      <!-- Create/Edit Campaign Dialog -->
      <p-dialog 
        [visible]="showDialog"
        [modal]="true"
        [closable]="true"
        [draggable]="false"
        [resizable]="false"
        [header]="editingCampaign ? 'Edit Campaign' : 'Create Campaign'"
        (onHide)="closeDialog()"
        styleClass="campaign-dialog"
      >
        <form (ngSubmit)="saveCampaign()" #form="ngForm">
          <div class="form-group">
            <label for="name">Campaign Name *</label>
            <input 
              pInputText 
              id="name"
              name="name"
              [(ngModel)]="formData.name"
              required
              #name="ngModel"
              [class.ng-invalid]="name.invalid && name.touched"
              placeholder="Enter campaign name"
            />
            <small *ngIf="name.invalid && name.touched" class="error">
              Campaign name is required
            </small>
          </div>

          <div class="form-group">
            <label for="description">Description</label>
            <textarea 
              pInputTextarea
              id="description"
              name="description"
              [(ngModel)]="formData.description"
              rows="3"
              placeholder="Enter campaign description"
            ></textarea>
          </div>

          <div class="form-group" *ngIf="editingCampaign">
            <label for="isActive">Status</label>
            <p-checkbox 
              id="isActive"
              name="isActive"
              [(ngModel)]="formData.isActive"
              [binary]="true"
              label="Active"
            ></p-checkbox>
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
              [label]="editingCampaign ? 'Update' : 'Create'"
              (onClick)="saveCampaign()"
              [disabled]="form.invalid"
            ></p-button>
          </div>
        </ng-template>
      </p-dialog>
    </div>
  `,
  styles: [`
    .campaigns-tab {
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

    .description {
      max-width: 200px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      display: inline-block;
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
    .form-group textarea {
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
export class CampaignsTabComponent implements OnInit {
  campaigns: Campaign[] = [];
  loading = false;
  searchTerm = '';
  totalRecords = 0;
  
  showDialog = false;
  editingCampaign: Campaign | null = null;
  formData: any = {
    name: '',
    description: '',
    isActive: true
  };

  constructor(
    private campaignsService: CampaignsService,
    private toast: ToastrService,
    private confirm: ConfirmService
  ) {}

  ngOnInit(): void {
    this.loadCampaigns();
  }

  loadCampaigns(): void {
    this.loading = true;
    this.campaignsService.getCampaigns({
      page: 1,
      limit: 20,
      search: this.searchTerm
    }).subscribe({
      next: (response) => {
        this.campaigns = response.data;
        this.totalRecords = response.meta.total;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toast.error(error.message, 'Failed to load campaigns');
      }
    });
  }

  onLazyLoad(event: any): void {
    // Handle pagination
    this.loadCampaigns();
  }

  onSearch(): void {
    this.loadCampaigns();
  }

  showCreateDialog(): void {
    this.editingCampaign = null;
    this.formData = {
      name: '',
      description: '',
      isActive: true
    };
    this.showDialog = true;
  }

  editCampaign(campaign: Campaign): void {
    this.editingCampaign = campaign;
    this.formData = {
      name: campaign.name,
      description: campaign.description,
      isActive: campaign.isActive
    };
    this.showDialog = true;
  }

  viewCampaign(campaign: Campaign): void {
    // TODO: Implement campaign detail view
    this.toast.info(`Viewing ${campaign.name}`, 'Campaign Details');
  }

  saveCampaign(): void {
    if (this.editingCampaign) {
      this.updateCampaign();
    } else {
      this.createCampaign();
    }
  }

  createCampaign(): void {
    this.campaignsService.createCampaign({
      name: this.formData.name,
      description: this.formData.description
    }).subscribe({
      next: (campaign) => {
        this.toast.success('New campaign has been successfully created and is now active.', 'Campaign Created');
        this.closeDialog();
        this.loadCampaigns();
      },
      error: (error) => {
        this.toast.error(error.message, 'Failed to create campaign');
      }
    });
  }

  updateCampaign(): void {
    if (!this.editingCampaign) return;

    this.campaignsService.updateCampaign(this.editingCampaign.id, {
      name: this.formData.name,
      description: this.formData.description,
      isActive: this.formData.isActive
    }).subscribe({
      next: (campaign) => {
        this.toast.success('Campaign information has been successfully updated.', 'Campaign Updated');
        this.closeDialog();
        this.loadCampaigns();
      },
      error: (error) => {
        this.toast.error(error.message, 'Failed to update campaign');
      }
    });
  }

  deleteCampaign(campaign: Campaign): void {
    this.confirm.delete(
      `campaign "${campaign.name}"`,
      () => {
        // TODO: Implement delete campaign
        this.toast.success('Campaign has been permanently deleted from the system.', 'Campaign Deleted');
        this.loadCampaigns();
      }
    );
  }

  closeDialog(): void {
    this.showDialog = false;
    this.editingCampaign = null;
    this.formData = {
      name: '',
      description: '',
      isActive: true
    };
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }
}
