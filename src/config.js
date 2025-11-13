// Configuración de Google Sheets API
// IMPORTANTE: Antes de usar el dashboard, debes:
// 1. Ir a https://console.cloud.google.com/
// 2. Crear un nuevo proyecto o seleccionar uno existente
// 3. Habilitar "Google Sheets API"
// 4. Crear credenciales (API Key para desarrollo simple, u OAuth 2.0 para producción)
// 5. Crear un archivo .env con tus credenciales (ver .env.example)

export const GOOGLE_CONFIG = {
  // Tu API Key de Google Cloud Console
  // Se lee de la variable de entorno VITE_GOOGLE_API_KEY (archivo .env)
  API_KEY: import.meta.env.VITE_GOOGLE_API_KEY || 'TU_API_KEY_AQUI',

  // ID del Google Sheet (extraído de la URL)
  // Se lee de la variable de entorno VITE_SPREADSHEET_ID (archivo .env)
  SPREADSHEET_ID: import.meta.env.VITE_SPREADSHEET_ID || '18CcLripZYRdxU6XRntKmM2iAt-i2zzsQ_X5fmdY7lII',

  // Nombres de las hojas
  SHEETS: {
    RAW_DATA: 'Hoja 1',
    AI_ANALYSIS: 'Analisis_IA',
    DASHBOARD: 'Dashboards'
  },

  // Alcance de permisos (para OAuth2)
  DISCOVERY_DOCS: ['https://sheets.googleapis.com/$discovery/rest?version=v4'],
  SCOPES: 'https://www.googleapis.com/auth/spreadsheets.readonly'
};

// Para OAuth 2.0 (más seguro para producción):
// Descomenta y configura esto si usas OAuth en lugar de API Key
/*
export const OAUTH_CONFIG = {
  CLIENT_ID: 'TU_CLIENT_ID.apps.googleusercontent.com',
  ...GOOGLE_CONFIG
};
*/

// Intervalo de actualización automática (en milisegundos)
// 5 minutos = 300000 ms
export const AUTO_REFRESH_INTERVAL = 300000;

// Exportar también una función para validar la configuración
export const isConfigured = () => {
  return GOOGLE_CONFIG.API_KEY !== 'TU_API_KEY_AQUI';
};
