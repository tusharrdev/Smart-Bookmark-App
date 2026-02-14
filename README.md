# Smart Bookmark App

A real-time bookmark manager built with Next.js, Supabase, and Google OAuth. This project demonstrates full-stack development with authentication, real-time database synchronization, and modern UI design.

## 🚀 Live Demo

[Your Vercel URL will go here after deployment]

## 📋 Features

- ✅ Google OAuth Authentication (Single Sign-On)
- ✅ Real-time bookmark synchronization across multiple tabs/devices
- ✅ Private bookmarks (users can only see their own data)
- ✅ Add and delete bookmarks instantly
- ✅ Sort bookmarks by newest/oldest
- ✅ Responsive design with modern UI
- ✅ Deployed on Vercel with Supabase backend

## Problems and Solutions

### Problem 1: Realtime Events Not Triggering
**Issue:**
- The most critical issue during development was that real-time updates weren't working at all:
  - Bookmarks were successfully added to the database.
  - Users had to manually refresh the page to see their bookmarks.

**Solution:**
- To fix this, I implemented Supabase's real-time event listener for the `bookmarks` table. Instead of polling the database every 500ms, I subscribed to `INSERT` and `DELETE` events:
  - When a bookmark is added, it automatically appears in the list.
  - When a bookmark is deleted, it is immediately removed from the list.
- This eliminated the need for manual refreshes and ensured that the list stays up to date in real time.

### Problem 2: Middleware Authentication Errors
**Issue:**
- Authentication errors were continuously occurring, making debugging difficult and potentially leading to authentication failures.
- The middleware was running on every request, including requests for CSS, fonts, etc.
- The middleware was attempting to refresh authentication tokens on every request.
- Network calls to Supabase were failing, leading to authentication issues.

**Solution:**
- Excluded asset requests (images, CSS, etc.) from triggering the authentication logic.
- Avoided token refresh attempts on every request by checking if the user is already authenticated and only refreshing tokens when necessary.
  
## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth with Google OAuth
- **Real-time**: Supabase Realtime (with polling fallback)
- **Deployment**: Vercel

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- Google Cloud Console account
- Supabase account
- Vercel account (for deployment)

### Step 1: Clone and Install

```bash
git clone https://github.com/yourusername/smart-bookmark-app.git
cd smart-bookmark-app
npm install
```

### Step 2: Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### Step 3: Supabase Setup

1. Create a new project in Supabase
2. Run this SQL in the SQL Editor:

```sql
-- Create bookmarks table
create table bookmarks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  url text not null,
  title text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table bookmarks enable row level security;

-- Create policies
create policy "Users can view own bookmarks"
  on bookmarks for select
  using (auth.uid() = user_id);

create policy "Users can insert own bookmarks"
  on bookmarks for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own bookmarks"
  on bookmarks for delete
  using (auth.uid() = user_id);

-- Enable Realtime
alter publication supabase_realtime add table bookmarks;
```

### Step 4: Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Navigate to **APIs & Services** → **Credentials**
4. Create **OAuth 2.0 Client ID**
5. Add authorized redirect URI: `https://your-project.supabase.co/auth/v1/callback`
6. Copy Client ID and Client Secret
7. In Supabase Dashboard → Authentication → Providers → Google:
   - Enable Google provider
   - Paste Client ID and Client Secret
   - Save

### Step 5: Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)
