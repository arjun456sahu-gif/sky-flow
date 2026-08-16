// src/app/api/run-scraper/route.js
import { NextResponse } from 'next/server';
import { scrapeTargetSite } from '@/lib/scraper';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export async function GET(request) {
  try {
    const targetUrl = 'https://www.google.com/about/careers'; // जरूरत पड़ने पर इसे बदल सकते हैं
    const result = await scrapeTargetSite(targetUrl);

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 });
    }

    if (result.data && result.data.length > 0) {
      // ⚡ Har scraped item ke sath 'is_approved: false' set kar do
      const internshipsToInsert = result.data.map(item => ({
        title: item.title,
        company: item.company,
        location: item.location,
        redirect_url: item.redirect_url,
        is_approved: false 
      }));

      // ⚡ 'internships' table me insert karein
      const { error: dbError } = await supabase.from('internships').insert(internshipsToInsert);

      if (dbError) {
        return NextResponse.json({ success: false, error: dbError.message }, { status: 500 });
      }
    }

    return NextResponse.json({
      success: true,
      message: `Successfully scraped ${result.count} internships and saved to Pending!`,
      internships: result.data,
    });

  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}