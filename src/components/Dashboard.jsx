import React, { useState, useEffect } from 'react';
import KPICard from './KPICard';
import AthleteTable from './AthleteTable';
import ComparisonChart from './ComparisonChart';
import RiskDistributionChart from './RiskDistributionChart';
import TrendChart from './TrendChart';
import googleSheetsService from '../services/googleSheetsService';
import dataProcessingService from '../services/dataProcessingService';
import { isConfigured, AUTO_REFRESH_INTERVAL } from '../config';

/**
 * Componente principal del Dashboard
 */
const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  /**
   * Carga los datos del Google Sheet
   */
  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      // Verificar configuración
      if (!isConfigured()) {
        throw new Error('Por favor configura tu API Key en src/config.js');
      }

      // Obtener datos de Google Sheets
      const allData = await googleSheetsService.getAllData();

      // Procesar datos
      const processedData = dataProcessingService.processAllData(allData);

      setDashboardData(processedData);
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Error loading data:', err);
      setError(err.message || 'Error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    loadData();
  }, []);

  // Auto-refresh cada 5 minutos
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      console.log('Auto-refreshing data...');
      loadData();
    }, AUTO_REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // Pantalla de carga
  if (loading && !dashboardData) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Cargando datos...</p>
        </div>
      </div>
    );
  }

  // Pantalla de error
  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={loadData}
            className="btn-primary w-full"
          >
            Reintentar
          </button>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Necesitas configurar el dashboard:</strong>
            </p>
            <ol className="text-sm text-gray-600 mt-2 list-decimal list-inside space-y-1">
              <li>Ve a Google Cloud Console</li>
              <li>Habilita Google Sheets API</li>
              <li>Crea una API Key</li>
              <li>Edita src/config.js con tu API Key</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) return null;

  const formatLastUpdate = () => {
    if (!lastUpdate) return '';
    return lastUpdate.toLocaleTimeString('es-ES');
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Dashboard del Entrenador
          </h1>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <p className="text-gray-600">
              Última actualización: {formatLastUpdate()}
            </p>
            <div className="flex gap-2">
              <button
                onClick={loadData}
                disabled={loading}
                className={`btn-secondary ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? '⟳ Actualizando...' : '↻ Actualizar'}
              </button>
              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`btn-secondary ${autoRefresh ? 'bg-green-200' : ''}`}
                title={autoRefresh ? 'Desactivar auto-refresh' : 'Activar auto-refresh'}
              >
                {autoRefresh ? '🔄 Auto (ON)' : '⏸️ Auto (OFF)'}
              </button>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <KPICard
            title="Total Deportistas"
            value={dashboardData.kpis.totalDeportistas}
            icon="👥"
            color="blue"
          />
          <KPICard
            title="Total Registros"
            value={dashboardData.kpis.totalRegistros}
            icon="📊"
            color="green"
          />
          <KPICard
            title="Deportistas con Riesgo"
            value={dashboardData.kpis.deportistasConRiesgo}
            icon="⚠️"
            color="red"
          />
        </div>

        {/* Tabla de Resumen */}
        <div className="mb-8">
          <AthleteTable data={dashboardData.athleteSummary} />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ComparisonChart data={dashboardData.comparisonChartData} />
          <RiskDistributionChart data={dashboardData.riskDistributionData} />
        </div>

        {/* Gráfico de Tendencia */}
        {dashboardData.trendChartData.length > 0 && (
          <div className="mb-8">
            <TrendChart data={dashboardData.trendChartData} />
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm mt-12 pb-8">
          <p>Dashboard creado con React + Recharts</p>
          <p className="mt-1">Datos actualizados desde Google Sheets</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
