import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookmarkDashboard from '@/components/BookmarkDashboard'
import { Bookmark } from '@/lib/types'

export default async function DashboardPage() {
    const supabase = await createClient()

    const { data: authData } = await supabase.auth.getUser()
    const user = authData?.user

    if (!user) {
        redirect('/')
    }

    const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('*')
        .order('created_at', { ascending: false })

    const typedBookmarks = (bookmarks as Bookmark[]) ?? []

    return <BookmarkDashboard user={user} initialBookmarks={typedBookmarks} />
}
