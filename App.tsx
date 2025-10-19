import React, { useState, useCallback, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Inventory } from './components/Inventory';
import type { Product, Notification, Language } from './types';
import { MOCK_PRODUCTS } from './constants';
import { AddProductModal } from './components/AddProductModal';
import { MenuIcon, PlusIcon } from './components/Icons';
import { Onboarding } from './components/Onboarding';
import { BulkImportModal } from './components/BulkImportModal';
import { useTranslations, useLocalStorage } from './hooks';
import { Toast } from './components/Toast';

export type View = 'dashboard' | 'inventory';

const App: React.FC = () => {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(() => localStorage.getItem('onboardingComplete') === 'true');
  const [shopName, setShopName] = useState(() => localStorage.getItem('shopName') || 'InvenShop');
  const [shopType, setShopType] = useState(() => localStorage.getItem('shopType') || 'General Store');

  const { t, setLanguage } = useTranslations();

  const [view, setView] = useState<View>('dashboard');
  const [products, setProducts] = useLocalStorage<Product[]>('products', MOCK_PRODUCTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkImportModalOpen, setIsBulkImportModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const handleOnboardingComplete = (name: string, type: string, lang: Language) => {
    localStorage.setItem('onboardingComplete', 'true');
    localStorage.setItem('shopName', name);
    localStorage.setItem('shopType', type);
    setIsOnboardingComplete(true);
    setShopName(name);
    setShopType(type);
    setLanguage(lang);
  };
  
  const handleAddProduct = useCallback((newProduct: Omit<Product, 'id'>) => {
    setProducts(prevProducts => [
      { ...newProduct, id: `prod-${Date.now()}` },
      ...prevProducts,
    ]);
    setIsModalOpen(false);
  }, [setProducts]);

  const handleBulkAddProducts = useCallback((newProducts: Omit<Product, 'id'>[]) => {
    const productsWithIds = newProducts.map((p, index) => ({
      ...p,
      id: `bulk-${Date.now()}-${index}`
    }));
    setProducts(prev => [...productsWithIds, ...prev]);
    setIsBulkImportModalOpen(false);
  }, [setProducts]);

  const addNotification = useCallback((message: string, type: Notification['type']) => {
    const newNotification: Notification = {
      id: Date.now(),
      message,
      type
    };
    setNotifications(prev => [...prev, newNotification]);
  }, []);

  const removeNotification = useCallback((id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const updateProductStock = useCallback((productId: string, newStock: number) => {
    let productToUpdate: Product | undefined;
    
    setProducts(prevProducts =>
      prevProducts.map(p => {
        if (p.id === productId) {
          productToUpdate = p;
          return { ...p, stock: newStock };
        }
        return p;
      })
    );
    
    if (productToUpdate && productToUpdate.stock >= productToUpdate.lowStockThreshold && newStock < productToUpdate.lowStockThreshold) {
      addNotification(t('lowStockNotification', productToUpdate.name), 'info');
    }

  }, [addNotification, setProducts, t]);

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard products={products} shopType={shopType} onAddProductClick={() => setIsModalOpen(true)} onBulkImportClick={() => setIsBulkImportModalOpen(true)} />;
      case 'inventory':
        return <Inventory products={products} updateProductStock={updateProductStock} onBulkImportClick={() => setIsBulkImportModalOpen(true)} />;
      default:
        return <Dashboard products={products} shopType={shopType} onAddProductClick={() => setIsModalOpen(true)} onBulkImportClick={() => setIsBulkImportModalOpen(true)} />;
    }
  };

  if (!isOnboardingComplete) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex h-screen bg-base-200 dark:bg-gray-900 font-sans">
      <Sidebar view={view} setView={setView} isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} shopName={shopName} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white dark:bg-gray-800 shadow-sm p-4 flex justify-between items-center z-10">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300">
             <MenuIcon className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold font-display text-gray-800 dark:text-gray-100 uppercase">{t('viewTitle', view)}</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-primary-dark transition-colors duration-300"
          >
            <PlusIcon className="h-5 w-5" />
            <span className="hidden sm:inline">{t('addProduct')}</span>
          </button>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-base-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
          {renderView()}
        </main>
      </div>

      {/* Notification Toasts */}
      <div className="fixed top-5 right-5 z-[100] space-y-3">
        {notifications.map(notification => (
            <Toast key={notification.id} notification={notification} onClose={removeNotification} />
        ))}
      </div>

      {isModalOpen && (
        <AddProductModal
          onClose={() => setIsModalOpen(false)}
          onAddProduct={handleAddProduct}
        />
      )}
      {isBulkImportModalOpen && (
        <BulkImportModal
          onClose={() => setIsBulkImportModalOpen(false)}
          onImport={handleBulkAddProducts}
        />
      )}
    </div>
  );
};

export default App;