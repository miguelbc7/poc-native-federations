# Native Federation POC - Guía de Configuración

Este proyecto es una prueba de concepto (POC) de Micro Frontends usando Native Federation con Angular.

## Estructura del Proyecto

- **mfe1**: Micro frontend 1 (puerto 4200)
- **mfe2**: Micro frontend 2 (puerto 4201)  
- **shell**: Aplicación host que consume mfe1 y mfe2 (puerto 4202)

## Configuración Implementada

### 1. Dependencias Instaladas

Todos los proyectos tienen instalado:
- `@angular-architects/native-federation`
- `@angular-devkit/build-angular`
- `@softarc/native-federation-node`
- `es-module-shims`

### 2. Configuración de Federation

#### mfe1/federation.config.js
- Expone './Component' que apunta a './src/app/app.ts'
- Expone './Card' que apunta a './src/app/card.component.ts' ✅ **NUEVO**
- Usa shareAll para compartir dependencias

#### mfe2/federation.config.js
- Expone './Component' que apunta a './src/app/app.ts'
- Expone './Card' que apunta a './src/app/card.component.ts' ✅ **NUEVO**
- Usa shareAll para compartir dependencias

#### shell/federation.config.js
- Consume los módulos remotos de mfe1 y mfe2 usando URLs
  - mfe1: http://localhost:4200/remoteEntry.json
  - mfe2: http://localhost:4201/remoteEntry.json
- Usa shareAll para compartir dependencias

### 3. Builders Configurados

Todos los proyectos usan el builder `@angular-architects/native-federation:build` en sus angular.json.

### 4. Componentes Implementados

#### Componentes Standalone
- **mfe1**: 
  - `app.ts`: Componente principal con gradiente púrpura/azul
  - `card.component.ts`: Componente Card standalone (gradiente púrpura/azul)
- **mfe2**: 
  - `app.ts`: Componente principal con gradiente rosa/rojo
  - `card.component.ts`: Componente Card standalone (gradiente rosa/rojo)
- **shell**: 
  - Aplicación host que consume componentes remotos
  - Usa wrappers para cargar componentes Card dinámicamente SIN iframes
  - `mfe1-card.wrapper.ts`: Wrapper para cargar CardComponent de mfe1
  - `mfe2-card.wrapper.ts`: Wrapper para cargar CardComponent de mfe2

## Cómo Ejecutar

### ⚠️ IMPORTANTE: Ejecuta todos los proyectos simultáneamente

1. **Iniciar mfe1** (Terminal 1):
```powershell
cd mfe1
npm start
```
Espera "compiled successfully" → Puerto 4200

2. **Iniciar mfe2** (Terminal 2):
```powershell
cd mfe2
npm start
```
Espera "compiled successfully" → Puerto 4201

3. **Iniciar shell** (Terminal 3):
```powershell
cd shell
npm start
```
Espera "compiled successfully" → Puerto 4202

4. **Abrir navegador**: http://localhost:4202

## ¿Qué Verás?

En el navegador (puerto 4202), verás:
- Un header del Shell
- Dos secciones con componentes Card importados directamente:
  - **Card de MFE1**: Componente Card con gradiente púrpura importado sin iframe
  - **Card de MFE2**: Componente Card con gradiente rosa importado sin iframe

### ✅ Ventajas sobre iframes:
- Componentes integrados nativamente en el DOM
- Mejor rendimiento (no hay aislamiento de iframe)
- Compartir estado y eventos entre componentes más fácil
- Mejor experiencia de desarrollo (debugging más simple)

## Archivos de Configuración Clave

### federation.config.js
Configura los módulos que se exponen y las dependencias compartidas.

### angular.json
Configurado para usar el builder de Native Federation con targets personalizados.

### Cómo funciona la carga de componentes
- **shell** usa wrappers que cargan componentes dinámicamente usando `loadRemoteModule`
- Los componentes Card son standalone e independientes
- Se cargan en tiempo de ejecución cuando el componente wrapper se inicializa
- No se usan iframes: los componentes se importan directamente en el DOM

## Notas Importantes

1. ✅ **Todos los proyectos DEBEN estar ejecutándose** para que shell pueda cargar los componentes remotos
2. Los puertos están configurados: 4200 (mfe1), 4201 (mfe2), 4202 (shell)
3. Si ves errores en la consola, verifica que mfe1 y mfe2 estén corriendo en sus puertos respectivos
4. Para ver cambios en tiempo real, usa `npm start` en cada proyecto

## Verificación

1. Abre 3 terminales separadas
2. Inicia cada proyecto en su terminal correspondiente
3. Espera a que todos digan "compiled successfully"
4. Abre http://localhost:4202 en tu navegador
5. Deberías ver los 3 componentes funcionando

## Troubleshooting

**Problema**: Los componentes Card no se muestran
- **Solución**: Asegúrate de que mfe1 y mfe2 estén corriendo (http://localhost:4200 y http://localhost:4201)
- Verifica la consola del navegador para ver si hay errores de carga de módulos remotos

**Problema**: Error "Cannot find module CardComponent"
- **Solución**: Reconstruye los proyectos (npm run build) para regenerar los archivos de federation

**Problema**: Error "Cannot find module @angular-devkit/build-angular"
- **Solución**: Ya está instalado. Si persiste, ejecuta `npm install` en cada proyecto

**Problema**: Puerto ya en uso
- **Solución**: Cierra otras instancias de ng serve o cambia los puertos en angular.json
