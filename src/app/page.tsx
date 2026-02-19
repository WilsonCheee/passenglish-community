import VideoCard from '@/components/VideoCard'
import VideoUpload from '@/components/VideoUpload'

// 模拟数据（后面接真数据库）
const mockCards = [
  {
    id: '1',
    user_id: '1',
    title: 'How to introduce yourself in English',
    description: 'Learn natural self-introduction phrases from American TV shows',
    video_url: '',
    thumbnail_url: '',
    duration: 45,
    views: 1234,
    likes: 89,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    users: {
      username: 'wilson',
      avatar_url: ''
    }
  }
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">
            PassEnglish
          </h1>
          <nav className="flex gap-4">
            <button className="px-4 py-2 text-gray-600 hover:text-blue-600">
              探索
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              登录
            </button>
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero */}
        <section className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            用美剧学地道英语
          </h2>
          <p className="text-xl text-gray-600">
            看视频卡片，学真实口语，和全球学习者一起进步
          </p>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* 视频卡片列表 */}
          <section className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-4">最新卡片</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {mockCards.map(card => (
                <VideoCard key={card.id} card={card} />
              ))}
              {/* 空状态 */}
              <div className="col-span-full text-center py-12 text-gray-500">
                暂无更多内容，快来上传第一个视频卡片吧！
              </div>
            </div>
          </section>

          {/* 上传区域 */}
          <aside>
            <VideoUpload />
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500">
          <p>© 2026 PassEnglish. Learn English from real conversations.</p>
          <p className="mt-2">
            <a href="https://passenglish.ai" className="hover:text-blue-600">
              passenglish.ai
            </a>
          </p>
        </div>
      </footer>
    </main>
  )
}
