import { Component } from '@angular/core';

@Component({
  selector: 'app-mfe2-card',
  standalone: true,
  template: `
    <div class="card">
      <div class="card-header">
        <h3>Card de MFE2</h3>
      </div>
      <div class="card-body">
        <p>Este es un componente Card desde el Micro Frontend 2</p>
        <p>Este componente se importa directamente sin usar iframe</p>
        <div class="card-footer">
          <span class="badge">Standalone Component</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      border-radius: 12px;
      padding: 24px;
      color: white;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
      transition: transform 0.2s;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
    }

    .card-header h3 {
      margin: 0 0 16px 0;
      font-size: 1.5rem;
    }

    .card-body {
      line-height: 1.6;
    }

    .card-body p {
      margin: 8px 0;
    }

    .card-footer {
      margin-top: 20px;
      display: flex;
      justify-content: flex-end;
    }

    .badge {
      background: rgba(255, 255, 255, 0.2);
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.85rem;
      backdrop-filter: blur(10px);
    }
  `]
})
export class CardComponent {
}

