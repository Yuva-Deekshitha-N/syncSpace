import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Gamepad2, Languages, LogOut, Music } from 'lucide-react'
import LandingPortal from './features/landing/LandingPortal'
import MeetingRoom from './features/meeting/MeetingRoom'
import ControlBar from './features/meeting/ControlBar'

function App() {
    const [view, setView] = useState('landing') // 'landing' | 'meeting'
    const [activeTab, setActiveTab] = useState('chat') // 'chat' | 'translate' | 'game'
    const [isLofiMode, setIsLofiMode] = useState(false)

    const enterRoom = () => setView('meeting')
    const leaveRoom = () => setView('landing')

    if (view === 'landing') {
        return <LandingPortal onEnter={enterRoom} />
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`min-h-screen font-sans overflow-hidden flex transition-colors duration-700 ${isLofiMode ? 'bg-[#2a2640] text-rose-100' : 'bg-background text-foreground'}`}
        >
            {/* Sidebar / Vibe Bar */}
            <div className="w-16 md:w-20 border-r border-white/5 flex flex-col items-center py-6 gap-6 glass-panel z-50">
                <div
                    onClick={leaveRoom}
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent mb-4 flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20 cursor-pointer hover:scale-105 transition-transform"
                >
                    S
                </div>

                <div className="flex flex-col gap-4">
                    <button
                        className={`p-3 rounded-xl transition-all relative group ${activeTab === 'chat' ? 'bg-primary/20 text-primary' : 'text-muted hover:text-white hover:bg-white/5'}`}
                        onClick={() => setActiveTab('chat')}
                    >
                        <MessageSquare size={20} />
                        <span className="absolute left-14 bg-surface border border-white/10 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Chat</span>
                    </button>

                    <button
                        className={`p-3 rounded-xl transition-all relative group ${activeTab === 'translate' ? 'bg-accent/20 text-accent' : 'text-muted hover:text-white hover:bg-white/5'}`}
                        onClick={() => setActiveTab('translate')}
                    >
                        <Languages size={20} />
                        <span className="absolute left-14 bg-surface border border-white/10 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Translate</span>
                    </button>

                    <button
                        className={`p-3 rounded-xl transition-all relative group ${activeTab === 'game' ? 'bg-secondary/20 text-secondary' : 'text-muted hover:text-white hover:bg-white/5'}`}
                        onClick={() => setActiveTab('game')}
                    >
                        <Gamepad2 size={20} />
                        <span className="absolute left-14 bg-surface border border-white/10 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Games</span>
                    </button>

                    <div className="w-8 h-[1px] bg-white/10 mx-auto" />

                    <button
                        className={`p-3 rounded-xl transition-all relative group ${isLofiMode ? 'bg-indigo-400/20 text-indigo-300 animate-pulse' : 'text-muted hover:text-white'}`}
                        onClick={() => setIsLofiMode(!isLofiMode)}
                    >
                        <Music size={20} />
                        <span className="absolute left-14 bg-surface border border-white/10 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Lofi Mode</span>
                    </button>
                </div>

                <div className="mt-auto flex flex-col gap-4">
                    <button className="p-3 rounded-xl text-muted hover:text-red-400 hover:bg-red-400/10 transition-colors" onClick={leaveRoom}>
                        <LogOut size={20} />
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col relative w-full overflow-hidden">
                {/* Imported Control Bar */}
                <ControlBar />

                <div className="flex-1 flex overflow-hidden relative">
                    {/* Dynamic Content */}
                    <MeetingRoom activeTab={activeTab} />
                </div>

            </main>
        </motion.div>
    )
}

export default App
