import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="contact-container">
      <div class="contact-card">
        <div class="contact-header">
          <h2>📧 Contacto - MFE2</h2>
          <p>Componente de contacto desde Micro Frontend 2</p>
        </div>
        
        <form (ngSubmit)="onSubmit()" class="contact-form">
          <div class="form-group">
            <label for="name">Nombre</label>
            <input 
              type="text" 
              id="name" 
              [(ngModel)]="name" 
              name="name"
              placeholder="Tu nombre completo"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input 
              type="email" 
              id="email" 
              [(ngModel)]="email" 
              name="email"
              placeholder="tu@email.com"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="subject">Asunto</label>
            <input 
              type="text" 
              id="subject" 
              [(ngModel)]="subject" 
              name="subject"
              placeholder="¿En qué podemos ayudarte?"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="message">Mensaje</label>
            <textarea 
              id="message" 
              [(ngModel)]="messageText" 
              name="message"
              placeholder="Escribe tu mensaje aquí..."
              rows="5"
              required
            ></textarea>
          </div>
          
          <button type="submit" class="btn-submit">
            Enviar Mensaje
          </button>
          
          @if (statusMessage()) {
            <div class="status-message" [class.success]="isSuccess()">
              {{ statusMessage() }}
            </div>
          }
        </form>
        
        <div class="contact-info">
          <h3>Información de Contacto</h3>
          <div class="info-item">
            <span class="icon">📍</span>
            <span>123 Calle Principal, Ciudad</span>
          </div>
          <div class="info-item">
            <span class="icon">📞</span>
            <span>+1 (555) 123-4567</span>
          </div>
          <div class="info-item">
            <span class="icon">✉️</span>
            <span>info@mfe2.com</span>
          </div>
        </div>
        
        <div class="contact-footer">
          <span class="badge">MFE2 - Federated Component</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 60vh;
      padding: 20px;
    }
    
    .contact-card {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      border-radius: 16px;
      padding: 40px;
      color: white;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
      max-width: 600px;
      width: 100%;
      animation: fadeIn 0.5s ease-in;
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .contact-header {
      text-align: center;
      margin-bottom: 30px;
    }
    
    .contact-header h2 {
      margin: 0 0 10px 0;
      font-size: 2rem;
    }
    
    .contact-header p {
      margin: 0;
      opacity: 0.9;
      font-size: 0.95rem;
    }
    
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 30px;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .form-group label {
      font-weight: 600;
      font-size: 0.95rem;
    }
    
    .form-group input,
    .form-group textarea {
      padding: 12px 16px;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      background: rgba(255, 255, 255, 0.9);
      color: #333;
      transition: all 0.3s;
      font-family: inherit;
    }
    
    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      background: white;
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
    }
    
    .form-group textarea {
      resize: vertical;
      min-height: 100px;
    }
    
    .btn-submit {
      padding: 14px;
      border: none;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.2);
      color: white;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      backdrop-filter: blur(10px);
      margin-top: 10px;
    }
    
    .btn-submit:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }
    
    .btn-submit:active {
      transform: translateY(0);
    }
    
    .status-message {
      padding: 12px;
      border-radius: 8px;
      background: rgba(255, 107, 107, 0.9);
      text-align: center;
      font-weight: 500;
      animation: slideIn 0.3s ease-out;
    }
    
    .status-message.success {
      background: rgba(94, 234, 212, 0.9);
      color: #065f46;
    }
    
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .contact-info {
      background: rgba(255, 255, 255, 0.1);
      padding: 20px;
      border-radius: 12px;
      margin-bottom: 20px;
      backdrop-filter: blur(10px);
    }
    
    .contact-info h3 {
      margin: 0 0 15px 0;
      font-size: 1.3rem;
    }
    
    .info-item {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 10px 0;
      font-size: 1rem;
    }
    
    .info-item .icon {
      font-size: 1.3rem;
    }
    
    .contact-footer {
      text-align: center;
    }
    
    .badge {
      background: rgba(255, 255, 255, 0.2);
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 0.85rem;
      backdrop-filter: blur(10px);
    }
  `]
})
export class ContactComponent {
  name = '';
  email = '';
  subject = '';
  messageText = '';
  statusMessage = signal('');
  isSuccess = signal(false);

  onSubmit() {
    if (!this.name || !this.email || !this.subject || !this.messageText) {
      this.statusMessage.set('⚠️ Por favor completa todos los campos');
      this.isSuccess.set(false);
      return;
    }

    // Validar email básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.statusMessage.set('⚠️ Por favor ingresa un email válido');
      this.isSuccess.set(false);
      return;
    }

    // Simulación de envío
    this.statusMessage.set('✅ ¡Mensaje enviado exitosamente! Te contactaremos pronto.');
    this.isSuccess.set(true);
    
    // Limpiar formulario
    setTimeout(() => {
      this.name = '';
      this.email = '';
      this.subject = '';
      this.messageText = '';
      this.statusMessage.set('');
    }, 3000);
  }
}

