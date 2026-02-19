'use client'

import { useState, useRef } from 'react'

export default function VideoUpload() {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault()
    
    const file = fileRef.current?.files?.[0]
    if (!file) return

    setUploading(true)
    setProgress(0)

    try {
      // 1. 获取上传 URL
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type
        })
      })
      const { uploadUrl, publicUrl } = await res.json()

      // 2. 直传到 R2
      await uploadWithProgress(file, uploadUrl, setProgress)

      // 3. 创建卡片记录
      await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          video_url: publicUrl,
          thumbnail_url: '', // TODO: 生成缩略图
          duration: 0, // TODO: 获取视频时长
          user_id: 'demo-user' // TODO: 从认证获取
        })
      })

      alert('上传成功!')
      setTitle('')
      setDescription('')
      if (fileRef.current) fileRef.current.value = ''
    } catch (error) {
      console.error('Upload failed:', error)
      alert('上传失败')
    } finally {
      setUploading(false)
      setProgress(0)
    }
  }

  return (
    <form onSubmit={handleUpload} className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4">上传视频卡片</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">标题</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">描述</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">视频文件</label>
          <input
            ref={fileRef}
            type="file"
            accept="video/*"
            className="w-full"
            required
          />
        </div>

        {uploading && (
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {uploading ? `上传中 ${progress}%` : '上传'}
        </button>
      </div>
    </form>
  )
}

async function uploadWithProgress(
  file: File,
  url: string,
  onProgress: (p: number) => void
) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', url)
    xhr.setRequestHeader('Content-Type', file.type)
    
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        onProgress(Math.round((e.loaded / e.total) * 100))
      }
    }
    
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(xhr.response)
      } else {
        reject(new Error(`Upload failed: ${xhr.status}`))
      }
    }
    
    xhr.onerror = () => reject(new Error('Upload failed'))
    xhr.send(file)
  })
}
