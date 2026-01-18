import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Users, Coffee } from 'lucide-react'

export default function LandingPortal({ onEnter }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-background text-foreground">

            {/* Background Decor */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-accent/20 rounded-full blur-[128px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10 text-center space-y-8 max-w-2xl px-6"
            >
                <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl skew-y-3">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                            <Sparkles className="text-white w-8 h-8" />
                        </div>
                    </div>
                </div>

                <h1 className="text-6xl font-bold tracking-tighter">
                    <span className="block text-white mb-2">SyncSpace</span>
                    <span className="text-3xl font-medium text-muted block mt-4">Where study vibes meet clarity.</span>
                </h1>

                <p className="text-xl text-muted/80 leading-relaxed max-w-lg mx-auto">
                    A cozy, distraction-free space to collaborate, focus, and chill with your team.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onEnter}
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-background font-bold rounded-full text-lg shadow-xl hover:shadow-2xl transition-all"
                >
                    Enter Room
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    <div className="absolute inset-0 rounded-full ring-2 ring-white/50 animate-pulse" />
                </motion.button>

                <div className="pt-12 flex items-center justify-center gap-8 text-sm font-medium text-muted/60">
                    <div className="flex items-center gap-2">
                        <Users size={16} /> <span>Multi-user</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Sparkles size={16} /> <span>AI Powered</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Coffee size={16} /> <span>Lofi Mode</span>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
