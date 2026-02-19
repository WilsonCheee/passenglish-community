import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// 获取视频卡片列表
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '20')
  const offset = (page - 1) * limit

  const { data, error, count } = await supabase
    .from('video_cards')
    .select('*, users(username, avatar_url)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    cards: data,
    total: count,
    page,
    limit
  })
}

// 创建新视频卡片
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, video_url, thumbnail_url, duration, user_id } = body

    const { data, error } = await supabase
      .from('video_cards')
      .insert({
        title,
        description,
        video_url,
        thumbnail_url,
        duration,
        user_id,
        views: 0,
        likes: 0
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
