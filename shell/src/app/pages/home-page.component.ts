import { Component, AfterViewInit, ViewChild, ViewContainerRef } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/native-federation';

@Component({
  selector: 'app-home-page',
  standalone: true,
  template: `
    <div class="home-container">
      <h1>🏠 Bienvenido a la Shell Application</h1>
      <p>Esta es la aplicación shell que consume componentes de mfe1 y mfe2 usando Native Federation.</p>
      <p><strong>Asegúrate de que mfe1 y mfe2 estén ejecutándose para ver los componentes:</strong></p>
      
      <div class="instructions">
        <h3>📋 Instrucciones:</h3>
        <ul>
          <li>✅ <strong>Login:</strong> Navega a la sección de Login para ver el componente de mfe1</li>
          <li>✅ <strong>Contacto:</strong> Navega a la sección de Contacto para ver el componente de mfe2</li>
          <li>✅ <strong>Cards embebidos:</strong> Los componentes Card se muestran abajo en esta página</li>
        </ul>
      </div>
      
      <div class="federated-content">
        <div class="mfe-component">
          <h2>Card de MFE1 (Importado directamente)</h2>
          <div #mfe1Container></div>
        </div>
        
        <div class="mfe-component">
          <h2>Card de MFE2 (Importado directamente)</h2>
          <div #mfe2Container></div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      padding: 20px;
      min-height: 100vh;
    }
    
    .home-container h1 {
      margin: 0 0 10px 0;
      font-size: 2.5rem;
      color: #333;
    }
    
    .home-container p {
      margin: 5px 0;
      font-size: 1.1rem;
      color: #666;
    }
    
    .instructions {
      background: rgba(102, 126, 234, 0.1);
      padding: 20px;
      border-radius: 12px;
      margin: 30px 0;
      border-left: 4px solid #667eea;
    }
    
    .instructions h3 {
      margin: 0 0 15px 0;
      color: #667eea;
      font-size: 1.5rem;
    }
    
    .instructions ul {
      margin: 0;
      padding-left: 20px;
    }
    
    .instructions li {
      margin: 10px 0;
      font-size: 1.05rem;
      color: #555;
    }
    
    .federated-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }
    
    .mfe-component {
      padding: 20px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    .mfe-component h2 {
      margin: 0 0 15px 0;
      font-size: 1.5rem;
      color: #333;
    }
  `]
})
export class HomePageComponent implements AfterViewInit {
  @ViewChild('mfe1Container', { read: ViewContainerRef }) mfe1Container!: ViewContainerRef;
  @ViewChild('mfe2Container', { read: ViewContainerRef }) mfe2Container!: ViewContainerRef;

  async ngAfterViewInit() {
    // Cargar componente de mfe1
    try {
      const mfe1Module = await loadRemoteModule('mfe1', './Card');
      if (mfe1Module?.CardComponent && this.mfe1Container) {
        this.mfe1Container.createComponent(mfe1Module.CardComponent);
      }
    } catch (err) {
      console.error('Error cargando componente de mfe1:', err);
    }

    // Cargar componente de mfe2
    try {
      const mfe2Module = await loadRemoteModule('mfe2', './Card');
      if (mfe2Module?.CardComponent && this.mfe2Container) {
        this.mfe2Container.createComponent(mfe2Module.CardComponent);
      }
    } catch (err) {
      console.error('Error cargando componente de mfe2:', err);
    }
  }
}

