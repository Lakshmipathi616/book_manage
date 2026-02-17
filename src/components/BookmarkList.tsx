'use client'

import { useEffect, useState, useMemo } from 'react'
import BookmarkItem from './BookmarkItem'
import { Bookmark } from '@/lib/types'
import { createClient } from '@/lib/supabase/client'

interface BookmarkListProps {
    initialBookmarks: Bookmark[]
    userId: string
}

export default function BookmarkList({ initialBookmarks, userId }: BookmarkListProps) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
    const supabase = useMemo(() => createClient(), [])

    useEffect(() => {
        const channel = supabase
            .channel('realtime:bookmarks')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookmarks',
                    filter: `user_id=eq.${userId}`,
                },
                (payload) => {
                    if (payload.eventType === 'INSERT') {
                        const newBookmark = payload.new as Bookmark
                        setBookmarks((prev) => [newBookmark, ...prev])
                    } else if (payload.eventType === 'DELETE') {
                        setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
                    }
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, userId])

    if (bookmarks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10 text-center space-y-4">
                <div className="text-6xl mb-2">📥</div>
                <div className="space-y-1">
                    <p className="text-lg font-bold text-white leading-tight">No bookmarks yet</p>
                    <p className="text-zinc-500 font-medium">Add your first link to start your collection!</p>
                </div>
            </div>
        )
    }

    return (
        <div className="grid gap-4">
            {bookmarks.map((bookmark) => (
                <BookmarkItem key={bookmark.id} bookmark={bookmark} />
            ))}
        </div>
    )
}
