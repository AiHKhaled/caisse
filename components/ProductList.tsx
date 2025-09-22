import React from 'react';
import { Product } from '../types';
import ProductItem from './ProductItem';
import { Search } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart, searchTerm, setSearchTerm }) => {
  return (
    <div className="w-full lg:w-3/5 xl:w-2/3">
      <div className="sticky top-0 bg-slate-50/80 backdrop-blur-sm z-5 mb-6 p-2 rounded-lg w-full">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="size-5 text-gray-400" />
            </span>
            <input
              type="text"
              placeholder="Rechercher des produits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-2 pl-10 pr-4 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 py-4">
        {products.map((product) => (
          <ProductItem key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
        {products.length === 0 && (
            <div className="col-span-full text-center py-10">
                <p className="text-gray-500 text-base">Aucun produit trouvé pour "{searchTerm}"</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;