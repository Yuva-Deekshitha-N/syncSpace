import React from 'react'
import { Mic, Video, Monitor, MoreVertical, PhoneOff, Settings, Users } from 'lucide-react'

export default function ControlBar({ className = "" }) {
    return (
        <div className={`h-16 border-b border-white/5 flex items-center justify-between px-6 glass-panel shrink-0 z-10 relative ${className}`}>
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent hidden md:block">
                    SyncSpace
                </h1>
                <div className="px-3 py-1 rounded-full bg-white/5 text-xs text-muted border border-white/5 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    Study Room #12
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="h-8 w-[1px] bg-white/10 mx-2 hidden md:block" />

                <button className="glass-button p-3 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors tooltip" title="Mute">
                    <Mic size={18} />
                </button>
                <button className="glass-button p-3 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors" title="Camera">
                    <Video size={18} />
                </button>
                <button className="glass-button p-3 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors" title="Share Screen">
                    <Monitor size={18} />
                </button>

                <div className="h-8 w-[1px] bg-white/10 mx-2 hidden md:block" />

                <button className="glass-button p-3 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors">
                    <Settings size={18} />
                </button>

                <button className="p-3 rounded-full bg-red-500/80 text-white hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/20 transition-all ml-2">
                    <PhoneOff size={18} />
                </button>
            </div>
        </div>
    )
}
