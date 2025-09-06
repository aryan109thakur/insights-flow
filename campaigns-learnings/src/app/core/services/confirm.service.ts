import { Injectable } from '@angular/core';
import { ConfirmationService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class ConfirmService {
  constructor(private confirmationService: ConfirmationService) {}

  confirm(
    message: string,
    header: string = 'Confirm',
    acceptCallback?: () => void,
    rejectCallback?: () => void
  ): void {
    this.confirmationService.confirm({
      message,
      header,
      icon: 'pi pi-exclamation-triangle',
      accept: acceptCallback,
      reject: rejectCallback
    });
  }

  delete(
    itemName: string,
    acceptCallback?: () => void,
    rejectCallback?: () => void
  ): void {
    this.confirm(
      `Are you sure you want to delete ${itemName}?`,
      'Delete Confirmation',
      acceptCallback,
      rejectCallback
    );
  }
}
