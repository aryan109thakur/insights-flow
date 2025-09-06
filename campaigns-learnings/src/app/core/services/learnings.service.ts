import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Learning {
  _id: string;
  campaignId: string;
  groupId: string;
  userId: string;
  title: string;
  content: string;
  anonymous: boolean;
  authorSnapshot: {
    name: string;
    email: string;
  };
  createdAt: string;
}

export interface LearningListResponse {
  data: Learning[];
  meta: {
    total: number;
    page: number;
    limit: number;
  };
}

export interface CreateLearningRequest {
  title: string;
  content: string;
  anonymous: boolean;
  groupId?: string;
}

export interface UpdateLearningRequest {
  title?: string;
  content?: string;
  anonymous?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class LearningsService {
  constructor(private api: ApiService) {}

  getCampaignLearnings(campaignId: string, params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Observable<LearningListResponse> {
    return this.api.get<LearningListResponse>(`/api/campaigns/${campaignId}/learnings`, params);
  }

  getLearning(campaignId: string, learningId: string): Observable<Learning> {
    return this.api.get<Learning>(`/api/campaigns/${campaignId}/learnings/${learningId}`);
  }

  createLearning(campaignId: string, learning: CreateLearningRequest): Observable<Learning> {
    return this.api.post<Learning>(`/api/campaigns/${campaignId}/learnings`, learning);
  }

  updateLearning(campaignId: string, learningId: string, learning: UpdateLearningRequest): Observable<Learning> {
    return this.api.put<Learning>(`/api/campaigns/${campaignId}/learnings/${learningId}`, learning);
  }

  deleteLearning(campaignId: string, learningId: string): Observable<void> {
    return this.api.delete<void>(`/api/campaigns/${campaignId}/learnings/${learningId}`);
  }

  getGroupLearnings(groupId: string): Observable<Learning[]> {
    return this.api.get<Learning[]>(`/api/learnings/group/${groupId}`);
  }

  getUserLearnings(userId: string): Observable<Learning[]> {
    return this.api.get<Learning[]>(`/api/learnings/user/${userId}`);
  }
}
