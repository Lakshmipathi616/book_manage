export default function Loading() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <div className="h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600 bg-[length:200%_100%] animate-gradient"></div>

            <nav className="border-b border-white/5 bg-white/5 px-6 py-4 backdrop-blur-xl">
                <div className="mx-auto flex max-w-5xl items-center justify-between">
                    <div className="h-8 w-32 animate-pulse rounded-lg bg-white/10"></div>
                    <div className="h-8 w-48 animate-pulse rounded-lg bg-white/10"></div>
                </div>
            </nav>

            <main className="mx-auto max-w-2xl px-6 py-12 space-y-12">
                <div className="h-64 w-full animate-pulse rounded-2xl bg-white/5 border border-white/10"></div>

                <div className="space-y-6">
                    <div className="h-8 w-40 animate-pulse rounded-lg bg-white/10"></div>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-24 w-full animate-pulse rounded-2xl bg-white/5 border border-white/10"></div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}
