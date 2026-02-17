'use client'

import { User } from '@supabase/supabase-js'
import { Bookmark } from '@/lib/types'
import BookmarkForm from './BookmarkForm'
import BookmarkList from './BookmarkList'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

interface BookmarkDashboardProps {
    user: User
    initialBookmarks: Bookmark[]
}

export default function BookmarkDashboard({ user, initialBookmarks }: BookmarkDashboardProps) {
    const handleSignOut = async () => {
        // This will be passed as a prop or handled via a separate component/action
        // For now, let's keep it simple and focus on the container
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <div className="h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600 bg-[length:200%_100%] animate-gradient"></div>

            <nav className="sticky top-0 z-10 border-b border-white/5 bg-white/5 px-6 py-4 backdrop-blur-xl">
                <div className="mx-auto flex max-w-5xl items-center justify-between">
                    <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                        <span>🔖</span> <span className="hidden sm:inline">Bookmark Manager</span>
                    </h1>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3">
                            {user.user_metadata.avatar_url ? (
                                <img
                                    src={user.user_metadata.avatar_url}
                                    alt=""
                                    className="w-8 h-8 rounded-full border border-white/10"
                                />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-xs font-bold">
                                    {user.email?.[0].toUpperCase()}
                                </div>
                            )}
                            <span className="text-sm font-medium text-zinc-400 hidden md:block">
                                {user.email}
                            </span>
                        </div>
                        <form action="/auth/signout" method="post">
                            <button
                                type="submit"
                                className="text-sm font-bold text-zinc-400 hover:text-white transition-colors"
                            >
                                Sign Out
                            </button>
                        </form>
                    </div>
                </div>
            </nav>

            <main className="mx-auto max-w-2xl px-6 py-12 space-y-12">
                <BookmarkForm />

                <div className="space-y-8">
                    <h2 className="text-2xl font-bold tracking-tight text-white">
                        Your collection
                    </h2>
                    <BookmarkList initialBookmarks={initialBookmarks} userId={user.id} />
                </div>
            </main>
        </div>
    )
}
