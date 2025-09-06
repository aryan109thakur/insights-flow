import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { CampaignsService, Campaign } from '../../core/services/campaigns.service';
import { LearningsService, CreateLearningRequest } from '../../core/services/learnings.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-log-learning',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    InputTextModule,
    TextareaModule,
    SelectModule,
    CheckboxModule,
    ButtonModule,
  ],
  template: `
    <div class="log-learning">
      <div class="page-header">
        <h1>Log Learning</h1>
        <p>Share your insights and experiences</p>
      </div>

      <p-card>
        <form (ngSubmit)="onSubmit()" #learningForm="ngForm">
          <div class="form-row">
            <div class="form-group">
              <label for="campaign">Campaign *</label>
              <p-select 
                id="campaign"
                name="campaign"
                [(ngModel)]="formData.campaignId"
                [options]="campaignOptions"
                required
                #campaign="ngModel"
                [class.ng-invalid]="campaign.invalid && campaign.touched"
                placeholder="Select a campaign"
                optionLabel="name"
                optionValue="id"
              ></p-select>
              <small *ngIf="campaign.invalid && campaign.touched" class="error">
                Please select a campaign
              </small>
            </div>

            <div class="form-group">
              <label for="title">Learning Title *</label>
              <input 
                pInputText 
                id="title"
                name="title"
                [(ngModel)]="formData.title"
                required
                #title="ngModel"
                [class.ng-invalid]="title.invalid && title.touched"
                placeholder="Enter a descriptive title"
              />
              <small *ngIf="title.invalid && title.touched" class="error">
                Title is required
              </small>
            </div>
          </div>

          <div class="form-group">
            <label for="content">Learning Content *</label>
            <textarea 
              pInputTextarea
              id="content"
              name="content"
              [(ngModel)]="formData.content"
              required
              #content="ngModel"
              [class.ng-invalid]="content.invalid && content.touched"
              rows="6"
              placeholder="Describe your learning, insights, or observations..."
            ></textarea>
            <small *ngIf="content.invalid && content.touched" class="error">
              Content is required
            </small>
          </div>

          <div class="form-group">
            <p-checkbox 
              id="anonymous"
              name="anonymous"
              [(ngModel)]="formData.anonymous"
              [binary]="true"
              label="Share anonymously"
            ></p-checkbox>
            <small class="help-text">
              When checked, your name will not be visible to other users
            </small>
          </div>

          <div class="form-actions">
            <p-button 
              type="submit"
              label="Log Learning"
              icon="pi pi-save"
              [loading]="loading"
              [disabled]="learningForm.invalid || loading"
            ></p-button>
            <p-button 
              type="button"
              label="Clear"
              icon="pi pi-times"
              [text]="true"
              (onClick)="clearForm(learningForm)"
              [disabled]="loading"
            ></p-button>
          </div>
        </form>
      </p-card>
    </div>
  `,
  styles: [`
    .log-learning {
      max-width: 800px;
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

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #2c3e50;
    }

    .form-group input,
    .form-group textarea,
    .form-group ::ng-deep .p-dropdown {
      width: 100%;
    }

    .error {
      color: #e74c3c;
      font-size: 0.8rem;
      margin-top: 0.25rem;
      display: block;
    }

    .help-text {
      color: #7f8c8d;
      font-size: 0.8rem;
      margin-top: 0.25rem;
      display: block;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 2rem;
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class LogLearningComponent implements OnInit {
  campaigns: Campaign[] = [];
  campaignOptions: any[] = [];
  loading = false;

  formData: any = {
    campaignId: '',
    title: '',
    content: '',
    anonymous: false
  };

  constructor(
    private campaignsService: CampaignsService,
    private learningsService: LearningsService,
    private toast: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadCampaigns();
  }

  loadCampaigns(): void {
    this.campaignsService.getCampaigns({ isActive: true }).subscribe({
      next: (response) => {
        this.campaigns = response.data;
        this.campaignOptions = this.campaigns.map(campaign => ({
          label: campaign.name,
          value: campaign.id
        }));
      },
      error: (error) => {
        this.toast.error(error.message, 'Failed to load campaigns');
      }
    });
  }

  onSubmit(): void {
    if (this.loading) return;

    this.loading = true;

    const learningData: CreateLearningRequest = {
      title: this.formData.title,
      content: this.formData.content,
      anonymous: this.formData.anonymous
    };

    this.learningsService.createLearning(this.formData.campaignId, learningData).subscribe({
      next: (learning) => {
        this.toast.success('Your learning has been successfully logged and shared with the team!', 'Learning Logged');
        this.clearForm();
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.toast.error(error.message, 'Failed to log learning');
      }
    });
  }

  clearForm(form?: any): void {
    this.formData = {
      campaignId: '',
      title: '',
      content: '',
      anonymous: false
    };
    
    if (form) {
      form.resetForm();
    }
  }
}
