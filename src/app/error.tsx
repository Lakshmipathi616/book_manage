'use client'

import { useEffect } from 'react'

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] p-6 text-center text-white">
            <div className="space-y-6">
                <div className="text-6xl">Oops! 😵‍💫</div>
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold">Something went wrong!</h2>
                    <p className="max-w-md text-zinc-400">
                        We encountered an unexpected error. Don't worry, your bookmarks are safe.
                    </p>
                </div>
                <button
                    onClick={() => reset()}
                    className="rounded-xl bg-blue-600 px-8 py-3 font-bold text-white transition-all hover:bg-blue-500 shadow-lg shadow-blue-500/20"
                >
                    Try again
                </button>
            </div>
        </div>
    )
}
