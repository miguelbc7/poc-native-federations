import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <h2>🔐 Login - MFE1</h2>
          <p>Componente de login desde Micro Frontend 1</p>
        </div>
        
        <form (ngSubmit)="onSubmit()" class="login-form">
          <div class="form-group">
            <label for="username">Usuario</label>
            <input 
              type="text" 
              id="username" 
              [(ngModel)]="username" 
              name="username"
              placeholder="Ingresa tu usuario"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="password">Contraseña</label>
            <input 
              type="password" 
              id="password" 
              [(ngModel)]="password" 
              name="password"
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>
          
          <button type="submit" class="btn-login">
            Iniciar Sesión
          </button>
          
          @if (message()) {
            <div class="message" [class.success]="isSuccess()">
              {{ message() }}
            </div>
          }
        </form>
        
        <div class="login-footer">
          <span class="badge">MFE1 - Federated Component</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 60vh;
      padding: 20px;
    }
    
    .login-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      padding: 40px;
      color: white;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
      max-width: 450px;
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
    
    .login-header {
      text-align: center;
      margin-bottom: 30px;
    }
    
    .login-header h2 {
      margin: 0 0 10px 0;
      font-size: 2rem;
    }
    
    .login-header p {
      margin: 0;
      opacity: 0.9;
      font-size: 0.95rem;
    }
    
    .login-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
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
    
    .form-group input {
      padding: 12px 16px;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      background: rgba(255, 255, 255, 0.9);
      color: #333;
      transition: all 0.3s;
    }
    
    .form-group input:focus {
      outline: none;
      background: white;
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
    }
    
    .btn-login {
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
    
    .btn-login:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    }
    
    .btn-login:active {
      transform: translateY(0);
    }
    
    .message {
      padding: 12px;
      border-radius: 8px;
      background: rgba(255, 107, 107, 0.9);
      text-align: center;
      font-weight: 500;
      animation: slideIn 0.3s ease-out;
    }
    
    .message.success {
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
    
    .login-footer {
      margin-top: 30px;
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
export class LoginComponent {
  username = '';
  password = '';
  message = signal('');
  isSuccess = signal(false);

  onSubmit() {
    if (!this.username || !this.password) {
      this.message.set('⚠️ Por favor completa todos los campos');
      this.isSuccess.set(false);
      return;
    }

    // Simulación de login
    if (this.username === 'admin' && this.password === 'admin') {
      this.message.set('✅ ¡Login exitoso! Bienvenido ' + this.username);
      this.isSuccess.set(true);
    } else {
      this.message.set('❌ Usuario o contraseña incorrectos');
      this.isSuccess.set(false);
    }
    
    // Limpiar mensaje después de 3 segundos
    setTimeout(() => {
      this.message.set('');
    }, 3000);
  }
}

