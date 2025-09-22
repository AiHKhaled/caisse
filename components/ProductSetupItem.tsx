import React from 'react';
import { Product } from '../types';
import { Trash2, Pencil } from 'lucide-react';

interface ProductSetupItemProps {
  product: Product;
  onDelete: () => void;
  onEdit: () => void;
}

const ProductSetupItem: React.FC<ProductSetupItemProps> = ({ product, onDelete, onEdit }) => {
  return (
    <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200 hover:shadow-sm transition-shadow">
      <div className="flex-1 truncate">
        <p className="font-semibold text-gray-800 truncate text-sm" title={product.name}>{product.name}</p>
      </div>
      <div className="flex items-center gap-2 ml-4 flex-shrink-0">
          <p className="font-semibold text-base text-gray-900 w-24 text-right">{product.price.toFixed(2)} DZD</p>
          <button 
            onClick={onEdit} 
            className="text-blue-500 hover:text-blue-700 p-2 rounded-full hover:bg-blue-100 transition-colors"
            aria-label={`Modifier ${product.name}`}
          >
              <Pencil className="h-4 w-4" />
          </button>
          <button 
            onClick={onDelete} 
            className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition-colors"
            aria-label={`Supprimer ${product.name}`}
          >
              <Trash2 className="h-5 w-5" />
          </button>
      </div>
    </div>
  );
};

export default ProductSetupItem;