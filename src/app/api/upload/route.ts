import { NextRequest, NextResponse } from 'next/server'
import { getUploadUrl } from '@/lib/r2'
import { v4 as uuid } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const { filename, contentType } = await request.json()
    
    // 生成唯一文件名
    const ext = filename.split('.').pop()
    const key = `videos/${uuid()}.${ext}`
    
    // 获取 presigned URL
    const uploadUrl = await getUploadUrl(key, contentType)
    
    return NextResponse.json({
      uploadUrl,
      key,
      publicUrl: `${process.env.R2_PUBLIC_URL}/${key}`
    })
  } catch (error) {
    console.error('Upload URL generation failed:', error)
    return NextResponse.json(
      { error: 'Failed to generate upload URL' },
      { status: 500 }
    )
  }
}
