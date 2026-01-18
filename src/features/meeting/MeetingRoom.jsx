import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatPanel, TranslatePanel, GamePanel } from '../sidebar/SidebarPanels'
import CaptionsOverlay from './CaptionsOverlay'

export default function MeetingRoom({ activeTab }) {
    return (
        <div className="flex-1 p-6 h-full overflow-hidden flex flex-col gap-6">
            <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 min-h-0">

                {/* Main Stage (Video/Content) */}
                <div className="md:col-span-8 lg:col-span-9 rounded-[2.5rem] bg-surface/40 border border-white/5 backdrop-blur-sm relative overflow-hidden group">
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-muted/40">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-32 h-32 rounded-full border-4 border-dashed border-white/10 flex items-center justify-center mb-4"
                        >
                            <span className="text-4xl text-white/20">+</span>
                        </motion.div>
                        <p>Waiting for presentation...</p>
                    </div>

                    <div className="absolute top-6 left-6 flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                        <div className="w-3 h-3 rounded-full bg-green-400/80" />
                    </div>

                    {/* Captions Overlay */}
                    <CaptionsOverlay isActive={true} />
                </div>

                {/* Sidebar Grid (Dynamic Vibe Panel) */}
                <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-6 min-h-0">

                    {/* Active Speaker / Mini View */}
                    <div className="h-64 rounded-[2rem] bg-surface/60 border border-white/5 p-4 flex items-end justify-between relative overflow-hidden shrink-0">
                        <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                            alt="User"
                            className="absolute inset-0 w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="relative z-10">
                            <p className="text-white font-medium text-sm">Sarah (Host)</p>
                            <div className="flex gap-1 mt-1">
                                <div className="w-1 h-3 bg-green-400 rounded-full animate-[bounce_1s_infinite]" />
                                <div className="w-1 h-3 bg-green-400 rounded-full animate-[bounce_1s_infinite_0.2s]" />
                                <div className="w-1 h-3 bg-green-400 rounded-full animate-[bounce_1s_infinite_0.4s]" />
                            </div>
                        </div>
                    </div>

                    {/* Dynamic Vibe Panel Content */}
                    <div className="flex-1 rounded-[2rem] bg-indigo-900/20 border border-white/5 p-6 backdrop-blur-md relative overflow-hidden flex flex-col">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                                className="w-full h-full flex flex-col"
                            >
                                {activeTab === 'chat' && <ChatPanel />}
                                {activeTab === 'translate' && <TranslatePanel />}
                                {activeTab === 'game' && <GamePanel />}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}
