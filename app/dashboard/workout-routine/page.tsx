"use client";

import { useState } from "react";
import WorkoutCard from "./components/WorkoutCard";

const Icons = {
    Strength: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h8" /><path d="M3 22h18" /><path d="M14 22a7 7 0 1 0 0-14h-1" /><path d="M9 14h2" /><path d="M9 12a2 2 0 1 1 4 0v2" /><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" /></svg>
    ),
    WeightLoss: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.77 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
    ),
    WeightGain: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10H7z" /><path d="M12 7V3" /><path d="M12 21v-4" /><path d="M7 12H3" /><path d="M21 12h-4" /></svg>
    ),
    Bulking: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18h8" /><path d="M3 22h18" /><path d="M18 10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2" /><path d="M14 22V10" /><path d="M6 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2" /></svg>
    ),
    Cardio: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14.5a2.5 2.5 0 0 1-5 0h-4a2.5 2.5 0 0 1-5 0" /><path d="M12 10V4" /><path d="M8 4h8" /></svg>
    ),
    Trainer: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="m16 9 2 2 4-4" /></svg>
    ),
    Plus: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
    ),
    Check: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
    )
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const exerciseMasterList = {
    strength: [
        "Bench Press", "Deadlifts", "Military Press", "Back Squats", "Weighted Pull-ups",
        "Barbell Rows", "Leg Press", "Preacher Curls", "Skull Crushers", "Lateral Raises"
    ],
    weightLoss: [
        "Burpees", "Mountain Climbers", "Jump Jumps", "Sprints", "Box Jumps",
        "KB Swings", "Battle Ropes", "Assault Bike", "Plank Jacks", "Rowing Machine"
    ],
    weightGain: [
        "Incline Bench", "Lat Pulldowns", "Bulgarian Split Squats", "Hammer Curls",
        "Dips", "RDLs", "Face Pulls", "Chest Supported Rows", "Calf Raises", "Arnold Press"
    ],
    bulking: [
        "Front Squats", "Hack Squats", "Heavy T-Bar Rows", "Tricep Dips",
        "Close Grip Bench", "Hammer Strength Press", "Dumbbell Shrugs", "Spider Curls", "Seated Rows"
    ]
};

const setRepsOptions = [
    "3 x 10", "3 x 12", "4 x 8", "4 x 10", "5 x 5", "5 x 10",
    "3 x Till Failure", "4 x 15 (Hypertrophy)", "10-12-15-20 (Drop Set)", "1 x Max Out"
];

const initialTrainers = [
    { name: "John Wick", specialty: "Bodybuilding", availability: "Morning", members: 12 },
    { name: "Sarah Connor", specialty: "Weight Loss", availability: "Evening", members: 8 },
    { name: "Mike Tyson", specialty: "Strength & Conditioning", availability: "Afternoon", members: 15 }
];

const initialWorkouts = {
    strength: {
        Mon: [{ title: "Heavy Chest", description: "Compound power.", accentColor: "bg-blue-600", details: [{ exercise: "Bench Press", sets: "5", reps: "5", rest: "180s" }] }],
        Tue: [{ title: "Back Power", description: "Rowing focus.", accentColor: "bg-blue-600", details: [{ exercise: "Deadlifts", sets: "3", reps: "5", rest: "180s" }] }],
        Wed: [{ title: "Recovery", description: "Rest day.", accentColor: "bg-gray-400", details: [] }],
        Thu: [{ title: "Shoulders", description: "Press intensity.", accentColor: "bg-blue-600", details: [{ exercise: "Military Press", sets: "4", reps: "8", rest: "120s" }] }],
        Fri: [{ title: "Legs Heavy", description: "Squat peak.", accentColor: "bg-blue-600", details: [{ exercise: "Back Squats", sets: "5", reps: "5", rest: "180s" }] }],
        Sat: [{ title: "Accessory", description: "Support work.", accentColor: "bg-blue-600", details: [{ exercise: "Plank", sets: "3", reps: "60s", rest: "30s" }] }],
        Sun: [{ title: "Rest", description: "Recharge.", accentColor: "bg-gray-400", details: [] }],
    },
    weightLoss: {
        Mon: [{ title: "HIIT Blast", description: "Circuit 1.", accentColor: "bg-emerald-600", details: [{ exercise: "Burpees", sets: "4", reps: "15", rest: "30s" }] }],
        Tue: [{ title: "Steady Cardio", description: "Cycling.", accentColor: "bg-emerald-600", details: [{ exercise: "Cycling", sets: "1", reps: "45 min", rest: "-" }] }],
        Wed: [{ title: "Swim Laps", description: "Full Body.", accentColor: "bg-emerald-600", details: [{ exercise: "Laps", sets: "10", reps: "50m", rest: "30s" }] }],
        Thu: [{ title: "KB Circuit", description: "Metabolic.", accentColor: "bg-emerald-600", details: [{ exercise: "KB Swings", sets: "5", reps: "20", rest: "20s" }] }],
        Fri: [{ title: "Sprint Day", description: "Intensity.", accentColor: "bg-emerald-600", details: [{ exercise: "Sprints", sets: "10", reps: "100m", rest: "60s" }] }],
        Sat: [{ title: "Long Walk", description: "Active recov.", accentColor: "bg-emerald-600", details: [{ exercise: "Beach Walk", sets: "1", reps: "60 min", rest: "-" }] }],
        Sun: [{ title: "Rest", description: "Hydrate.", accentColor: "bg-gray-400", details: [] }],
    },
    weightGain: {
        Mon: [{ title: "Upper Mass", description: "Chest/Back.", accentColor: "bg-amber-600", details: [{ exercise: "Incline Bench", sets: "4", reps: "10", rest: "90s" }] }],
        Tue: [{ title: "Lower Mass", description: "Leg Focus.", accentColor: "bg-amber-600", details: [{ exercise: "Leg Press", sets: "4", reps: "12", rest: "90s" }] }],
        Wed: [{ title: "Eat Big", description: "Growth day.", accentColor: "bg-gray-400", details: [] }],
        Thu: [{ title: "Arm Hypertrophy", description: "Arms focus.", accentColor: "bg-amber-600", details: [{ exercise: "Hammer Curls", sets: "4", reps: "12", rest: "60s" }] }],
        Fri: [{ title: "Compound Load", description: "RDL Focus.", accentColor: "bg-amber-600", details: [{ exercise: "RDLs", sets: "3", reps: "8", rest: "120s" }] }],
        Sat: [{ title: "Small Muscle", description: "Isolations.", accentColor: "bg-amber-600", details: [{ exercise: "Face Pulls", sets: "4", reps: "15", rest: "60s" }] }],
        Sun: [{ title: "Rest", description: "Recovery.", accentColor: "bg-gray-400", details: [] }],
    },
    bulking: {
        Mon: [{ title: "Chest Bulk", description: "Flat Press.", accentColor: "bg-purple-600", details: [{ exercise: "H. Strength Press", sets: "5", reps: "8", rest: "120s" }] }],
        Tue: [{ title: "Back Thickness", description: "Heavy Rows.", accentColor: "bg-purple-600", details: [{ exercise: "Heavy T-Bar Rows", sets: "5", reps: "8", rest: "90s" }] }],
        Wed: [{ title: "Grow Day", description: "No activity.", accentColor: "bg-gray-400", details: [] }],
        Thu: [{ title: "Delt Blast", description: "OHP Focus.", accentColor: "bg-purple-600", details: [{ exercise: "Arnold Press", sets: "4", reps: "10", rest: "90s" }] }],
        Fri: [{ title: "Quad Mass", description: "Hack Squats.", accentColor: "bg-purple-600", details: [{ exercise: "Hack Squats", sets: "5", reps: "10", rest: "120s" }] }],
        Sat: [{ title: "Arm Mass", description: "Spider Curls.", accentColor: "bg-purple-600", details: [{ exercise: "Spider Curls", sets: "4", reps: "12", rest: "60s" }] }],
        Sun: [{ title: "Active Mob", description: "Stretch.", accentColor: "bg-gray-400", details: [] }],
    }
};

export default function WorkoutRoutinePage() {
    const [activeTab, setActiveTab] = useState<keyof typeof initialWorkouts>("strength");
    const [activeDay, setActiveDay] = useState("Mon");
    const [showForm, setShowForm] = useState(false);
    const [selectedTrainer, setSelectedTrainer] = useState(initialTrainers[0].name);
    const [workouts, setWorkouts] = useState(initialWorkouts);
    const [formTrainer, setFormTrainer] = useState(initialTrainers[0].name);
    const [formDay, setFormDay] = useState("Mon");
    const [formExercise, setFormExercise] = useState("");
    const [formSetsReps, setFormSetsReps] = useState(setRepsOptions[0]);
    const [formGoal, setFormGoal] = useState<keyof typeof initialWorkouts>("strength");

    const tabs = [
        { id: "strength", label: "Strength Training", icon: Icons.Strength },
        { id: "weightLoss", label: "Weight Loss", icon: Icons.WeightLoss },
        { id: "weightGain", label: "Weight Gain", icon: Icons.WeightGain },
        { id: "bulking", label: "Bulking Mass", icon: Icons.Bulking },
    ];

    const currentRoutines = workouts[activeTab][activeDay as keyof typeof workouts['strength']];

    // Auto-select first exercise when goal changes in form
    const handleGoalChange = (newGoal: keyof typeof initialWorkouts) => {
        setFormGoal(newGoal);
        setFormExercise(exerciseMasterList[newGoal][0]);
    };

    const handleAddRoutine = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formExercise) return;

        const [sets, reps] = formSetsReps.split(' x ') || [formSetsReps, "1"];

        const newRoutine = {
            title: `${formExercise} Routine`,
            description: `Targeting ${formGoal.toUpperCase()}`,
            accentColor: formGoal === 'strength' ? 'bg-blue-600' : formGoal === 'weightLoss' ? 'bg-emerald-600' : formGoal === 'weightGain' ? 'bg-amber-600' : 'bg-purple-600',
            details: [
                { exercise: formExercise, sets: sets || "3", reps: reps || "12", rest: "60s" }
            ]
        };

        setWorkouts(prev => ({
            ...prev,
            [formGoal]: {
                ...prev[formGoal],
                [formDay]: [...(prev[formGoal][formDay as keyof typeof workouts['strength']] || []), newRoutine]
            }
        }));

        setShowForm(false);
        alert(`Successfully! Added ${formExercise} to ${formDay} for ${formGoal} plan!`);
    };

    return (
        <div className="p-8 max-w-7xl mx-auto pb-20">
            {/* HEADER */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">7-Day Premium Routines</h1>
                    <p className="text-gray-500 mt-2">Personalized workout schedules for every goal.</p>
                </div>
                <button
                    onClick={() => {
                        setFormExercise(exerciseMasterList[formGoal][0]);
                        setShowForm(true);
                    }}
                    className="flex items-center gap-2 bg-brand-dark hover:brightness-125 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-brand-dark/20 transition-all hover:scale-105 active:scale-95"
                >
                    {Icons.Plus}
                    Assign New Workout
                </button>
            </div>

            {/* TABS - GOALS */}
            <div className="flex flex-wrap gap-3 mb-6">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as keyof typeof initialWorkouts)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${activeTab === tab.id
                            ? "bg-brand-dark text-white shadow-xl -translate-y-1"
                            : "bg-white text-gray-400 hover:bg-gray-50 border border-gray-100 shadow-sm"
                            }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* DAY SELECTOR */}
            <div className="bg-white p-2 rounded-3xl border border-gray-100 shadow-xl flex gap-2 mb-10 overflow-x-auto">
                {days.map((day) => (
                    <button
                        key={day}
                        onClick={() => setActiveDay(day)}
                        className={`flex-1 min-w-[90px] py-4 rounded-2xl font-medium text-sm uppercase tracking-tighter transition-all ${activeDay === day
                            ? "bg-brand-leaf text-white shadow-lg ring-4 ring-brand-leaf/10"
                            : "bg-transparent text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                            }`}
                    >
                        {day}
                    </button>
                ))}
            </div>

            {/* WORKOUT GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentRoutines.length > 0 ? (
                    currentRoutines.map((workout, index) => (
                        <WorkoutCard
                            key={index}
                            title={workout.title}
                            description={workout.description}
                            details={workout.details}
                            icon={Icons[activeTab.charAt(0).toUpperCase() + activeTab.slice(1) as keyof typeof Icons]}
                            accentColor={workout.accentColor}
                        />
                    ))
                ) : (
                    <div className="col-span-full py-32 text-center bg-gray-50 rounded-[2.5rem] border-4 border-dashed border-gray-100 flex flex-col items-center justify-center">
                        <div className="p-4 bg-white rounded-full shadow-sm mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                        </div>
                        <p className="text-gray-400 font-bold text-xl italic">No routine scheduled for {activeDay}.</p>
                    </div>
                )}

                {/* DETAILS BOX */}
                <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl p-8 relative overflow-hidden group">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-4 rounded-2xl bg-brand-primary/10 text-brand-primary">
                            {Icons.Trainer}
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-gray-900">Assigned Expert</h3>
                            <p className="text-sm font-semibold text-gray-400">{selectedTrainer}</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="p-4 rounded-2xl bg-brand-primary/10 border border-brand-primary/20">
                            <p className="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-1">Today's Focus</p>
                            <p className="text-lg font-black text-gray-800 uppercase">{activeDay} {activeTab}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-gray-50/50 border border-gray-100">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Coach Note</p>
                            <p className="text-sm font-bold text-gray-700">Maintain high intensity and focus on breathing.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* FORM MODAL */}
            {showForm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-gray-900/80 backdrop-blur-md animate-in fade-in duration-300">
                    <div className="bg-white rounded-[2.5rem] w-full max-w-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="bg-gray-900 p-10 text-white relative">
                            <button onClick={() => setShowForm(false)} className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </button>
                            <h3 className="text-3xl font-black">Assign Exercise</h3>
                            <p className="text-white/40 mt-2 font-medium">Select predefined workouts for members.</p>
                        </div>

                        <div className="p-10">
                            <form className="space-y-6" onSubmit={handleAddRoutine}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-black text-gray-400 uppercase mb-2 ml-1">Target Goal</label>
                                        <select
                                            value={formGoal}
                                            onChange={(e) => handleGoalChange(e.target.value as any)}
                                            className="w-full bg-gray-50 border-2 border-transparent focus:border-gray-900 rounded-2xl px-5 py-4 font-bold text-gray-800 outline-none transition-all cursor-pointer"
                                        >
                                            {tabs.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-black text-gray-400 uppercase mb-2 ml-1">Workout Day</label>
                                        <select
                                            value={formDay}
                                            onChange={(e) => setFormDay(e.target.value)}
                                            className="w-full bg-gray-50 border-2 border-transparent focus:border-gray-900 rounded-2xl px-5 py-4 font-bold text-gray-800 outline-none transition-all cursor-pointer"
                                        >
                                            {days.map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase mb-2 ml-1">Select Workout Name</label>
                                    <select
                                        value={formExercise}
                                        onChange={(e) => setFormExercise(e.target.value)}
                                        className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 rounded-2xl px-5 py-4 font-bold text-gray-800 outline-none transition-all cursor-pointer"
                                    >
                                        {exerciseMasterList[formGoal].map(ex => (
                                            <option key={ex} value={ex}>{ex}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase mb-2 ml-1">Sets & Reps Selection</label>
                                    <select
                                        value={formSetsReps}
                                        onChange={(e) => setFormSetsReps(e.target.value)}
                                        className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 rounded-2xl px-5 py-4 font-bold text-gray-800 outline-none transition-all cursor-pointer"
                                    >
                                        {setRepsOptions.map(opt => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
                                    <p className="text-[10px] font-black text-orange-600 uppercase mb-1">Selected Routine Summary</p>
                                    <p className="text-sm font-bold text-gray-800">Assigning "{formExercise}" with {formSetsReps} to {formDay}'s {formGoal} plan.</p>
                                </div>

                                <button type="submit" className="w-full bg-brand-primary text-brand-dark py-5 rounded-2xl font-black text-lg shadow-xl shadow-brand-primary/30 hover:brightness-90 transition-all mt-4">
                                    Add to Schedule
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* TRAINER LIST */}
            <div className="mt-20">
                <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                    <span className="p-2 bg-gray-900 text-white rounded-lg">{Icons.Trainer}</span>
                    Expert Trainers
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {initialTrainers.map((t, i) => (
                        <div key={i} className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                            <div className="flex items-center gap-5 mb-6">
                                <div className="h-16 w-16 rounded-2xl bg-gray-900 flex items-center justify-center font-black text-2xl text-white group-hover:bg-brand-primary group-hover:text-brand-dark transition-colors">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-900 text-xl">{t.name}</h4>
                                    <p className="text-xs font-bold text-brand-primary uppercase tracking-widest">{t.specialty}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                                <div className="bg-gray-50 p-4 rounded-2xl">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase">Members</p>
                                    <p className="font-black text-gray-800">{t.members}</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-2xl">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase">Shift</p>
                                    <p className="font-black text-gray-800">{t.availability}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedTrainer(t.name)}
                                className={`w-full py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 ${selectedTrainer === t.name
                                    ? "bg-brand-leaf text-white shadow-lg shadow-brand-leaf/20"
                                    : "bg-brand-dark text-white hover:brightness-125"
                                    }`}
                            >
                                {selectedTrainer === t.name ? (
                                    <>{Icons.Check} Assigned to You</>
                                ) : (
                                    "Assign as Personal Trainer"
                                )}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    );
}
