import React from "react"
import { CartItem as CartItemType } from "../types"
import { Plus, Minus, Trash2 } from "lucide-react"

interface CartItemProps {
    item: CartItemType
    onUpdateQuantity: (productId: number, newQuantity: number) => void
    onRemoveItem: (productId: number) => void
}

const CartItem: React.FC<CartItemProps> = ({
    item,
    onUpdateQuantity,
    onRemoveItem,
}) => {
    const handleIncrease = () => {
        onUpdateQuantity(item.id, item.quantity + 1)
    }

    const handleDecrease = () => {
        onUpdateQuantity(item.id, item.quantity - 1)
    }

    return (
        <div className="flex items-center justify-between py-3">
            <div className="flex-1 min-w-0 mr-4">
                <p className="font-semibold text-gray-800 truncate text-xs">
                    {item.name}
                </p>
                <p className="text-xs text-gray-500">
                    {item.price.toFixed(2)} DZD
                </p>
            </div>
            <div className="flex items-center border border-gray-300 rounded-md">
                <button
                    onClick={handleDecrease}
                    className="p-1 text-gray-600 hover:bg-gray-100 rounded-l-md"
                    aria-label="Diminuer la quantité"
                >
                    <Minus className="h-4 w-4" />
                </button>
                <span className="px-2 text-sm font-medium">
                    {item.quantity}
                </span>
                <button
                    onClick={handleIncrease}
                    className="p-1 text-gray-600 hover:bg-gray-100 rounded-r-md"
                    aria-label="Augmenter la quantité"
                >
                    <Plus className="h-4 w-4" />
                </button>
            </div>
            <div className="flex-1 flex items-center justify-end ml-4">
                <p className=" font-semibold text-sm mx-2">
                    {(item.price * item.quantity).toFixed(2)} DZD
                </p>
                <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-red-500 hover:text-red-700"
                    aria-label={`Retirer ${item.name}`}
                >
                    <Trash2 className="size-4" />
                </button>
            </div>
        </div>
    )
}

export default CartItem
