# Guía Rápida de Configuración

Esta guía te ayudará a poner en marcha el dashboard en 10 minutos.

## Paso 1: Instalar Node.js

Si no tienes Node.js instalado:

1. Ve a https://nodejs.org/
2. Descarga la versión LTS (recomendada)
3. Instala siguiendo las instrucciones

Verifica la instalación:
```bash
node --version
npm --version
```

## Paso 2: Instalar Dependencias del Proyecto

En la carpeta del proyecto, ejecuta:

```bash
npm install
```

Esto instalará todas las librerías necesarias (React, Recharts, etc.)

## Paso 3: Configurar Google Cloud

### 3.1. Crear Proyecto en Google Cloud

1. Abre https://console.cloud.google.com/
2. Haz clic en el selector de proyectos (arriba a la izquierda)
3. Clic en "NUEVO PROYECTO"
4. Nombre: "Dashboard Entrenador" (o el que prefieras)
5. Haz clic en "CREAR"
6. Espera unos segundos y selecciona el proyecto creado

### 3.2. Habilitar Google Sheets API

1. En el menú lateral (☰), ve a "APIs y servicios" > "Biblioteca"
2. En el buscador, escribe "Google Sheets API"
3. Haz clic en "Google Sheets API"
4. Haz clic en el botón azul "HABILITAR"
5. Espera a que se habilite (unos segundos)

### 3.3. Crear API Key

1. Ve a "APIs y servicios" > "Credenciales"
2. Haz clic en "+ CREAR CREDENCIALES" (arriba)
3. Selecciona "Clave de API"
4. Se creará la key y aparecerá un popup
5. **COPIA LA API KEY** (guárdala temporalmente)
6. Haz clic en "RESTRINGIR CLAVE" (muy importante para seguridad)

### 3.4. Restringir la API Key

1. En la página de la clave, busca "Restricciones de API"
2. Selecciona "Restringir clave"
3. En la lista, marca solo "Google Sheets API"
4. Haz clic en "GUARDAR" (abajo)

## Paso 4: Hacer el Google Sheet Público

Tu Google Sheet debe ser accesible públicamente (solo lectura):

1. Abre tu Google Sheet: https://docs.google.com/spreadsheets/d/18CcLripZYRdxU6XRntKmM2iAt-i2zzsQ_X5fmdY7lII/edit
2. Haz clic en "Compartir" (botón azul, esquina superior derecha)
3. En "Acceso general", cambia de "Restringido" a "Cualquier persona con el enlace"
4. Asegúrate de que esté en modo "Lector" (no Editor)
5. Haz clic en "Listo"

**Nota de seguridad**: El Sheet será público pero solo lectura. Nadie podrá editar tus datos.

## Paso 5: Configurar el Dashboard

1. Abre el archivo `src/config.js` en tu editor de código
2. Busca la línea que dice:
   ```javascript
   API_KEY: 'TU_API_KEY_AQUI',
   ```
3. Reemplaza `'TU_API_KEY_AQUI'` con tu API Key (entre comillas):
   ```javascript
   API_KEY: 'AIzaSyBx1234567890abcdefghijklmnopqrs',
   ```
4. Verifica que el `SPREADSHEET_ID` sea correcto (ya está configurado):
   ```javascript
   SPREADSHEET_ID: '18CcLripZYRdxU6XRntKmM2iAt-i2zzsQ_X5fmdY7lII',
   ```
5. Guarda el archivo

## Paso 6: Ejecutar el Dashboard

En la terminal, en la carpeta del proyecto, ejecuta:

```bash
npm run dev
```

Deberías ver algo como:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

El navegador se abrirá automáticamente en `http://localhost:3000`

## Verificación

Si todo está bien, deberías ver:

✅ Dashboard cargando con los 3 KPIs en la parte superior
✅ Tabla con el resumen de deportistas
✅ 3 gráficos (barras, donut y línea temporal)
✅ Botones de "Actualizar" y "Auto" funcionando

## Problemas Comunes

### ❌ Error: "Por favor configura tu API Key"

**Solución**:
- Revisa que editaste `src/config.js` correctamente
- Verifica que la API Key no tenga espacios extra
- Asegúrate de guardar el archivo

### ❌ Error 403: "The caller does not have permission"

**Solución**:
- Verifica que Google Sheets API esté habilitada
- Confirma que el Google Sheet sea público ("Cualquier persona con el enlace")
- Revisa que la API Key esté restringida solo a Google Sheets API

### ❌ Error: "No hay datos disponibles"

**Solución**:
- Verifica que el `SPREADSHEET_ID` en `config.js` sea correcto
- Confirma que la hoja se llame exactamente "Hoja 1"
- Revisa que las columnas tengan los nombres exactos (con acentos y mayúsculas/minúsculas correctas)

### ❌ La página no carga / se queda en blanco

**Solución**:
- Abre la consola del navegador (F12)
- Busca errores en rojo
- Si dice "module not found", ejecuta `npm install` nuevamente

## Próximos Pasos

Una vez funcionando:

1. **Personalizar colores**: Edita `tailwind.config.js`
2. **Cambiar intervalo de actualización**: Edita `AUTO_REFRESH_INTERVAL` en `src/config.js`
3. **Añadir más deportistas**: Simplemente añade filas en tu Google Sheet
4. **Exportar para producción**: Ejecuta `npm run build`

## Ayuda Adicional

- README completo: Ver archivo `README.md`
- Documentación de Google Sheets API: https://developers.google.com/sheets/api
- Soporte de Vite: https://vitejs.dev/

---

¿Listo? ¡A correr! 🏃‍♂️💪
