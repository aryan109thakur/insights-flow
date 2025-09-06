import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-common-themes',
  standalone: true,
  imports: [
    CommonModule,
    CardModule
  ],
  template: `
    <div class="common-themes">
      <div class="page-header">
        <h1>Common Themes</h1>
        <p>Shared learnings across all campaigns</p>
      </div>

      <p-card>
        <div class="placeholder-content">
          <h3>Coming Soon</h3>
          <p>This feature is under development. Common themes will show aggregated learnings across all campaigns.</p>
        </div>
      </p-card>
    </div>
  `,
  styles: [`
    .common-themes {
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

    .placeholder-content {
      text-align: center;
      padding: 3rem;
      color: #7f8c8d;
    }

    .placeholder-content h3 {
      margin: 0 0 1rem 0;
      color: #2c3e50;
    }
  `]
})
export class CommonThemesComponent {}
