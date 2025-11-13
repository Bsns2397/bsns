import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

/**
 * Componente para el gráfico de barras comparativo
 */
const ComparisonChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="card">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Comparativa General</h2>
        <p className="text-gray-500">No hay datos disponibles</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Comparativa General</h2>
      <p className="text-gray-500 text-sm mb-6">
        Promedios de Energía, Motivación y Confianza por deportista
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            angle={-45}
            textAnchor="end"
            height={100}
            interval={0}
            tick={{ fontSize: 12 }}
          />
          <YAxis domain={[0, 10]} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #ccc',
              borderRadius: '8px'
            }}
          />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="circle"
          />
          <Bar
            dataKey="Energía"
            fill="#22C55E"
            radius={[8, 8, 0, 0]}
            name="Energía"
          />
          <Bar
            dataKey="Motivación"
            fill="#3B82F6"
            radius={[8, 8, 0, 0]}
            name="Motivación"
          />
          <Bar
            dataKey="Confianza"
            fill="#A855F7"
            radius={[8, 8, 0, 0]}
            name="Confianza"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComparisonChart;
