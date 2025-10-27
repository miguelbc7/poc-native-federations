# Cómo Probar la Configuración de Native Federation

## Problema Resuelto ✅

Se instaló `@angular-devkit/build-angular` en **mfe2** y **shell** que faltaba para que funcionara con Native Federation.

## Pasos para Probar

### Opción 1: Script Automático (Recomendado)

Crea un archivo `iniciar-todo.ps1` en la raíz del proyecto:

```powershell
# Iniciar mfe1
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd mfe1; npm start"

Start-Sleep -Seconds 3

# Iniciar mfe2
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd mfe2; npm start"

Start-Sleep -Seconds 3

# Iniciar shell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd shell; npm start"
```

Luego ejecuta: `.\iniciar-todo.ps1`

### Opción 2: Manual (3 Terminales)

**Terminal 1:**
```powershell
cd mfe1
npm start
```
Espera a que diga "compiled successfully" (puerto 4200)

**Terminal 2:**
```powershell
cd mfe2
npm start
```
Espera a que diga "compiled successfully" (puerto 4201)

**Terminal 3:**
```powershell
cd shell
npm start
```
Espera a que diga "compiled successfully" (puerto 4202)

### Qué Esperar

1. **mfe1** (http://localhost:4200): Verás un componente con gradiente púrpura/azul
2. **mfe2** (http://localhost:4201): Verás un componente con gradiente rosa/rojo  
3. **shell** (http://localhost:4202): Verás ambos componentes cargados dinámicamente

## Verificación

Si todo funciona correctamente, verás en la consola del navegador (F12) que los módulos se cargan sin errores.

## ¿Qué Hacer Si No Funciona?

1. **Verifica que los 3 proyectos están corriendo** (puertos 4200, 4201, 4202)
2. **Abre la consola del navegador** (F12) y revisa si hay errores
3. **Asegúrate de que todas las dependencias están instaladas:**
   ```powershell
   # En cada proyecto
   cd mfe1
   npm install
   
   cd ../mfe2
   npm install
   
   cd ../shell
   npm install
   ```

