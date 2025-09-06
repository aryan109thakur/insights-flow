import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Membership {
  campaignId: string;
  userId: string;
  role: 'admin' | 'member';
  assignedAt: string;
}

export interface CreateMembershipRequest {
  userId: string;
  role: 'admin' | 'member';
}

export interface UpdateMembershipRequest {
  role: 'admin' | 'member';
}

@Injectable({
  providedIn: 'root'
})
export class MembershipService {
  constructor(private api: ApiService) {}

  getCampaignMembers(campaignId: string): Observable<Membership[]> {
    return this.api.get<Membership[]>(`/api/campaigns/${campaignId}/members`);
  }

  addMember(campaignId: string, membership: CreateMembershipRequest): Observable<Membership> {
    return this.api.post<Membership>(`/api/campaigns/${campaignId}/members`, membership);
  }

  updateMember(campaignId: string, userId: string, membership: UpdateMembershipRequest): Observable<Membership> {
    return this.api.put<Membership>(`/api/campaigns/${campaignId}/members/${userId}`, membership);
  }

  removeMember(campaignId: string, userId: string): Observable<void> {
    return this.api.delete<void>(`/api/campaigns/${campaignId}/members/${userId}`);
  }
}
