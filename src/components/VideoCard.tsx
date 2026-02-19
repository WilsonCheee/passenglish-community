'use client'

import { VideoCard as VideoCardType } from '@/lib/supabase'

interface Props {
  card: VideoCardType & {
    users: {
      username: string
      avatar_url: string
    }
  }
}

export default function VideoCard({ card }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* 视频缩略图 */}
      <div className="relative aspect-video bg-gray-200">
        <video
          src={card.video_url}
          poster={card.thumbnail_url}
          className="w-full h-full object-cover"
          controls
        />
        <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {formatDuration(card.duration)}
        </span>
      </div>
      
      {/* 卡片信息 */}
      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-2 mb-2">
          {card.title}
        </h3>
        
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <img
            src={card.users.avatar_url || '/default-avatar.png'}
            alt={card.users.username}
            className="w-6 h-6 rounded-full"
          />
          <span>{card.users.username}</span>
        </div>
        
        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
          <span>👁 {formatNumber(card.views)}</span>
          <span>❤️ {formatNumber(card.likes)}</span>
        </div>
      </div>
    </div>
  )
}

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

function formatNumber(n: number) {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return n.toString()
}
