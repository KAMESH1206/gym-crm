"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface Member {
    id: number;
    name: string;
    phone: string;
    plan: string;
    status: string;
    expiry: string;
    avatar: string;
    age?: number;
    gender?: string;
    height?: number;
    weight?: number;
    activity?: string;
    goal: string;
    medicalHistory?: string;
    batchId?: number;
    trainerId?: string;
    nutrition?: {
        targetCalories: number;
        protein: number;
        carbs: number;
        fats: number;
    };
    dietPlan?: any[];
    dietUpdatedBy?: string;
    dietUpdatedAt?: string;
}

export interface Trainer {
    id: number;
    name: string;
    email: string;
    password?: string;
    specialization: string[];
    experience: string;
    rating: number;
    clientsCount: number;
    status: 'Active' | 'Inactive';
    image?: string;
    phone: string;
    permissions: string[]; // List of sidebar menu items allowed
}

export interface UserProfile {
    id: string | number;
    name: string;
    role: 'admin' | 'trainer';
    permissions: string[]; // ['Dashboard', 'Member', ...]
}

export type SubscriptionPlan = 'Starter' | 'Pro' | 'Elite';

interface GymSettings {
    posEnabled: boolean;
    currentPlan: SubscriptionPlan;
}

interface Workout {
    id: number;
    trainer: string;
    member: string;
    goal: string;
    exercise: string;
    sets: string;
    reps: string;
    date: string;
    video?: string;
    day: string;
}

interface Batch {
    id: number;
    name: string;
    day: string;
    time: string;
    trainer: string;
    capacity: number;
    joined: number;
    color: string;
}

export interface BillItem {
    id: string;
    description: string;
    quantity: number;
    price: number;
    validFrom?: string;
    validTo?: string;
}

export interface Bill {
    id: number;
    invoiceNumber: string;
    memberId: number;
    memberName: string;
    date: string;
    dueDate: string;
    status: 'Paid' | 'Pending' | 'Overdue';
    totalAmount: number;
    items: BillItem[];
    paymentMethod: string;
    trainerId?: number;
    trainerName?: string;
}

export interface Product {
    id: number;
    name: string;
    category: 'Supplements' | 'Gear' | 'Apparel';
    price: number;
    image: string;
    stock: number;
    description: string;
}

export interface CartItem extends Product {
    cartQuantity: number;
}

interface GymContextType {
    members: Member[];
    addMember: (member: any) => void;
    updateMember: (id: number, data: any) => void;
    deleteMember: (id: number) => void;
    workouts: Workout[];
    addWorkout: (workout: any) => void;
    updateWorkout: (id: number, data: any) => void;
    deleteWorkout: (id: number) => void;
    batches: Batch[];
    addBatch: (batch: any) => void;
    updateBatch: (id: number, data: any) => void;
    deleteBatch: (id: number) => void;
    trainers: Trainer[];
    addTrainer: (trainer: any) => void;
    updateTrainer: (id: number, data: any) => void;
    deleteTrainer: (id: number) => void;
    updateMemberDiet: (memberId: number, dietPlan: any[], trainerName: string) => void;
    settings: GymSettings;
    updateSettings: (newSettings: Partial<GymSettings>) => void;
    currentUser: UserProfile | null;
    setCurrentUser: (user: UserProfile | null) => void;
    bills: Bill[];
    addBill: (billData: any) => void;
    updateBill: (id: number, data: any) => void;
    deleteBill: (id: number) => void;
    products: Product[];
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: number) => void;
    updateCartQty: (productId: number, qty: number) => void;
    clearCart: () => void;
}

const GymContext = createContext<GymContextType | undefined>(undefined);

const INITIAL_MEMBERS: Member[] = [
    {
        id: 1, name: "Arun Kumar", plan: "Premium", status: "Active", expiry: "2024-05-20", avatar: "A", phone: "9876543210",
        goal: "loss", batchId: 1, trainerId: "Sarah Connor", nutrition: { targetCalories: 2200, protein: 154, carbs: 250, fats: 70 }
    },
    {
        id: 2, name: "Sarah Smith", plan: "Standard", status: "Expired", expiry: "2024-01-15", avatar: "S", phone: "8765432109",
        goal: "maintain", batchId: 2, trainerId: "Priya Raj", nutrition: { targetCalories: 1800, protein: 120, carbs: 200, fats: 60 }
    },
    {
        id: 3, name: "Mike Johnson", plan: "Basic", status: "Active", expiry: "2024-06-10", avatar: "M", phone: "7654321098",
        goal: "gain", batchId: 3, trainerId: "Mike Tyson", nutrition: { targetCalories: 2800, protein: 180, carbs: 350, fats: 80 }
    },
];

const INITIAL_BATCHES = [
    { id: 1, name: "Weight Loss Morning", day: "Monday", time: "07:00 AM", trainer: "Sarah Connor", capacity: 20, joined: 0, color: "bg-brand-primary text-brand-dark border-brand-primary/20" },
    { id: 2, name: "Yoga Flow Afternoon", day: "Monday", time: "04:00 PM", trainer: "Priya Raj", capacity: 15, joined: 0, color: "bg-emerald-500 text-white border-emerald-400/20" },
    { id: 3, name: "Advanced HIIT Evening", day: "Tuesday", time: "07:00 PM", trainer: "Mike Tyson", capacity: 12, joined: 0, color: "bg-orange-500 text-white border-orange-400/20" },
];

const INITIAL_TRAINERS: Trainer[] = [
    {
        id: 1,
        name: "Sarah Connor",
        email: "sarah@fitgym.com",
        specialization: ["Weight Loss", "Strength Training"],
        experience: "5 Years",
        rating: 4.8,
        clientsCount: 24,
        status: 'Active',
        phone: "9876543211",
        permissions: ["Dashboard", "Member", "Workout Routine", "Diet Chart"]
    },
    {
        id: 2,
        name: "Priya Raj",
        email: "priya@fitgym.com",
        specialization: ["Yoga", "Meditation"],
        experience: "3 Years",
        rating: 4.9,
        clientsCount: 18,
        status: 'Active',
        phone: "9876543212",
        permissions: ["Dashboard", "Member", "Diet Chart", "Batch Schedule"]
    },
    {
        id: 3,
        name: "Mike Tyson",
        email: "mike@fitgym.com",
        specialization: ["Boxing", "HIIT"],
        experience: "10 Years",
        rating: 5.0,
        clientsCount: 30,
        status: 'Active',
        phone: "9876543213",
        permissions: ["Dashboard", "Member", "Workout Routine", "Batch Schedule"]
    }
];

const INITIAL_PRODUCTS: Product[] = [
    {
        id: 1,
        name: "Premium Whey Protein",
        category: 'Supplements',
        price: 2400,
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=200",
        stock: 15,
        description: "High quality whey protein for muscle recovery."
    },
    {
        id: 2,
        name: "Pre-Workout Blast",
        category: 'Supplements',
        price: 1800,
        image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?auto=format&fit=crop&q=80&w=200",
        stock: 20,
        description: "Energy boost for intense workout sessions."
    },
    {
        id: 3,
        name: "Lifting Straps (Pair)",
        category: 'Gear',
        price: 450,
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=200",
        stock: 50,
        description: "Durable straps for heavy lifting."
    },
    {
        id: 4,
        name: "FitGym Performance Tee",
        category: 'Apparel',
        price: 850,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=200",
        stock: 30,
        description: "Breathable fabric for maximum comfort."
    },
    {
        id: 5,
        name: "Shaker Bottle 700ml",
        category: 'Gear',
        price: 350,
        image: "https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&q=80&w=200",
        stock: 40,
        description: "Leak-proof shaker for protein mixes."
    }
];

const INITIAL_BILLS: Bill[] = [
    {
        id: 1,
        invoiceNumber: "INV-2024-001",
        memberId: 1,
        memberName: "Raj Kumar",
        date: "2024-02-01",
        dueDate: "2024-02-05",
        status: 'Paid',
        totalAmount: 1500,
        paymentMethod: "UPI",
        items: [
            { id: '1', description: "Monthly Membership", quantity: 1, price: 1500 }
        ]
    },
    {
        id: 2,
        invoiceNumber: "INV-2024-002",
        memberId: 2,
        memberName: "Priya Sharma",
        date: "2024-02-03",
        dueDate: "2024-02-10",
        status: 'Pending',
        totalAmount: 3000,
        paymentMethod: "Cash",
        trainerId: 1,
        trainerName: "Bruce Wayne",
        items: [
            { id: '1', description: "Monthly Membership", quantity: 1, price: 1500 },
            { id: '2', description: "Personal Training (4 sessions)", quantity: 1, price: 1500 }
        ]
    }
];

export const ALL_MENU_ITEMS = ["Dashboard", "Member", "Workout Routine", "Diet Chart", "Batch Schedule", "Trainer List", "Billing List", "POS", "Report"];

export function GymProvider({ children }: { children: React.ReactNode }) {
    const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES);
    const [trainers, setTrainers] = useState<Trainer[]>(INITIAL_TRAINERS);
    const [bills, setBills] = useState<Bill[]>(INITIAL_BILLS);
    const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [settings, setSettings] = useState<GymSettings>({ posEnabled: true, currentPlan: 'Elite' });
    const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

    useEffect(() => {
        const savedMembers = localStorage.getItem('gym_members');
        const savedWorkouts = localStorage.getItem('gym_workouts');
        const savedBatches = localStorage.getItem('gym_batches');
        const savedTrainers = localStorage.getItem('gym_trainers');
        const savedSettings = localStorage.getItem('gym_settings');
        const savedUser = localStorage.getItem('gym_user');
        const savedBills = localStorage.getItem('gym_bills');
        if (savedMembers) setMembers(JSON.parse(savedMembers));
        if (savedWorkouts) setWorkouts(JSON.parse(savedWorkouts));
        if (savedBatches) setBatches(JSON.parse(savedBatches));
        if (savedTrainers) setTrainers(JSON.parse(savedTrainers));
        if (savedSettings) setSettings(JSON.parse(savedSettings));
        if (savedUser) setCurrentUser(JSON.parse(savedUser));
        if (savedBills) setBills(JSON.parse(savedBills));
    }, []);

    useEffect(() => {
        localStorage.setItem('gym_members', JSON.stringify(members));
        localStorage.setItem('gym_workouts', JSON.stringify(workouts));
        localStorage.setItem('gym_batches', JSON.stringify(batches));
        localStorage.setItem('gym_trainers', JSON.stringify(trainers));
        localStorage.setItem('gym_settings', JSON.stringify(settings));
        localStorage.setItem('gym_bills', JSON.stringify(bills));
        if (currentUser) {
            localStorage.setItem('gym_user', JSON.stringify(currentUser));
        } else {
            localStorage.removeItem('gym_user');
        }
    }, [members, workouts, batches, trainers, settings, currentUser, bills]);

    const addMember = (newMemberData: any) => {
        const memberWithId: Member = {
            ...newMemberData,
            id: members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1,
            avatar: newMemberData.name.charAt(0).toUpperCase(),
            expiry: getMemberExpiry(),
            status: "Active",
            plan: newMemberData.plan || "Standard",
            batchId: newMemberData.batchId ? Number(newMemberData.batchId) : (newMemberData.goal === 'loss' ? 1 : newMemberData.goal === 'maintain' ? 2 : 3)
        };
        setMembers([memberWithId, ...members]);
    };

    const deleteMember = (id: number) => {
        setMembers(members.filter(m => m.id !== id));
    };

    const updateMember = (id: number, data: any) => {
        setMembers(members.map(m => m.id === id ? { ...m, ...data } : m));
    };

    const addWorkout = (newWorkout: any) => {
        setWorkouts([newWorkout, ...workouts]);
    };

    const updateWorkout = (id: number, data: any) => {
        setWorkouts(workouts.map(w => w.id === id ? { ...w, ...data } : w));
    };

    const deleteWorkout = (id: number) => {
        setWorkouts(workouts.filter(w => w.id !== id));
    };

    const addBatch = (newBatch: any) => {
        const batchWithId = { ...newBatch, id: Date.now() };
        setBatches([batchWithId, ...batches]);
    };

    const updateBatch = (id: number, data: any) => {
        setBatches(batches.map(b => b.id === id ? { ...b, ...data } : b));
    };

    const deleteBatch = (id: number) => {
        setBatches(batches.filter(b => b.id !== id));
    };

    const addTrainer = (newTrainerData: any) => {
        const trainerWithId: Trainer = {
            ...newTrainerData,
            id: trainers.length > 0 ? Math.max(...trainers.map(t => t.id)) + 1 : 1,
            status: 'Active',
            rating: 0,
            clientsCount: 0,
            permissions: newTrainerData.permissions || ["Dashboard", "Member"]
        };
        setTrainers([trainerWithId, ...trainers]);
    };

    const updateTrainer = (id: number, data: any) => {
        setTrainers(trainers.map(t => t.id === id ? { ...t, ...data } : t));
    };

    const deleteTrainer = (id: number) => {
        setTrainers(trainers.filter(t => t.id !== id));
    };

    const addBill = (billData: any) => {
        const nextId = bills.length > 0 ? Math.max(...bills.map(b => b.id)) + 1 : 1;
        const invoiceNum = `INV-${new Date().getFullYear()}-${String(nextId).padStart(3, '0')}`;
        const newBill: Bill = {
            ...billData,
            id: nextId,
            invoiceNumber: invoiceNum,
            date: new Date().toISOString().split('T')[0]
        };
        setBills([newBill, ...bills]);
    };

    const updateBill = (id: number, data: any) => {
        setBills(bills.map(b => b.id === id ? { ...b, ...data } : b));
    };

    const deleteBill = (id: number) => {
        setBills(bills.filter(b => b.id !== id));
    };

    const addToCart = (product: Product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, cartQuantity: item.cartQuantity + 1 } : item);
            }
            return [...prev, { ...product, cartQuantity: 1 }];
        });
    };

    const removeFromCart = (productId: number) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const updateCartQty = (productId: number, qty: number) => {
        if (qty <= 0) {
            removeFromCart(productId);
            return;
        }
        setCart(prev => prev.map(item => item.id === productId ? { ...item, cartQuantity: qty } : item));
    };

    const clearCart = () => setCart([]);

    const updateMemberDiet = (memberId: number, dietPlan: any[], trainerName: string) => {
        setMembers(members.map(m => m.id === memberId ? {
            ...m,
            dietPlan,
            dietUpdatedBy: trainerName,
            dietUpdatedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
        } : m));
    };

    const updateSettings = (newSettings: Partial<GymSettings>) => {
        setSettings(prev => ({ ...prev, ...newSettings }));
    };

    return (
        <GymContext.Provider value={{
            members, addMember, updateMember, deleteMember,
            workouts, addWorkout, updateWorkout, deleteWorkout,
            batches, addBatch, updateBatch, deleteBatch,
            trainers, addTrainer, updateTrainer, deleteTrainer,
            updateMemberDiet,
            settings, updateSettings,
            currentUser, setCurrentUser,
            bills,
            addBill,
            updateBill,
            deleteBill,
            products,
            cart,
            addToCart,
            removeFromCart,
            updateCartQty,
            clearCart
        }}>
            {children}
        </GymContext.Provider>
    );
}

function getMemberExpiry() {
    return new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
}

export function useGym() {
    const context = useContext(GymContext);
    if (!context) {
        throw new Error('useGym must be used within a GymProvider');
    }
    return context;
}
