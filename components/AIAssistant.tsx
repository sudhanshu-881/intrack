import React, { useState, useCallback } from 'react';
import { getBusinessInsights, getStrategyInsights } from '../services/geminiService';
import type { Product } from '../types';
import { SparklesIcon, InventoryIcon, TrendingUpIcon } from './Icons';
import { useTranslations } from '../hooks';

interface AIAssistantProps {
  products: Product[];
  shopType: string;
}

const formatInsights = (text: string) => {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italics
        .replace(/^- (.*$)/gm, '<li class="flex items-start"><span class="mr-2 mt-1 text-primary">&#10003;</span><span>$1</span></li>'); // List items
};

export const AIAssistant: React.FC<AIAssistantProps> = ({ products, shopType }) => {
  const { t } = useTranslations();
  const [insights, setInsights] = useState('');
  const [loadingState, setLoadingState] = useState<'idle' | 'inventory' | 'growth'>('idle');
  const [error, setError] = useState('');

  const handleGetInsights = useCallback(async () => {
    setLoadingState('inventory');
    setError('');
    setInsights('');
    try {
      const result = await getBusinessInsights(products);
      setInsights(result);
    } catch (err) {
      setError('Failed to get insights. Please try again.');
    } finally {
      setLoadingState('idle');
    }
  }, [products]);

  const handleGetStrategyInsights = useCallback(async () => {
    setLoadingState('growth');
    setError('');
    setInsights('');
    try {
      const result = await getStrategyInsights(shopType);
      setInsights(result);
    } catch (err) {
      setError('Failed to get insights. Please try again.');
    } finally {
      setLoadingState('idle');
    }
  }, [shopType]);


  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <SparklesIcon className="h-7 w-7 text-primary" />
        <h2 className="text-xl font-bold font-display text-gray-800 dark:text-gray-100">{t('aiTitle')}</h2>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        {t('aiDescription')}
      </p>

      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={handleGetInsights}
          disabled={loadingState !== 'idle'}
          className="w-full flex justify-center items-center gap-2 bg-secondary text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-secondary-dark transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loadingState === 'inventory' ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>{t('aiGenerating')}</span>
            </>
          ) : (
            <>
              <InventoryIcon className="h-5 w-5" />
              {t('aiButton')}
            </>
          )}
        </button>
         <button
          onClick={handleGetStrategyInsights}
          disabled={loadingState !== 'idle'}
          className="w-full flex justify-center items-center gap-2 bg-primary text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-primary-dark transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loadingState === 'growth' ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>{t('aiGenerating')}</span>
            </>
          ) : (
            <>
              <TrendingUpIcon className="h-5 w-5" />
              {t('aiButtonGrowth')}
            </>
          )}
        </button>
      </div>

      <div className="mt-4 flex-1 overflow-y-auto pr-2">
        {error && <p className="text-red-500 text-center">{error}</p>}
        {insights && (
          <div className="bg-primary/5 dark:bg-primary/10 p-4 rounded-lg space-y-2">
            <h3 className="font-bold text-primary-dark dark:text-primary-light">{t('aiRecommendations')}</h3>
            <ul 
              className="text-sm text-gray-700 dark:text-gray-300 space-y-2 list-none p-0"
              dangerouslySetInnerHTML={{ __html: formatInsights(insights) }}
            />
          </div>
        )}
      </div>
    </div>
  );
};