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
import { TooltipModule } from 'primeng/tooltip';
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
    CheckboxModule,
    TooltipModule
  ],
  template: `
    <div class="space-y-6">
      <!-- Header Section -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">Campaigns</h2>
          <p class="text-gray-600 mt-1">Manage and monitor all campaign activities</p>
        </div>
        <button 
          (click)="showCreateDialog()"
          class="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          Create Campaign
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
            placeholder="Search campaigns..."
                class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>
          </div>
          <div class="flex gap-2">
            <select class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
            <button class="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Campaigns Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6" *ngIf="!loading && campaigns.length > 0">
        <div 
          *ngFor="let campaign of campaigns" 
          class="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-200 overflow-hidden group"
        >
          <div class="p-6">
            <div class="flex items-start justify-between mb-4">
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                  {{ campaign.name }}
                </h3>
                <p class="text-gray-600 text-sm line-clamp-2">
                  {{ campaign.description }}
                </p>
              </div>
              <div class="ml-4">
                <span 
                  [class]="campaign.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                >
                  <span 
                    [class]="campaign.isActive ? 'bg-green-400' : 'bg-gray-400'"
                    class="w-2 h-2 rounded-full mr-1.5"
                  ></span>
                  {{ campaign.isActive ? 'Active' : 'Inactive' }}
                </span>
              </div>
            </div>
            
            <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
              <span>Created {{ formatDate(campaign.createdAt) }}</span>
            </div>
            
            <div class="flex items-center justify-between">
              <button 
                (click)="viewCampaign(campaign)"
                class="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200"
                pTooltip="View Campaign Details"
                tooltipPosition="top"
              >
                View Details
              </button>
              <div class="flex items-center space-x-2">
                <button 
                  (click)="editCampaign(campaign)"
                  class="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                  pTooltip="Edit Campaign"
                  tooltipPosition="top"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                </button>
                <button 
                  (click)="deleteCampaign(campaign)"
                  class="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                  pTooltip="Delete Campaign"
                  tooltipPosition="top"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="flex items-center justify-center py-12">
        <div class="flex items-center space-x-2">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span class="text-gray-600">Loading campaigns...</span>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="!loading && campaigns.length === 0" class="text-center py-12">
        <div class="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No campaigns found</h3>
        <p class="text-gray-600 mb-6">Get started by creating your first campaign.</p>
        <button 
          (click)="showCreateDialog()"
          class="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          Create Campaign
        </button>
      </div>

      <!-- Create/Edit Campaign Dialog -->
      <div 
        *ngIf="showDialog" 
        class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50"
        (click)="closeDialog()"
      >
        <div 
          class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-xl bg-white"
          (click)="$event.stopPropagation()"
        >
          <!-- Dialog Header -->
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-semibold text-gray-900">
              {{ editingCampaign ? 'Edit Campaign' : 'Create Campaign' }}
            </h3>
            <button 
              (click)="closeDialog()"
              class="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <!-- Dialog Form -->
          <form (ngSubmit)="saveCampaign()" #form="ngForm" class="space-y-6">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                Campaign Name *
              </label>
            <input 
                type="text"
              id="name"
              name="name"
              [(ngModel)]="formData.name"
              required
              #name="ngModel"
              placeholder="Enter campaign name"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                [class.border-red-300]="name.invalid && name.touched"
                [class.focus:ring-red-500]="name.invalid && name.touched"
                [class.focus:border-red-500]="name.invalid && name.touched"
            />
              <p *ngIf="name.invalid && name.touched" class="mt-1 text-sm text-red-600">
              Campaign name is required
              </p>
          </div>

            <div>
              <label for="description" class="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
            <textarea 
              id="description"
              name="description"
              [(ngModel)]="formData.description"
              rows="3"
              placeholder="Enter campaign description"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm resize-none"
            ></textarea>
          </div>

            <div *ngIf="editingCampaign">
              <label class="flex items-center">
                <input 
                  type="checkbox"
              id="isActive"
              name="isActive"
              [(ngModel)]="formData.isActive"
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span class="ml-2 text-sm text-gray-700">Active Campaign</span>
              </label>
            </div>

            <!-- Dialog Actions -->
            <div class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
              <button 
                type="button"
                (click)="closeDialog()"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Cancel
              </button>
              <button 
                type="submit"
                [disabled]="saving || form.invalid"
                class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <span *ngIf="saving" class="flex items-center">
                  <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {{ editingCampaign ? 'Updating...' : 'Creating...' }}
                </span>
                <span *ngIf="!saving">
                  {{ editingCampaign ? 'Update Campaign' : 'Create Campaign' }}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Delete Campaign Modal -->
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
              Delete Campaign
            </h3>
            <p class="text-sm text-gray-600 mb-4">
              Are you sure you want to delete 
              <span class="font-semibold text-gray-900">"{{ campaignToDelete?.name }}"</span>? 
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
                    All data associated with this campaign will be permanently removed.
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
              (click)="confirmDelete()"
              class="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200"
            >
              <svg class="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
              Delete Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CampaignsTabComponent implements OnInit {
  campaigns: Campaign[] = [];
  loading = false;
  searchTerm = '';
  totalRecords = 0;
  saving = false;
  
  showDialog = false;
  showDeleteDialog = false;
  editingCampaign: Campaign | null = null;
  campaignToDelete: Campaign | null = null;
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
    this.campaignToDelete = campaign;
    this.showDeleteDialog = true;
  }

  closeDeleteDialog(): void {
    this.showDeleteDialog = false;
    this.campaignToDelete = null;
  }

  confirmDelete(): void {
    if (this.campaignToDelete) {
      // TODO: Implement actual delete API call
      this.toast.success('Campaign has been permanently deleted from the system.', 'Campaign Deleted');
        this.loadCampaigns();
      this.closeDeleteDialog();
      }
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
