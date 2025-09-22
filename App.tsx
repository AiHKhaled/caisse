import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import SetupView from './components/SetupView';
import { Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import { Toaster } from 'sonner';

type AppMode = 'setup' | 'pos';

const App: React.FC = () => {
  const [appMode, setAppMode] = useState<AppMode>('setup');
  
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const savedProducts = localStorage.getItem('schoolSuppliesProducts');
      return savedProducts ? JSON.parse(savedProducts) : PRODUCTS;
    } catch (error) {
      console.error("Failed to parse products from localStorage", error);
      return PRODUCTS;
    }
  });

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('schoolSuppliesProducts', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    const lowercasedFilter = searchTerm.toLowerCase();
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(lowercasedFilter)
    );
    setFilteredProducts(filtered);
  }, [searchTerm, products]);
  
  const handleAddToCart = useCallback((product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  }, []);

  const handleRemoveItem = useCallback((productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleAddProduct = useCallback((productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now(),
    };
    setProducts(prev => [...prev, newProduct]);
  }, []);

  const handleUpdateProduct = useCallback((updatedProduct: Product) => {
    setProducts(prev => prev.map(p => (p.id === updatedProduct.id ? updatedProduct : p)));
  }, []);

  const handleDeleteProduct = useCallback((productId: number) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  }, []);

  return (
    <>
      <Toaster position="top-center" richColors />
      {appMode === 'setup' ? (
        <SetupView
          products={products}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
          onSwitchToPos={() => setAppMode('pos')}
        />
      ) : (
        <div className="min-h-screen bg-slate-50 text-gray-800">
          <Header onSwitchToSetup={() => setAppMode('setup')} />
          <main className="max-w-screen-2xl mx-auto p-4">
            <div className="flex flex-col lg:flex-row lg:space-x-8">
              <ProductList
                products={filteredProducts}
                onAddToCart={handleAddToCart}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
              <div className="w-full lg:w-2/5 xl:w-1/3 mt-8 lg:mt-0">
                 <div className="sticky top-4">
                     <Cart
                        cart={cart}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemoveItem={handleRemoveItem}
                        onClearCart={handleClearCart}
                     />
                 </div>
              </div>
            </div>
          </main>
        </div>
      )}
    </>
  );
};

export default App;