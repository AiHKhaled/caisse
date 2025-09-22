import React from "react"
import { Product } from "../types"

interface ProductItemProps {
    product: Product
    onAddToCart: (product: Product) => void
}

const ProductItem: React.FC<ProductItemProps> = ({ product, onAddToCart }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col p-5 justify-between space-y-4">
            <div className="space-y-4">
                <h3 className="text-sm text-gray-800 break-words">
                    {product.name}
                </h3>
                <p className="text-base font-bold text-gray-900">
                    {product.price.toFixed(2)} DZD
                </p>
            </div>
            <button
                onClick={() => onAddToCart(product)}
                className="bg-blue-500 text-white font-semibold py-2 px-3 text-sm rounded-lg hover:bg-blue-600 transition-colors duration-300"
                aria-label={`Ajouter ${product.name} au panier`}
            >
                Ajouter
            </button>
        </div>
    )
}

export default ProductItem
