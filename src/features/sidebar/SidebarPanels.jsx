import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Languages, Sparkles } from 'lucide-react'

export function ChatPanel() {
    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {/* Mock Messages */}
                <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 shrink-0" />
                    <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none text-sm text-slate-300">
                        <span className="text-indigo-400 text-xs font-bold block mb-1">Alex</span>
                        Hey everyone! Ready to focus?
                    </div>
                </div>
                <div className="flex gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-pink-500/20 shrink-0" />
                    <div className="bg-primary/20 p-3 rounded-2xl rounded-tr-none text-sm text-white">
                        <span className="text-pink-300 text-xs font-bold block mb-1">Sarah</span>
                        Yes! Let's do a 25m pomo session.
                    </div>
                </div>
            </div>

            <div className="mt-4 relative">
                <input
                    type="text"
                    placeholder="Type a message..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-primary hover:text-white transition-colors">
                    <Send size={16} />
                </button>
            </div>
        </div>
    )
}

export function TranslatePanel() {
    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="p-4 rounded-2xl bg-indigo-900/20 border border-white/5 text-center">
                <Languages className="w-8 h-8 text-accent mx-auto mb-2" />
                <h3 className="text-sm font-bold text-white">Live Translation</h3>
                <p className="text-xs text-muted mt-1">Speaking: English (US)</p>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                <div className="text-center text-xs text-muted my-4">Session Started 10:00 AM</div>
                <div className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-1">
                        <span className="text-xs text-indigo-300 font-bold">Alex (EN)</span>
                        <span className="text-[10px] text-muted">10:01 AM</span>
                    </div>
                    <p className="text-sm text-slate-300">"We need to finalize the color palette."</p>
                    <div className="mt-2 pt-2 border-t border-white/5 text-sm text-emerald-300 hidden group-hover:block animate-in fade-in slide-in-from-top-1">
                        "Nous devons finaliser la palette de couleurs."
                    </div>
                </div>
            </div>
        </div>
    )
}

export function GamePanel() {
    return (
        <div className="flex flex-col h-full flex-1 items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-orange-400 flex items-center justify-center shadow-lg shadow-secondary/20 animate-bounce">
                <Sparkles className="text-white w-8 h-8" />
            </div>
            <div>
                <h3 className="text-lg font-bold text-white">Break Time?</h3>
                <p className="text-sm text-muted max-w-[200px] mx-auto">Play a quick mini-game to refresh your mind.</p>
            </div>
            <button className="px-6 py-2 rounded-full bg-white text-background font-bold text-sm hover:scale-105 transition-transform">
                Start Wordle
            </button>
        </div>
    )
}
