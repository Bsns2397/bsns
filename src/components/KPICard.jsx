import React from 'react';

/**
 * Componente para mostrar una tarjeta de KPI
 */
const KPICard = ({ title, value, icon, color = 'blue' }) => {
  const colorClasses = {
    blue: 'text-blue-600 bg-blue-100',
    green: 'text-green-600 bg-green-100',
    red: 'text-red-600 bg-red-100',
    yellow: 'text-yellow-600 bg-yellow-100',
    purple: 'text-purple-600 bg-purple-100'
  };

  return (
    <div className="kpi-card hover:shadow-lg transition-shadow duration-200">
      <div className={`w-16 h-16 rounded-full ${colorClasses[color]} flex items-center justify-center mb-4`}>
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wide mb-2">
        {title}
      </h3>
      <p className="text-4xl font-bold text-gray-800">
        {value}
      </p>
    </div>
  );
};

export default KPICard;
