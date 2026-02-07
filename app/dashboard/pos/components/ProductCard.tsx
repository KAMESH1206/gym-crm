"use client";

import { Product, useGym } from "../../context/GymContext";

interface ProductCardProps {
    product: Product;
    onBuyNow: (product: Product) => void;
}

export default function ProductCard({ product, onBuyNow }: ProductCardProps) {
    const { addToCart } = useGym();

    return (
        <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden group hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 flex flex-col h-full">
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden bg-gray-50">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-brand-dark border border-white/20">
                        {product.category}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
                <div className="mb-4">
                    <h3 className="text-lg font-black text-gray-800 line-clamp-1 group-hover:text-brand-dark transition-colors">{product.name}</h3>
                    <p className="text-xs text-gray-400 font-medium mt-1 line-clamp-2 h-8">{product.description}</p>
                </div>

                <div className="mt-auto">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-black text-brand-dark tracking-tighter">₹{product.price.toLocaleString()}</span>
                        <span className={`text-[10px] font-bold ${product.stock > 0 ? 'text-emerald-500' : 'text-rose-500'} uppercase tracking-widest`}>
                            {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => addToCart(product)}
                            className="bg-gray-100 hover:bg-brand-primary hover:text-brand-dark text-gray-600 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all active:scale-95"
                        >
                            Add to Cart
                        </button>
                        <button
                            onClick={() => onBuyNow(product)}
                            className="bg-brand-dark hover:bg-brand-primary hover:text-brand-dark text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-brand-dark/10"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
