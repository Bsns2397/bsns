# Dashboard para Entrenador - Google Sheets

Dashboard interactivo para entrenadores que visualiza datos de deportistas almacenados en Google Sheets. Creado con React + Recharts.

## Características

- **KPIs en tiempo real**: Total de deportistas, registros y deportistas en riesgo
- **Tabla de resumen**: Vista detallada por deportista con promedios y nivel de riesgo
- **Gráficos interactivos**:
  - Comparativa de Energía, Motivación y Confianza (barras)
  - Distribución de niveles de riesgo (donut)
  - Tendencia temporal del score general (línea)
- **Actualización automática**: Refresca datos cada 5 minutos
- **Diseño responsive**: Adaptado para desktop y tablet

## Estructura del Google Sheet

El dashboard espera encontrar las siguientes hojas:

### Hoja 1: "Hoja 1" (Datos principales)
Columnas requeridas:
- `Timestamp`: Fecha y hora (DD/MM/YYYY HH:MM:SS)
- `Nombre`: Nombre del deportista
- `Email`: Email del deportista
- `Energía`: Escala 1-10
- `Lesion`: "Yes" o "No"
- `Desc_Lesión`: Descripción de lesión (opcional)
- `Sentimiento`: Texto libre
- `Motivación`: Escala 1-10
- `Confianza`: Escala 1-10
- `Horas_Sueño`: Número decimal (ej: 7.5)
- `Calidad_Sueño`: Escala 1-10
- `Score_General`: Promedio calculado
- `Score_Descanso`: Métrica de descanso
- `Alertas`: Lista de alertas separadas por comas
- `Nivel_Riesgo`: "Low", "Medio", o "Alto"

### Hoja 2: "Analisis_IA" (Opcional)
Análisis generado por IA de los deportistas.

## Requisitos Previos

- Node.js 16+ y npm
- Cuenta de Google Cloud Platform
- Google Sheet con los datos del entrenador

## Configuración

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Google Sheets API

#### Paso 1: Crear proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. En el menú lateral, ve a "APIs y servicios" > "Biblioteca"
4. Busca "Google Sheets API" y haz clic en "Habilitar"

#### Paso 2: Crear credenciales

**Opción A: API Key (más simple, recomendado para desarrollo)**

1. Ve a "APIs y servicios" > "Credenciales"
2. Haz clic en "+ CREAR CREDENCIALES" > "Clave de API"
3. Copia la API Key generada
4. **Importante**: Restringe tu API Key:
   - Haz clic en la key creada
   - En "Restricciones de API", selecciona "Google Sheets API"
   - Guarda

**Opción B: OAuth 2.0 (más seguro para producción)**

1. Ve a "APIs y servicios" > "Credenciales"
2. Haz clic en "+ CREAR CREDENCIALES" > "ID de cliente de OAuth"
3. Selecciona "Aplicación web"
4. Añade `http://localhost:3000` a los orígenes autorizados
5. Copia el Client ID

#### Paso 3: Hacer el Google Sheet público (para API Key)

Si usas API Key, tu Google Sheet debe ser público:

1. Abre tu Google Sheet
2. Haz clic en "Compartir" (esquina superior derecha)
3. Cambia a "Cualquier persona con el enlace puede ver"
4. Asegúrate de que el acceso sea "Lector"

### 3. Configurar el Dashboard

Edita el archivo `src/config.js`:

```javascript
export const GOOGLE_CONFIG = {
  // Reemplaza con tu API Key
  API_KEY: 'TU_API_KEY_AQUI',

  // Tu Spreadsheet ID (está en la URL del Google Sheet)
  SPREADSHEET_ID: '18CcLripZYRdxU6XRntKmM2iAt-i2zzsQ_X5fmdY7lII',

  // ... resto de la configuración
};
```

**¿Dónde está el Spreadsheet ID?**

En la URL de tu Google Sheet:
```
https://docs.google.com/spreadsheets/d/[ESTE_ES_EL_ID]/edit
```

## Ejecución

### Modo Desarrollo

```bash
npm run dev
```

El dashboard se abrirá automáticamente en `http://localhost:3000`

### Modo Producción

```bash
# Compilar
npm run build

# Previsualizar
npm run preview
```

## Uso del Dashboard

### Controles Principales

- **Botón "Actualizar"**: Recarga los datos manualmente
- **Toggle "Auto"**: Activa/desactiva la actualización automática cada 5 minutos

### Secciones del Dashboard

1. **KPIs** (parte superior):
   - Total Deportistas
   - Total Registros
   - Deportistas con Riesgo (Medio o Alto)

2. **Tabla de Resumen**:
   - Vista completa de todos los deportistas
   - Promedios de energía, motivación y confianza
   - Nivel de riesgo actual (basado en último registro)
   - Ordenada por nivel de riesgo

3. **Gráfico de Comparativa General**:
   - Barras agrupadas por deportista
   - Compara energía (verde), motivación (azul) y confianza (morado)

4. **Gráfico de Distribución de Riesgo**:
   - Donut chart mostrando % de deportistas por nivel de riesgo
   - Verde (Low), Amarillo (Medio), Rojo (Alto)

5. **Gráfico de Tendencia Temporal**:
   - Evolución del score general promedio por semana
   - Solo se muestra si hay datos suficientes

## Estructura del Proyecto

```
bsns/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Dashboard.jsx    # Componente principal
│   │   ├── KPICard.jsx      # Tarjetas de KPIs
│   │   ├── AthleteTable.jsx # Tabla de deportistas
│   │   ├── ComparisonChart.jsx
│   │   ├── RiskDistributionChart.jsx
│   │   └── TrendChart.jsx
│   ├── services/            # Lógica de negocio
│   │   ├── googleSheetsService.js    # Conexión con Google Sheets
│   │   └── dataProcessingService.js  # Procesamiento de datos
│   ├── config.js            # Configuración (API Key, etc.)
│   ├── index.css            # Estilos globales
│   ├── App.jsx              # Componente raíz
│   └── main.jsx             # Punto de entrada
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Personalización

### Cambiar Colores

Edita `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'energy': '#22C55E',      // Verde
      'motivation': '#3B82F6',   // Azul
      'confidence': '#A855F7',   // Morado
      // Añade más colores personalizados
    }
  }
}
```

### Modificar Intervalo de Auto-Refresh

Edita `src/config.js`:

```javascript
// 5 minutos (300000 ms) por defecto
export const AUTO_REFRESH_INTERVAL = 300000;

// Cambiar a 10 minutos
export const AUTO_REFRESH_INTERVAL = 600000;
```

### Añadir Nuevas Métricas

1. Actualiza `dataProcessingService.js` para calcular la nueva métrica
2. Crea un nuevo componente o modifica uno existente
3. Añade el componente a `Dashboard.jsx`

## Solución de Problemas

### Error 403: "The caller does not have permission"

- Verifica que tu Google Sheet sea público (modo "Cualquier persona con el enlace")
- Confirma que Google Sheets API esté habilitada en Cloud Console
- Revisa que la API Key esté correctamente configurada en `src/config.js`

### Error: "Por favor configura tu API Key"

- Edita `src/config.js` y reemplaza `'TU_API_KEY_AQUI'` con tu API Key real

### No se muestran datos

- Verifica que las columnas en tu Google Sheet coincidan exactamente con las esperadas
- Revisa la consola del navegador (F12) para ver errores específicos
- Confirma que el `SPREADSHEET_ID` en `config.js` sea correcto

### Gráfico de Tendencia no aparece

- Necesitas al menos 2 semanas de datos para que se muestre este gráfico

## Tecnologías Utilizadas

- **React 18**: Framework de UI
- **Vite**: Build tool y dev server
- **Recharts**: Librería de gráficos
- **Tailwind CSS**: Framework de estilos
- **Google Sheets API v4**: Acceso a datos
- **date-fns**: Manejo de fechas

## Seguridad

### Para Desarrollo
- Usa API Key con restricciones
- Solo permite acceso a Google Sheets API
- Google Sheet en modo "solo lectura"

### Para Producción
- Considera usar OAuth 2.0 en lugar de API Key
- Implementa autenticación de usuario
- Usa variables de entorno para credenciales
- No expongas credenciales en el código

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo licencia MIT.

## Soporte

Para problemas o preguntas:
1. Revisa la sección "Solución de Problemas"
2. Consulta la [documentación de Google Sheets API](https://developers.google.com/sheets/api)
3. Abre un issue en el repositorio

---

Creado con ❤️ para entrenadores que quieren mejorar el seguimiento de sus deportistas
