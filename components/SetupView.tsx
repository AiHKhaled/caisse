import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import ProductSetupItem from './ProductSetupItem';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

interface SetupViewProps {
  products: Product[];
  onAddProduct: (productData: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: number) => void;
  onSwitchToPos: () => void;
}

const SetupView: React.FC<SetupViewProps> = ({ products, onAddProduct, onUpdateProduct, onDeleteProduct, onSwitchToPos }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setPrice(String(editingProduct.price));
    } else {
      setName('');
      setPrice('');
    }
  }, [editingProduct]);

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(price);
    if (name.trim() && !isNaN(priceNum) && priceNum >= 0) {
      if (editingProduct) {
        onUpdateProduct({ ...editingProduct, name: name.trim(), price: priceNum });
      } else {
        onAddProduct({ name: name.trim(), price: priceNum });
      }
      setEditingProduct(null);
    } else {
      toast.error('Veuillez remplir tous les champs avec des données valides.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-between lg:items-center mb-8 gap-4">
          <h1 className="text-lg lg:text-3xl font-bold text-gray-800">Gérer les Produits</h1>
          <button
            onClick={onSwitchToPos}
            disabled={products.length === 0}
            className="flex items-center justify-between font-semibold text-white bg-blue-500 py-3 px-5 rounded-lg hover:bg-blue-600 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg text-sm"
          >
            Aller à la Caisse <ArrowRight className="size-5 ml-2" />
          </button>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm">
            <h2 className="lg:text-xl font-semibold mb-4 text-gray-700 border-b pb-2">
              {editingProduct ? 'Modifier le Produit' : 'Ajouter un Produit'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="productName" className="block text-xs font-medium text-gray-600">Nom du Produit</label>
                <input id="productName" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="ex: Cahier à spirale" className="mt-1 w-full py-2 px-3 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"/>
              </div>
              <div>
                <label htmlFor="productPrice" className="block text-xs font-medium text-gray-600">Prix (DZD)</label>
                <input id="productPrice" type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="ex: 2.99" step="0.01" min="0" className="mt-1 w-full py-2 px-3 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"/>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                 {editingProduct && (
                    <button type="button" onClick={handleCancelEdit} className="w-full bg-gray-500 text-white font-bold py-2 rounded-lg text-base hover:bg-gray-600 transition-colors duration-300">
                        Annuler
                    </button>
                 )}
                <button type="submit" className="w-full bg-green-500 text-white font-bold py-2 rounded-lg text-base hover:bg-green-600 transition-colors duration-300">
                  {editingProduct ? 'Mettre à jour' : 'Ajouter le Produit'}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg">
            <h2 className=" lg:text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Inventaire Actuel ({products.length})</h2>
            <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2 -mr-2">
              {products.length > 0 ? (
                products.map(p => (
                  <ProductSetupItem key={p.id} product={p} onDelete={() => onDeleteProduct(p.id)} onEdit={() => setEditingProduct(p)} />
                ))
              ) : (
                <div className="text-center py-10 text-gray-500 text-sm">
                    <p>Aucun produit pour le moment.</p>
                    <p>Utilisez le formulaire pour ajouter votre premier article !</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SetupView;