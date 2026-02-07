"use client";

import { useGym } from "../../context/GymContext";

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onCheckout: () => void;
}

export default function CartSidebar({ isOpen, onClose, onCheckout }: CartSidebarProps) {
    const { cart, removeFromCart, updateCartQty, clearCart } = useGym();

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.cartQuantity), 0);

    return (
        <div className={`fixed inset-0 z-[120] transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
            <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm" onClick={onClose} />

            <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isOpen ? "translate-x-0" : "translate-x-full"} flex flex-col`}>
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-brand-dark text-white">
                    <div className="flex items-center gap-3">
                        <div className="bg-brand-primary p-2 rounded-xl text-brand-dark">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                        </div>
                        <h2 className="text-xl font-black italic tracking-tighter uppercase">My Shopping Cart</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h1.9l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-gray-800">Your cart is empty</h3>
                                <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">Start adding gym products</p>
                            </div>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="bg-gray-50 p-4 rounded-3xl flex gap-4 border border-gray-100 group">
                                <img
                                    src={item.image}
                                    className="w-20 h-20 object-cover rounded-2xl shadow-sm"
                                    alt={item.name}
                                />
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-sm font-black text-gray-800 line-clamp-1">{item.name}</h4>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-gray-300 hover:text-rose-500 transition-colors"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                                        </button>
                                    </div>
                                    <p className="text-xs text-brand-dark/60 font-black tracking-tighter mt-1 italic">₹{item.price.toLocaleString()}</p>

                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center bg-white rounded-xl border border-gray-200 overflow-hidden">
                                            <button
                                                onClick={() => updateCartQty(item.id, item.cartQuantity - 1)}
                                                className="px-2 py-1 hover:bg-gray-50 text-gray-400"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /></svg>
                                            </button>
                                            <span className="px-3 text-xs font-black text-gray-800 border-x border-gray-200">{item.cartQuantity}</span>
                                            <button
                                                onClick={() => updateCartQty(item.id, item.cartQuantity + 1)}
                                                className="px-2 py-1 hover:bg-gray-50 text-gray-400"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                                            </button>
                                        </div>
                                        <span className="text-sm font-black text-brand-dark">₹{(item.price * item.cartQuantity).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-8 bg-gray-50 border-t border-gray-200 space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                                <span>Total Savings</span>
                                <span className="text-emerald-500">-₹0.00</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-black text-gray-800 uppercase tracking-tighter">Grand Total</span>
                                <span className="text-3xl font-black text-brand-dark italic">₹{subtotal.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                            <button
                                onClick={onCheckout}
                                className="w-full bg-brand-dark hover:bg-brand-primary hover:text-brand-dark text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-brand-dark/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group"
                            >
                                Checkout Order
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                            </button>
                            <button
                                onClick={clearCart}
                                className="w-full text-xs font-black text-gray-400 uppercase tracking-widest hover:text-rose-500 transition-colors py-2"
                            >
                                Clear All Items
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
