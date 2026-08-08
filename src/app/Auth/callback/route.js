import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  
  // Agar code mil gaya (link sahi hai)
  if (code) {
    const cookieStore = cookies()
    
    // Supabase client banayenge jo khud cookies set kar dega
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        cookies: {
          get(name) {
            return cookieStore.get(name)?.value
          },
          set(name, value, options) {
            cookieStore.set({ name, value, ...options })
          },
          remove(name, options) {
            cookieStore.delete({ name, ...options })
          },
        },
      }
    )

    // Code de kar user ka active session (login) le lo
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      // ✅ Success! User login ho gaya hai aur cookies set ho gayi hain.
      return NextResponse.redirect(`${origin}/settings`)
    }
  }

  // ❌ Agar error aaye ya link expire ho jaye, toh wapas home par bhej do
  return NextResponse.redirect(`${origin}/?error=invalid_link`)
}