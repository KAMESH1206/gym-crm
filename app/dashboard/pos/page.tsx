"use client";

import { useState } from "react";
import { useGym, Product } from "../context/GymContext";
import ProductCard from "./components/ProductCard";
import CartSidebar from "./components/CartSidebar";
import CheckoutModal from "./components/CheckoutModal";

export default function POSPage() {
    const { products, cart, addToCart, clearCart } = useGym();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    const categories = ["All", "Supplements", "Gear", "Apparel"];

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const handleBuyNow = (product: Product) => {
        addToCart(product);
        setIsCheckoutOpen(true);
    };

    const handleCheckoutComplete = (data: any) => {
        alert(`Order successful for ${data.memberName}! Total: ₹${data.total}`);
        clearCart(); // Auto clear cart after order
        setIsCheckoutOpen(false);
        setIsCartOpen(false);
    };

    return (
        <div className="p-6 md:p-10 space-y-10 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black text-gray-800 tracking-tighter italic uppercase">PRODUCT <span className="text-brand-primary">STORE</span></h1>
                    <p className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em]">Gym supplements, official gear & performance apparel</p>
                </div>

                <button
                    onClick={() => setIsCartOpen(true)}
                    className="relative group bg-brand-dark text-white p-4 rounded-2xl shadow-2xl hover:bg-brand-primary hover:text-brand-dark transition-all duration-300 active:scale-95"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h1.9l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                    {cart.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-brand-primary text-brand-dark w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border-2 border-white animate-bounce">
                            {cart.length}
                        </span>
                    )}
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex flex-col lg:flex-row gap-6 items-center bg-white/50 p-6 rounded-[2.5rem] border border-gray-100 backdrop-blur-sm shadow-sm">
                {/* Search */}
                <div className="relative w-full lg:w-96 group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-focus-within:text-brand-primary transition-colors"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full bg-white border border-gray-200 rounded-[1.5rem] pl-14 pr-6 py-4 text-sm font-bold focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary outline-none transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Categories */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto custom-scrollbar">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest whitespace-nowrap transition-all ${selectedCategory === cat
                                ? 'bg-brand-dark text-white shadow-xl shadow-brand-dark/20 scale-[1.05]'
                                : 'bg-white text-gray-400 border border-gray-100 hover:border-brand-primary hover:text-brand-dark'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onBuyNow={handleBuyNow}
                    />
                ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
                <div className="py-20 text-center space-y-4">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-gray-800 italic uppercase">No Products Found</h3>
                        <p className="text-sm text-gray-400 font-bold tracking-widest uppercase mt-1">Try searching with different keywords</p>
                    </div>
                </div>
            )}

            {/* Sidebars & Modals */}
            <CartSidebar
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                onCheckout={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                }}
            />

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                items={cart}
                onComplete={handleCheckoutComplete}
            />
        </div>
    );
}
