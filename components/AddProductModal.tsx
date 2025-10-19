import React, { useState, KeyboardEvent } from 'react';
import type { Product } from '../types';
import { CloseIcon } from './Icons';
import { useTranslations } from '../hooks';

interface AddProductModalProps {
  onClose: () => void;
  onAddProduct: (product: Omit<Product, 'id'>) => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({ onClose, onAddProduct }) => {
  const { t } = useTranslations();
  const [product, setProduct] = useState({
    name: '',
    category: '',
    stock: 0,
    lowStockThreshold: 10,
    price: 0,
    expiryDate: '',
    supplier: '',
    imageUrl: `https://picsum.photos/seed/${Date.now()}/200`
  });

  const [variants, setVariants] = useState<string[]>([]);
  const [currentVariant, setCurrentVariant] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: name === 'stock' || name === 'price' || name === 'lowStockThreshold' ? parseFloat(value) : value }));
  };
  
  const handleAddVariant = () => {
    if (currentVariant.trim() && !variants.includes(currentVariant.trim())) {
      setVariants([...variants, currentVariant.trim()]);
      setCurrentVariant('');
    }
  };
  
  const handleVariantKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddVariant();
    }
  };

  const handleRemoveVariant = (variantToRemove: string) => {
    setVariants(variants.filter(v => v !== variantToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProduct({...product, variants});
  };

  const inputClass = "mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 focus:ring-primary focus:border-primary";
  const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-300";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center sticky top-0 bg-white dark:bg-gray-800 z-10">
          <h2 className="text-xl font-bold font-display text-gray-800 dark:text-gray-100">{t('modalAddTitle')}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <CloseIcon className="h-6 w-6"/>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>{t('productName')}</label>
              <input type="text" name="name" value={product.name} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{t('category')}</label>
              <input type="text" name="category" value={product.category} onChange={handleChange} required className={inputClass} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>{t('stock')}</label>
              <input type="number" name="stock" value={product.stock} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{t('price')} (₹)</label>
              <input type="number" name="price" step="0.01" value={product.price} onChange={handleChange} required className={inputClass} />
            </div>
             <div>
              <label className={labelClass}>{t('lowStockAt')}</label>
              <input type="number" name="lowStockThreshold" value={product.lowStockThreshold} onChange={handleChange} required className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass}>{t('supplier')}</label>
            <input type="text" name="supplier" value={product.supplier} onChange={handleChange} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t('expiryDate')}</label>
            <input type="date" name="expiryDate" value={product.expiryDate} onChange={handleChange} required className={`${inputClass} [color-scheme:light] dark:[color-scheme:dark]`} />
          </div>
          
          <div>
            <label className={labelClass}>{t('variantsLabel')}</label>
            <div className="flex mt-1">
                <input 
                    type="text"
                    value={currentVariant}
                    onChange={(e) => setCurrentVariant(e.target.value)}
                    onKeyDown={handleVariantKeyDown}
                    placeholder={t('variantsPlaceholder')}
                    className="flex-grow border border-gray-300 dark:border-gray-600 rounded-l-md shadow-sm p-2 bg-white dark:bg-gray-700"
                />
                <button type="button" onClick={handleAddVariant} className="bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold py-2 px-4 rounded-r-md hover:bg-gray-300 dark:hover:bg-gray-500">{t('add')}</button>
            </div>
             {variants.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                    {variants.map(v => (
                        <span key={v} className="flex items-center gap-1 bg-primary/10 text-primary dark:text-primary-light text-sm font-medium px-2 py-1 rounded-full">
                            {v}
                            <button type="button" onClick={() => handleRemoveVariant(v)} className="text-primary dark:text-primary-light hover:text-primary-dark">
                                <CloseIcon className="h-3 w-3" />
                            </button>
                        </span>
                    ))}
                </div>
            )}
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500">{t('cancel')}</button>
            <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark">{t('addProduct')}</button>
          </div>
        </form>
      </div>
    </div>
  );
};