import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { PRODUCT_CATEGORIES, PRODUCTS, ProductItem } from '../data/products';

interface CatalogContextValue {
  categories: string[];
  products: ProductItem[];
  loading: boolean;
  refreshCatalog: () => Promise<void>;
  applyCatalog: (categories: string[], products: ProductItem[]) => void;
}

const CatalogContext = createContext<CatalogContextValue>({
  categories: PRODUCT_CATEGORIES,
  products: PRODUCTS,
  loading: false,
  refreshCatalog: async () => {},
  applyCatalog: () => {},
});

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [categories, setCategories] = useState<string[]>(PRODUCT_CATEGORIES);
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS);
  const [loading, setLoading] = useState(true);

  const applyCatalog = useCallback((nextCategories: string[], nextProducts: ProductItem[]) => {
    if (Array.isArray(nextCategories)) {
      setCategories(nextCategories);
    }
    if (Array.isArray(nextProducts)) {
      setProducts(nextProducts);
    }
  }, []);

  const refreshCatalog = useCallback(async () => {
    try {
      const response = await fetch('/api/catalog', { cache: 'no-store' });
      if (!response.ok) return;
      const data = await response.json();
      if (Array.isArray(data?.categories) && Array.isArray(data?.products)) {
        setCategories(data.categories);
        setProducts(data.products);
      }
    } catch {
      // Keep current catalog if offline or backend unavailable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

  return (
    <CatalogContext.Provider value={{ categories, products, loading, refreshCatalog, applyCatalog }}>
      {children}
    </CatalogContext.Provider>
  );
};

export function useCatalog() {
  return useContext(CatalogContext);
}
