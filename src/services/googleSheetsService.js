import { GOOGLE_CONFIG } from '../config';

/**
 * Servicio para interactuar con Google Sheets API v4
 */
class GoogleSheetsService {
  constructor() {
    this.apiKey = GOOGLE_CONFIG.API_KEY;
    this.spreadsheetId = GOOGLE_CONFIG.SPREADSHEET_ID;
    this.baseUrl = 'https://sheets.googleapis.com/v4/spreadsheets';
  }

  /**
   * Obtiene datos de una hoja específica
   * @param {string} sheetName - Nombre de la hoja
   * @param {string} range - Rango opcional (ej: 'A1:Z100')
   * @returns {Promise<Array>} - Array de filas
   */
  async fetchSheetData(sheetName, range = '') {
    try {
      const fullRange = range ? `${sheetName}!${range}` : sheetName;
      const url = `${this.baseUrl}/${this.spreadsheetId}/values/${encodeURIComponent(fullRange)}?key=${this.apiKey}`;

      const response = await fetch(url);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`Error ${response.status}: ${error.error?.message || 'Error al obtener datos'}`);
      }

      const data = await response.json();
      return data.values || [];
    } catch (error) {
      console.error('Error fetching sheet data:', error);
      throw error;
    }
  }

  /**
   * Convierte datos raw de Google Sheets a objetos JavaScript
   * @param {Array} rawData - Array con headers en primera fila y datos en resto
   * @returns {Array<Object>} - Array de objetos con los datos
   */
  parseSheetData(rawData) {
    if (!rawData || rawData.length === 0) {
      return [];
    }

    const headers = rawData[0];
    const rows = rawData.slice(1);

    return rows.map(row => {
      const obj = {};
      headers.forEach((header, index) => {
        obj[header] = row[index] !== undefined ? row[index] : '';
      });
      return obj;
    });
  }

  /**
   * Obtiene los datos de la hoja principal (Hoja 1)
   * @returns {Promise<Array>} - Array de objetos con datos parseados
   */
  async getRawData() {
    const rawData = await this.fetchSheetData(GOOGLE_CONFIG.SHEETS.RAW_DATA);
    return this.parseSheetData(rawData);
  }

  /**
   * Obtiene los datos del análisis de IA
   * @returns {Promise<Array>} - Array de objetos con datos de IA
   */
  async getAIAnalysis() {
    const rawData = await this.fetchSheetData(GOOGLE_CONFIG.SHEETS.AI_ANALYSIS);
    return this.parseSheetData(rawData);
  }

  /**
   * Obtiene todos los datos necesarios para el dashboard
   * @returns {Promise<Object>} - Objeto con rawData y aiAnalysis
   */
  async getAllData() {
    try {
      const [rawData, aiAnalysis] = await Promise.all([
        this.getRawData(),
        this.getAIAnalysis().catch(() => []) // AI analysis es opcional
      ]);

      return {
        rawData,
        aiAnalysis,
        lastUpdate: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error getting all data:', error);
      throw error;
    }
  }
}

// Exportar una instancia única (singleton)
const googleSheetsService = new GoogleSheetsService();
export default googleSheetsService;
