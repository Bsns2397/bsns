import { parse, format, startOfWeek, differenceInDays } from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Servicio para procesar y calcular métricas del dashboard
 */
class DataProcessingService {
  /**
   * Parsea una fecha en formato DD/MM/YYYY HH:MM:SS
   * @param {string} dateString - Fecha en formato string
   * @returns {Date} - Objeto Date
   */
  parseDate(dateString) {
    try {
      // Intenta varios formatos
      if (dateString.includes('/')) {
        return parse(dateString, 'dd/MM/yyyy HH:mm:ss', new Date());
      }
      return new Date(dateString);
    } catch (error) {
      console.error('Error parsing date:', dateString, error);
      return new Date();
    }
  }

  /**
   * Convierte string a número, manejando diferentes formatos
   * @param {string|number} value - Valor a convertir
   * @returns {number} - Número convertido
   */
  toNumber(value) {
    if (typeof value === 'number') return value;
    if (!value || value === '') return 0;

    // Reemplazar comas por puntos si es necesario
    const cleanValue = String(value).replace(',', '.');
    const num = parseFloat(cleanValue);
    return isNaN(num) ? 0 : num;
  }

  /**
   * Calcula KPIs generales del dashboard
   * @param {Array} rawData - Datos crudos de la hoja 1
   * @returns {Object} - Objeto con los KPIs
   */
  calculateKPIs(rawData) {
    if (!rawData || rawData.length === 0) {
      return {
        totalDeportistas: 0,
        totalRegistros: 0,
        deportistasConRiesgo: 0
      };
    }

    // Total de registros
    const totalRegistros = rawData.length;

    // Obtener deportistas únicos
    const deportistasUnicos = [...new Set(rawData.map(row => row.Nombre))].filter(Boolean);
    const totalDeportistas = deportistasUnicos.length;

    // Obtener último registro por deportista
    const ultimosRegistros = this.getLatestRecordByAthlete(rawData);

    // Contar deportistas con riesgo Medio o Alto
    const deportistasConRiesgo = ultimosRegistros.filter(record => {
      const riesgo = record.Nivel_Riesgo || '';
      return riesgo === 'Medio' || riesgo === 'Alto';
    }).length;

    return {
      totalDeportistas,
      totalRegistros,
      deportistasConRiesgo
    };
  }

  /**
   * Obtiene el último registro de cada deportista
   * @param {Array} rawData - Datos crudos
   * @returns {Array} - Array con el último registro de cada deportista
   */
  getLatestRecordByAthlete(rawData) {
    const atletaMap = new Map();

    rawData.forEach(record => {
      const nombre = record.Nombre;
      if (!nombre) return;

      const fecha = this.parseDate(record.Timestamp);

      if (!atletaMap.has(nombre) || fecha > this.parseDate(atletaMap.get(nombre).Timestamp)) {
        atletaMap.set(nombre, record);
      }
    });

    return Array.from(atletaMap.values());
  }

  /**
   * Calcula resumen por deportista para la tabla
   * @param {Array} rawData - Datos crudos
   * @returns {Array} - Array de objetos con resumen por deportista
   */
  calculateAthleteSummary(rawData) {
    if (!rawData || rawData.length === 0) return [];

    // Agrupar registros por deportista
    const deportistaMap = new Map();

    rawData.forEach(record => {
      const nombre = record.Nombre;
      if (!nombre) return;

      if (!deportistaMap.has(nombre)) {
        deportistaMap.set(nombre, []);
      }
      deportistaMap.get(nombre).push(record);
    });

    // Calcular métricas por deportista
    const resumen = [];

    deportistaMap.forEach((registros, nombre) => {
      // Ordenar por fecha (más reciente primero)
      registros.sort((a, b) =>
        this.parseDate(b.Timestamp) - this.parseDate(a.Timestamp)
      );

      const ultimoRegistro = registros[0];
      const totalRegistros = registros.length;

      // Calcular promedios
      const sumaEnergia = registros.reduce((sum, r) => sum + this.toNumber(r.Energía), 0);
      const sumaMotivacion = registros.reduce((sum, r) => sum + this.toNumber(r.Motivación), 0);
      const sumaConfianza = registros.reduce((sum, r) => sum + this.toNumber(r.Confianza), 0);

      const energiaPromedio = (sumaEnergia / totalRegistros).toFixed(1);
      const motivacionPromedio = (sumaMotivacion / totalRegistros).toFixed(1);
      const confianzaPromedio = (sumaConfianza / totalRegistros).toFixed(1);

      resumen.push({
        deportista: nombre,
        totalRegistros,
        ultimaFecha: format(this.parseDate(ultimoRegistro.Timestamp), 'dd/MM/yyyy', { locale: es }),
        energiaPromedio: parseFloat(energiaPromedio),
        motivacionPromedio: parseFloat(motivacionPromedio),
        confianzaPromedio: parseFloat(confianzaPromedio),
        nivelRiesgo: ultimoRegistro.Nivel_Riesgo || 'Low'
      });
    });

    // Ordenar por nivel de riesgo (Alto > Medio > Low) y luego por nombre
    const ordenRiesgo = { 'Alto': 0, 'Medio': 1, 'Low': 2 };
    resumen.sort((a, b) => {
      const ordenA = ordenRiesgo[a.nivelRiesgo] ?? 3;
      const ordenB = ordenRiesgo[b.nivelRiesgo] ?? 3;

      if (ordenA !== ordenB) return ordenA - ordenB;
      return a.deportista.localeCompare(b.deportista);
    });

    return resumen;
  }

  /**
   * Prepara datos para el gráfico de barras comparativo
   * @param {Array} athleteSummary - Resumen por deportista
   * @returns {Array} - Datos formateados para Recharts
   */
  prepareComparisonChartData(athleteSummary) {
    return athleteSummary.map(athlete => ({
      name: athlete.deportista,
      Energía: athlete.energiaPromedio,
      Motivación: athlete.motivacionPromedio,
      Confianza: athlete.confianzaPromedio
    }));
  }

  /**
   * Prepara datos para el gráfico de donut de distribución de riesgo
   * @param {Array} athleteSummary - Resumen por deportista
   * @returns {Array} - Datos formateados para Recharts
   */
  prepareRiskDistributionData(athleteSummary) {
    const riesgoCounts = {
      Low: 0,
      Medio: 0,
      Alto: 0
    };

    athleteSummary.forEach(athlete => {
      const riesgo = athlete.nivelRiesgo || 'Low';
      if (riesgoCounts.hasOwnProperty(riesgo)) {
        riesgoCounts[riesgo]++;
      }
    });

    const total = athleteSummary.length || 1;

    return [
      {
        name: 'Riesgo Bajo',
        value: riesgoCounts.Low,
        percentage: ((riesgoCounts.Low / total) * 100).toFixed(1),
        color: '#22C55E'
      },
      {
        name: 'Riesgo Medio',
        value: riesgoCounts.Medio,
        percentage: ((riesgoCounts.Medio / total) * 100).toFixed(1),
        color: '#EAB308'
      },
      {
        name: 'Riesgo Alto',
        value: riesgoCounts.Alto,
        percentage: ((riesgoCounts.Alto / total) * 100).toFixed(1),
        color: '#EF4444'
      }
    ];
  }

  /**
   * Prepara datos para el gráfico de tendencia temporal
   * @param {Array} rawData - Datos crudos
   * @returns {Array} - Datos agrupados por semana
   */
  prepareTrendChartData(rawData) {
    if (!rawData || rawData.length === 0) return [];

    // Agrupar por semana
    const weekMap = new Map();

    rawData.forEach(record => {
      const fecha = this.parseDate(record.Timestamp);
      const inicioSemana = startOfWeek(fecha, { weekStartsOn: 1 }); // Lunes
      const weekKey = format(inicioSemana, 'yyyy-MM-dd');

      if (!weekMap.has(weekKey)) {
        weekMap.set(weekKey, {
          fecha: inicioSemana,
          scores: []
        });
      }

      const score = this.toNumber(record.Score_General);
      if (score > 0) {
        weekMap.get(weekKey).scores.push(score);
      }
    });

    // Calcular promedio por semana
    const trendData = Array.from(weekMap.entries())
      .map(([key, data]) => {
        const suma = data.scores.reduce((a, b) => a + b, 0);
        const promedio = data.scores.length > 0 ? suma / data.scores.length : 0;

        return {
          semana: format(data.fecha, 'dd/MM', { locale: es }),
          scorePromedio: parseFloat(promedio.toFixed(2))
        };
      })
      .sort((a, b) => {
        // Ordenar por fecha
        const fechaA = parse(a.semana, 'dd/MM', new Date());
        const fechaB = parse(b.semana, 'dd/MM', new Date());
        return fechaA - fechaB;
      });

    return trendData;
  }

  /**
   * Procesa todos los datos para el dashboard
   * @param {Object} allData - Datos de googleSheetsService.getAllData()
   * @returns {Object} - Objeto con todos los datos procesados
   */
  processAllData(allData) {
    const { rawData, aiAnalysis, lastUpdate } = allData;

    const kpis = this.calculateKPIs(rawData);
    const athleteSummary = this.calculateAthleteSummary(rawData);
    const comparisonChartData = this.prepareComparisonChartData(athleteSummary);
    const riskDistributionData = this.prepareRiskDistributionData(athleteSummary);
    const trendChartData = this.prepareTrendChartData(rawData);

    return {
      kpis,
      athleteSummary,
      comparisonChartData,
      riskDistributionData,
      trendChartData,
      lastUpdate
    };
  }
}

// Exportar instancia única
const dataProcessingService = new DataProcessingService();
export default dataProcessingService;
