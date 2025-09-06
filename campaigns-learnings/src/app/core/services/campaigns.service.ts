import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Campaign {
  id: string;
  name: string;
  description: string;
  userId: string;
  isActive: boolean;
  createdAt: string;
}

export interface CampaignListResponse {
  data: Campaign[];
  meta: {
    total: number;
    page: number;
    limit: number;
  };
}

export interface CreateCampaignRequest {
  name: string;
  description: string;
}

export interface UpdateCampaignRequest {
  name?: string;
  description?: string;
  isActive?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CampaignsService {
  constructor(private api: ApiService) {}

  getCampaigns(params?: {
    page?: number;
    limit?: number;
    search?: string;
    isActive?: boolean;
  }): Observable<CampaignListResponse> {
    return this.api.get<CampaignListResponse>('/api/campaigns', params);
  }

  getCampaign(campaignId: string): Observable<Campaign> {
    return this.api.get<Campaign>(`/api/campaigns/${campaignId}`);
  }

  createCampaign(campaign: CreateCampaignRequest): Observable<Campaign> {
    return this.api.post<Campaign>('/api/campaigns', campaign);
  }

  updateCampaign(campaignId: string, campaign: UpdateCampaignRequest): Observable<Campaign> {
    return this.api.put<Campaign>(`/api/campaigns/${campaignId}`, campaign);
  }

  getUserCampaigns(userId: string): Observable<Campaign[]> {
    return this.api.get<Campaign[]>(`/api/campaigns/user/${userId}`);
  }
}
