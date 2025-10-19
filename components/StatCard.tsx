import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: 'primary' | 'secondary' | 'warning' | 'success';
}

const colorClasses = {
  primary: 'bg-primary/10 border-primary/20',
  secondary: 'bg-secondary/10 border-secondary/20',
  warning: 'bg-warning/10 border-warning/20',
  success: 'bg-success/10 border-success/20',
};

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
  return (
    <div className={`p-5 bg-white dark:bg-gray-800 rounded-xl shadow-md border-l-4 ${colorClasses[color]} flex items-center space-x-4 transition-transform hover:scale-105 hover:shadow-lg`}>
      <div className="flex-shrink-0">{icon}</div>
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{title}</p>
        <p className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white font-display">{value}</p>
      </div>
    </div>
  );
};
