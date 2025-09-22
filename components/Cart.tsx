import React, { useState } from 'react';
import { CartItem as CartItemType } from '../types';
import CartItem from './CartItem';
import { XCircle } from 'lucide-react';

interface CartProps {
  cart: CartItemType[];
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
}

const Cart: React.FC<CartProps> = ({ cart, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleFinalize = () => {
    onClearCart();
    setIsConfirming(false);
  };

  return (
    <>
      <div className="w-full bg-white shadow-none rounded-lg mt-2">
          <div className="p-6 h-full flex flex-col">
              <div className="flex justify-between items-center border-b pb-4 mb-4">
                  <h2 className="text-lg font-bold text-gray-800">Vente Actuelle</h2>
                  <button
                      onClick={onClearCart}
                      disabled={cart.length === 0}
                      className="flex items-center text-xs font-medium text-red-500 hover:text-red-700 disabled:text-gray-400 disabled:cursor-not-allowed"
                  >
                      <XCircle className="w-4 h-4 mr-1"/>
                      Tout Effacer
                  </button>
              </div>
              <div className="flex-grow overflow-y-auto pr-2 -mr-2" style={{maxHeight: 'calc(100vh - 350px)'}}>
                  {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                      <p className="text-base">Votre panier est vide.</p>
                      <p className="text-sm">Ajoutez des produits pour commencer.</p>
                  </div>
                  ) : (
                  cart.map((item) => (
                      <CartItem
                      key={item.id}
                      item={item}
                      onUpdateQuantity={onUpdateQuantity}
                      onRemoveItem={onRemoveItem}
                      />
                  ))
                  )}
              </div>
              {cart.length > 0 && (
                  <div className="mt-6 pt-6 border-t">
                      <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                          <span>Total</span>
                          <span>{total.toFixed(2)} DZD</span>
                      </div>
                      <button
                        onClick={() => setIsConfirming(true)}
                        disabled={cart.length === 0}
                        className="w-full bg-green-500 text-white font-bold py-2 rounded-lg text-base hover:bg-green-600 transition-colors duration-300 disabled:bg-green-300 disabled:cursor-not-allowed"
                      >
                          Finaliser la Vente
                      </button>
                  </div>
              )}
          </div>
      </div>
      {isConfirming && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm">
            <h3 className="text-lg font-bold text-gray-900">Confirmer la Vente</h3>
            <p className="text-gray-600 mt-2 mb-4 text-sm">
              Le montant total pour cette vente est de <span className="font-bold text-base">{total.toFixed(2)} DZD</span>.
            </p>
            <div className="flex justify-end gap-3 mt-4">
              <button onClick={() => setIsConfirming(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm font-semibold">
                Annuler
              </button>
              <button onClick={handleFinalize} className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 text-sm font-semibold">
                Terminé
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;