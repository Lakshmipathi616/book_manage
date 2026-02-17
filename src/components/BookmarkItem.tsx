'use client'

import { createClient } from '@/lib/supabase/client'
import { Bookmark } from '@/lib/types'
import { useMemo } from 'react'

interface BookmarkItemProps {
    bookmark: Bookmark
}

export default function BookmarkItem({ bookmark }: BookmarkItemProps) {
    const supabase = createClient()

    const handleDelete = async () => {
        await supabase.from('bookmarks').delete().eq('id', bookmark.id)
    }

    const hostname = useMemo(() => {
        try {
            return new URL(bookmark.url).hostname
        } catch {
            return ''
        }
    }, [bookmark.url])

    const formattedDate = useMemo(() => {
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        }).format(new Date(bookmark.created_at))
    }, [bookmark.created_at])

    return (
        <div className="group flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/10 shadow-sm hover:shadow-2xl hover:border-white/20 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]">
            <div className="flex items-center gap-5 min-w-0">
                <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10 shadow-inner">
                    <img
                        src={`https://www.google.com/s2/favicons?domain=${hostname}&sz=64`}
                        alt=""
                        className="w-7 h-7"
                    />
                </div>
                <div className="flex flex-col min-w-0">
                    <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-white truncate hover:text-blue-400 transition-colors text-lg tracking-tight"
                    >
                        {bookmark.title}
                    </a>
                    <div className="flex items-center gap-2 text-sm text-zinc-500 font-medium">
                        <span className="truncate max-w-[150px] sm:max-w-xs">{hostname}</span>
                        <span className="text-zinc-700">•</span>
                        <span>{formattedDate}</span>
                    </div>
                </div>
            </div>
            <button
                onClick={handleDelete}
                className="opacity-0 group-hover:opacity-100 flex items-center justify-center w-10 h-10 text-red-400 bg-red-500/10 rounded-xl hover:bg-red-500/20 hover:text-red-300 transition-all duration-200"
                title="Delete bookmark"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                </svg>
            </button>
        </div>
    )
}
