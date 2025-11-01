'use client'

import { useState } from 'react'

export default function Home() {
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [caption, setCaption] = useState('')
  const [accessToken, setAccessToken] = useState('')
  const [pageId, setPageId] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const [videoPreview, setVideoPreview] = useState<string | null>(null)

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setVideoFile(file)
      const url = URL.createObjectURL(file)
      setVideoPreview(url)
    }
  }

  const handleUpload = async () => {
    if (!videoFile || !accessToken || !pageId) {
      setStatus('कृपया सभी फ़ील्ड भरें (Please fill all fields)')
      return
    }

    setLoading(true)
    setStatus('वीडियो अपलोड हो रहा है... (Uploading video...)')

    const formData = new FormData()
    formData.append('video', videoFile)
    formData.append('caption', caption)
    formData.append('accessToken', accessToken)
    formData.append('pageId', pageId)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (response.ok) {
        setStatus(`✅ सफलतापूर्वक अपलोड हुआ! (Successfully uploaded!) Post ID: ${data.postId}`)
        setVideoFile(null)
        setCaption('')
        setVideoPreview(null)
      } else {
        setStatus(`❌ त्रुटि (Error): ${data.error}`)
      }
    } catch (error) {
      setStatus(`❌ त्रुटि (Error): ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  const generateAICaption = async () => {
    setLoading(true)
    setStatus('AI कैप्शन बना रहा है... (Generating AI caption...)')

    try {
      const response = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ videoTitle: caption || 'हिंदी वीडियो' }),
      })

      const data = await response.json()

      if (response.ok) {
        setCaption(data.caption)
        setStatus('✅ कैप्शन बन गया! (Caption generated!)')
      } else {
        setStatus(`❌ त्रुटि (Error): ${data.error}`)
      }
    } catch (error) {
      setStatus(`❌ त्रुटि (Error): ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            हिंदी वीडियो Facebook Agent
          </h1>
          <p className="text-center text-gray-600 mb-8">AI-Powered Hindi Video Upload Tool</p>

          <div className="space-y-6">
            {/* Video Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📹 वीडियो अपलोड करें (Upload Video)
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                disabled={loading}
              />
              {videoPreview && (
                <video
                  src={videoPreview}
                  controls
                  className="mt-4 w-full rounded-lg shadow-md"
                  style={{ maxHeight: '300px' }}
                />
              )}
            </div>

            {/* Caption */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                ✍️ कैप्शन (Caption)
              </label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="अपने वीडियो के लिए एक आकर्षक कैप्शन लिखें..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                rows={4}
                disabled={loading}
              />
              <button
                onClick={generateAICaption}
                disabled={loading}
                className="mt-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold"
              >
                🤖 AI से कैप्शन बनाएं (Generate AI Caption)
              </button>
            </div>

            {/* Access Token */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                🔑 Facebook Access Token
              </label>
              <input
                type="password"
                value={accessToken}
                onChange={(e) => setAccessToken(e.target.value)}
                placeholder="Your Facebook Page Access Token"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                disabled={loading}
              />
            </div>

            {/* Page ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                📄 Facebook Page ID
              </label>
              <input
                type="text"
                value={pageId}
                onChange={(e) => setPageId(e.target.value)}
                placeholder="Your Facebook Page ID"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                disabled={loading}
              />
            </div>

            {/* Upload Button */}
            <button
              onClick={handleUpload}
              disabled={loading || !videoFile || !accessToken || !pageId}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {loading ? '⏳ अपलोड हो रहा है...' : '🚀 Facebook पर अपलोड करें'}
            </button>

            {/* Status */}
            {status && (
              <div className={`p-4 rounded-lg ${status.includes('✅') ? 'bg-green-50 text-green-800 border border-green-200' : status.includes('❌') ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-blue-50 text-blue-800 border border-blue-200'}`}>
                <p className="text-sm font-medium">{status}</p>
              </div>
            )}

            {/* Instructions */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-3">📋 निर्देश (Instructions):</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                <li>Facebook Developers पर जाएं और अपने Page के लिए Access Token बनाएं</li>
                <li>अपनी वीडियो फ़ाइल चुनें (MP4, MOV, आदि)</li>
                <li>एक आकर्षक कैप्शन लिखें या AI से बनवाएं</li>
                <li>Access Token और Page ID दर्ज करें</li>
                <li>Upload बटन दबाएं!</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
