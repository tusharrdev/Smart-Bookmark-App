import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookmarkList from '@/components/BookmarkList'
import AddBookmarkForm from '@/components/AddBookmarkForm'
import LogoutButton from '@/components/LogoutButton'

export default async function Dashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  const { data: bookmarks } = await supabase
    .from('bookmarks')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main className="h-screen overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-md px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Bookmarks</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{user.email}</span>
          <LogoutButton />
        </div>
      </div>

      {/* Main Content - Split Layout */}
      <div className="h-[calc(100vh-4rem)] flex">
        {/* Left Side - Add Form */}
        <div className="w-[420px] border-r border-gray-200 bg-white p-8 flex flex-col">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Add New Bookmark</h2>
            <p className="text-sm text-gray-500">Save your favorite links</p>
          </div>
          <AddBookmarkForm />
        </div>

        {/* Right Side - Bookmarks List */}
        <div className="flex-1 flex flex-col">
          <BookmarkList initialBookmarks={bookmarks || []} userId={user.id} />
        </div>
      </div>
    </main>
  )
}