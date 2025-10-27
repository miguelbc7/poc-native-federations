# Guía de Native Federation - Exportar e Importar Componentes

Esta guía explica cómo exportar componentes desde micro-frontends (mfe1, mfe2) e importarlos en el shell usando Native Federation.

## 📤 Exportar Componentes (En los Micro-Frontends)

### 1. Configurar el expose en `federation.config.js`

En **mfe1** y **mfe2**, el archivo `federation.config.js` define qué componentes se exponen:

```javascript
const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mfe1', // o 'mfe2'
  
  // Aquí defines qué componentes expones
  exposes: {
    './Component': './src/app/app.ts',    // Expone el componente principal
    './Card': './src/app/components/index.ts',  // Expone el CardComponent
  },
  
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
  // ... resto de configuración
});
```

**📝 Nota:** Los paths `'./Card'` son alias que usaremos en el shell para importar.

### 2. El componente a exportar debe ser Standalone

Asegúrate de que tu componente tenga `standalone: true`:

```typescript
@Component({
  selector: 'app-card',
  standalone: true,  // ✅ IMPORTANTE: debe ser standalone
  template: `...`,
  styles: `...`
})
export class CardComponent {
  // ...
}
```

## 📥 Importar Componentes (En el Shell)

### 1. Configurar los remotes en `federation.config.js`

En **shell**, el archivo `federation.config.js` define de dónde importar los módulos remotos:

```javascript
const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'shell',
  
  // Aquí defines dónde están los remotes (micro-frontends)
  remotes: {
    'mfe1': 'http://localhost:4200/remoteEntry.json',  // URL del mfe1
    'mfe2': 'http://localhost:4201/remoteEntry.json',  // URL del mfe2
  },
  
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
  // ... resto de configuración
});
```

### 2. Registrar los remotes en `main.ts`

Antes de inicializar Angular, registra los remotes:

```typescript
import { initFederation } from '@angular-architects/native-federation';

const federationConfig: Record<string, string> = {
  mfe1: 'http://localhost:4200/remoteEntry.json',
  mfe2: 'http://localhost:4201/remoteEntry.json',
};

initFederation(federationConfig as any)
  .then(_ => import('./bootstrap'))
  .catch(err => console.error('Error inicializando Native Federation:', err));
```

### 3. Cargar el componente remotamente

En tu componente donde quieras usar el componente remoto:

```typescript
import { Component, AfterViewInit, ViewChild, ViewContainerRef } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/native-federation';

@Component({
  selector: 'app-root',
  template: `<div #container></div>` // Contenedor donde renderizar
})
export class App implements AfterViewInit {
  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;

  async ngAfterViewInit() {
    // Cargar el módulo remoto
    const mfe1Module = await loadRemoteModule('mfe1', './Card');
    
    // Extraer el componente
    const CardComponent = mfe1Module.CardComponent;
    
    // Renderizar en el contenedor
    this.container.createComponent(CardComponent);
  }
}
```

## 🔑 Conceptos Clave

### Sintaxis de `loadRemoteModule`
```typescript
loadRemoteModule(remoteName, exposePath)
```

- **remoteName**: El nombre del remote definido en `federation.config.js` (ej: `'mfe1'`)
- **exposePath**: El alias del componente expuesto (ej: `'./Card'`)

### Flujo Completo

```
mfe1/federation.config.js
  └─ exposes: { './Card': './src/app/components/index.ts' }
                  ↓
shell/federation.config.js
  └─ remotes: { 'mfe1': 'http://localhost:4200/remoteEntry.json' }
                  ↓
shell/main.ts
  └─ initFederation({ mfe1: 'http://localhost:4200/remoteEntry.json' })
                  ↓
shell/app.ts
  └─ loadRemoteModule('mfe1', './Card')
                  ↓
     ✅ CardComponent cargado y renderizado
```

## 📋 Checklist para Exportar Componentes

- [ ] Componente es `standalone: true`
- [ ] Configurado en `exposes` del `federation.config.js`
- [ ] El archivo existe en la ruta especificada
- [ ] El componente se exporta en `index.ts`

## 📋 Checklist para Importar Componentes

- [ ] Remote configurado en `remotes` del `federation.config.js` del shell
- [ ] Remote registrado en `initFederation()` del `main.ts`
- [ ] Uso de `loadRemoteModule()` con el nombre correcto del remote
- [ ] Uso de `loadRemoteModule()` con el path correcto del expose
- [ ] Componente renderizado usando `createComponent()`

## 🚀 Ejemplo Completo

### En mfe1: Exportar CardComponent

**mfe1/src/app/components/index.ts**
```typescript
export { CardComponent } from './card.component';
```

**mfe1/federation.config.js**
```javascript
module.exports = withNativeFederation({
  name: 'mfe1',
  exposes: {
    './Card': './src/app/components/index.ts',  // ← Exportado
  },
  // ...
});
```

### En shell: Importar y usar

**shell/src/app/app.ts**
```typescript
import { loadRemoteModule } from '@angular-architects/native-federation';

async ngAfterViewInit() {
  const mfe1Module = await loadRemoteModule('mfe1', './Card');
  this.container.createComponent(mfe1Module.CardComponent);
}
```

## 🎯 Resumen

1. **Para exportar**: Añade `'./Nombre': './path/to/component'` en `exposes` del `federation.config.js` del micro-frontend.
2. **Para importar**: Usa `loadRemoteModule('remoteName', './Nombre')` en el shell.
3. **Para renderizar**: Usa `ViewContainerRef.createComponent()` para insertarlo en el DOM.

¡Y listo! Ya tienes componentes federados funcionando 🎉

---

## 🛣️ Rutas con Componentes Remotos

### Método Directo (Recomendado)

La forma más simple de cargar componentes remotos en rutas es usar `loadRemoteModule` directamente:

#### 1. Exportar el componente en el micro-frontend

**mfe1/federation.config.js**
```javascript
exposes: {
  './Login': './src/app/components/login.component.ts',
}
```

#### 2. Configurar la ruta directamente en el shell

**shell/src/app/app.routes.ts**
```typescript
import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home-page.component').then(m => m.HomePageComponent)
  },
  {
    path: 'login',
    // ✅ Carga directa del componente remoto
    loadComponent: () => loadRemoteModule('mfe1', './Login').then(m => m.LoginComponent)
  },
  {
    path: 'contacto',
    // ✅ Carga directa desde otro micro-frontend
    loadComponent: () => loadRemoteModule('mfe2', './Contact').then(m => m.ContactComponent)
  }
];
```

#### 3. Usar routerLink en el navbar

```html
<nav>
  <a routerLink="/">Home</a>
  <a routerLink="/login">Login</a>
  <a routerLink="/contacto">Contacto</a>
</nav>

<router-outlet />
```

### Método con Wrapper (Alternativo)

Si necesitas lógica adicional o manejo de errores personalizado, puedes crear componentes wrapper:

**shell/src/app/pages/login-page.component.ts**
```typescript
import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/native-federation';

@Component({
  selector: 'app-login-page',
  standalone: true,
  template: `<div #container></div>`
})
export class LoginPageComponent implements OnInit {
  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;

  async ngOnInit() {
    try {
      const module = await loadRemoteModule('mfe1', './Login');
      if (module?.LoginComponent) {
        this.container.createComponent(module.LoginComponent);
      }
    } catch (error) {
      console.error('Error al cargar login:', error);
      // Puedes mostrar un componente de error aquí
    }
  }
}
```

### Ventajas de este enfoque

- ✅ **Navegación nativa**: Usa Angular Router estándar
- ✅ **URLs limpias**: `/login`, `/contacto`, etc.
- ✅ **Lazy loading**: Los componentes se cargan solo cuando se necesitan
- ✅ **SEO friendly**: URLs navegables
- ✅ **Independencia**: Cada micro-frontend maneja su lógica
- ✅ **Sin código extra**: El método directo no requiere componentes wrapper

