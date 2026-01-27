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
}

const GymContext = createContext<GymContextType | undefined>(undefined);

const INITIAL_MEMBERS = [
    { id: 1, name: "Arun Kumar", plan: "Premium", status: "Active", expiry: "2024-05-20", avatar: "A", phone: "9876543210" },
    { id: 2, name: "Sarah Smith", plan: "Standard", status: "Expired", expiry: "2024-01-15", avatar: "S", phone: "8765432109" },
    { id: 3, name: "Mike Johnson", plan: "Basic", status: "Active", expiry: "2024-06-10", avatar: "M", phone: "7654321098" },
];

const INITIAL_BATCHES = [
    { id: 1, name: "Zumba Dance", day: "Monday", time: "07:00 AM", trainer: "Sarah Connor", capacity: 20, joined: 12, color: "bg-pink-500" },
    { id: 2, name: "Advanced Yoga", day: "Monday", time: "06:00 AM", trainer: "Priya Raj", capacity: 15, joined: 15, color: "bg-emerald-500" },
    { id: 3, name: "HIIT Blast", day: "Tuesday", time: "05:00 PM", trainer: "Mike Tyson", capacity: 12, joined: 8, color: "bg-orange-500" },
];

export function GymProvider({ children }: { children: React.ReactNode }) {
    const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES);

    useEffect(() => {
        const savedMembers = localStorage.getItem('gym_members');
        const savedWorkouts = localStorage.getItem('gym_workouts');
        const savedBatches = localStorage.getItem('gym_batches');
        if (savedMembers) setMembers(JSON.parse(savedMembers));
        if (savedWorkouts) setWorkouts(JSON.parse(savedWorkouts));
        if (savedBatches) setBatches(JSON.parse(savedBatches));
    }, []);

    useEffect(() => {
        localStorage.setItem('gym_members', JSON.stringify(members));
        localStorage.setItem('gym_workouts', JSON.stringify(workouts));
        localStorage.setItem('gym_batches', JSON.stringify(batches));
    }, [members, workouts, batches]);

    const addMember = (newMemberData: any) => {
        const memberWithId = {
            ...newMemberData,
            id: members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1,
            avatar: newMemberData.name.charAt(0).toUpperCase(),
            expiry: getMemberExpiry(),
            status: "Active",
            plan: "Standard",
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

    return (
        <GymContext.Provider value={{
            members, addMember, updateMember, deleteMember,
            workouts, addWorkout, updateWorkout, deleteWorkout,
            batches, addBatch, updateBatch, deleteBatch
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
