'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function BookmarkForm() {
    const [url, setUrl] = useState('')
    const [title, setTitle] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const supabase = createClient()

    const validateUrl = (url: string) => {
        try {
            new URL(url)
            return true
        } catch {
            return false
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!validateUrl(url)) {
            setError('Please enter a valid URL (e.g., https://example.com)')
            return
        }

        setLoading(true)

        // No user_id needed, RLS handles it
        const { error: insertError } = await supabase.from('bookmarks').insert([
            { url, title }
        ])

        if (insertError) {
            setError(insertError.message)
        } else {
            setUrl('')
            setTitle('')
            // Realtime handles the list update
        }

        setLoading(false)
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-8 bg-white/5 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-sm">
            <div className="space-y-1">
                <h2 className="text-xl font-bold text-white uppercase tracking-wider text-sm">Add Bookmark</h2>
                <p className="text-zinc-400 text-sm font-medium">Capture a new link for later</p>
            </div>

            <div className="space-y-5">
                <div className="flex flex-col gap-2">
                    <label htmlFor="url" className="text-xs font-bold uppercase tracking-widest text-zinc-500">URL</label>
                    <input
                        id="url"
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://example.com"
                        required
                        className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="title" className="text-xs font-bold uppercase tracking-widest text-zinc-500">Title</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="My favorite site"
                        required
                        className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                    />
                </div>
            </div>

            {error && (
                <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm font-bold text-red-400">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="group relative flex items-center justify-center gap-3 w-full px-4 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-blue-500/20 active:scale-[0.98]"
            >
                {loading ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                ) : (
                    <>
                        <span>Save Bookmark</span>
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </>
                )}
            </button>
        </form>
    )
}
