import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CaptionsOverlay({ isActive = true }) {
    if (!isActive) return null;

    return (
        <div className="absolute bottom-12 left-0 right-0 flex justify-center pointer-events-none p-6">
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-black/60 backdrop-blur-md px-6 py-4 rounded-xl max-w-2xl text-center border border-white/5 pointer-events-auto"
                >
                    <div className="flex items-center gap-2 mb-1 justify-center opacity-60">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span className="text-[10px] uppercase font-bold tracking-widest text-accent">Translating (FR → EN)</span>
                    </div>
                    <p className="text-lg md:text-xl font-medium text-white drop-shadow-sm leading-relaxed">
                        "So, we should probably stick to the midnight navy theme for the main dashboard."
                    </p>
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
