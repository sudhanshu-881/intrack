import React, { useMemo } from 'react';
import type { Product } from '../types';
import { StatCard } from './StatCard';
import { ProductTable } from './ProductTable';
import { AIAssistant } from './AIAssistant';
import { AlertTriangleIcon, ClockIcon, TrendingUpIcon, InventoryIcon, PlusIcon, UploadIcon } from './Icons';
import { useTranslations } from '../hooks';

interface DashboardProps {
  products: Product[];
  shopType: string;
  onAddProductClick: () => void;
  onBulkImportClick: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ products, shopType, onAddProductClick, onBulkImportClick }) => {
  const { t } = useTranslations();
  const dashboardData = useMemo(() => {
    const lowStockProducts = products.filter(p => p.stock < p.lowStockThreshold);
    const expiringSoonProducts = products.filter(p => {
      const expiry = new Date(p.expiryDate);
      const today = new Date();
      const diffTime = expiry.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 && diffDays <= 7;
    });

    const topSellingProducts = [...products]
      .sort((a, b) => b.price * (50 - b.stock) - a.price * (50 - a.stock))
      .slice(0, 5);
      
    return { lowStockProducts, expiringSoonProducts, topSellingProducts };
  }, [products]);

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t('totalProducts')} 
          value={products.length.toString()} 
          icon={<InventoryIcon className="h-8 w-8 text-primary" />} 
          color="primary" 
        />
        <StatCard 
          title={t('lowStockItems')} 
          value={dashboardData.lowStockProducts.length.toString()} 
          icon={<AlertTriangleIcon className="h-8 w-8 text-secondary" />} 
          color="secondary" 
        />
        <StatCard 
          title={t('expiringSoon')} 
          value={dashboardData.expiringSoonProducts.length.toString()} 
          icon={<ClockIcon className="h-8 w-8 text-warning" />} 
          color="warning" 
        />
         <StatCard 
          title={t('topSelling')}
          value={dashboardData.topSellingProducts[0]?.name || t('notAvailable')}
          icon={<TrendingUpIcon className="h-8 w-8 text-success" />} 
          color="success" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Assistant */}
        <div className="lg:col-span-1">
            <AIAssistant products={products} shopType={shopType} />
        </div>
        
        {/* Quick Actions and Alerts */}
        <div className="lg:col-span-2 space-y-8">
             <div>
                <h2 className="text-xl font-bold font-display text-gray-700 dark:text-gray-200 mb-4">{t('quickActions')}</h2>
                <div className="flex flex-wrap gap-4">
                    <button onClick={onAddProductClick} className="flex items-center gap-2 bg-primary text-white font-semibold py-3 px-5 rounded-lg shadow-md hover:bg-primary-dark transition-transform hover:scale-105">
                        <PlusIcon className="h-5 w-5"/> {t('addNewProduct')}
                    </button>
                    <button onClick={onBulkImportClick} className="flex items-center gap-2 bg-gray-600 text-white font-semibold py-3 px-5 rounded-lg shadow-md hover:bg-gray-700 transition-transform hover:scale-105">
                        <UploadIcon className="h-5 w-5"/> {t('bulkImport')}
                    </button>
                </div>
            </div>
            
          {dashboardData.lowStockProducts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold font-display text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
                <AlertTriangleIcon className="h-6 w-6 text-secondary" /> {t('lowStockAlerts')}
              </h2>
              <ProductTable products={dashboardData.lowStockProducts.slice(0, 5)} compact />
            </div>
          )}

          {dashboardData.expiringSoonProducts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold font-display text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
                <ClockIcon className="h-6 w-6 text-warning" /> {t('expiringSoon')}
              </h2>
              <ProductTable products={dashboardData.expiringSoonProducts.slice(0, 5)} compact />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};