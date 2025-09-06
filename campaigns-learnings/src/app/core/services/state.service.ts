import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Campaign } from './campaigns.service';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private selectedCampaignSubject = new BehaviorSubject<Campaign | null>(null);
  public selectedCampaign$ = this.selectedCampaignSubject.asObservable();

  private cachedCampaignsSubject = new BehaviorSubject<Campaign[]>([]);
  public cachedCampaigns$ = this.cachedCampaignsSubject.asObservable();

  get selectedCampaign(): Campaign | null {
    return this.selectedCampaignSubject.value;
  }

  get cachedCampaigns(): Campaign[] {
    return this.cachedCampaignsSubject.value;
  }

  setSelectedCampaign(campaign: Campaign | null): void {
    this.selectedCampaignSubject.next(campaign);
  }

  setCachedCampaigns(campaigns: Campaign[]): void {
    this.cachedCampaignsSubject.next(campaigns);
  }

  addCampaignToCache(campaign: Campaign): void {
    const current = this.cachedCampaigns;
    const existingIndex = current.findIndex(c => c.id === campaign.id);
    
    if (existingIndex >= 0) {
      current[existingIndex] = campaign;
    } else {
      current.push(campaign);
    }
    
    this.cachedCampaignsSubject.next([...current]);
  }

  removeCampaignFromCache(campaignId: string): void {
    const current = this.cachedCampaigns;
    const filtered = current.filter(c => c.id !== campaignId);
    this.cachedCampaignsSubject.next(filtered);
  }
}
