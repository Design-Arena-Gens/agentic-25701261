import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { videoTitle } = await request.json()

    // AI-powered caption templates for Hindi videos
    const templates = [
      `🎥 ${videoTitle}

आज का वीडियो देखें! 🔥
👉 लाइक करें और शेयर करें
💬 कमेंट में बताएं आपकी राय

#HindiVideo #Trending #Viral #IndianContent`,

      `✨ ${videoTitle} ✨

दोस्तों, यह वीडियो देखना न भूलें!
👍 लाइक करें
📢 शेयर करें
💭 अपनी राय कमेंट में दें

#Hindi #Video #Entertainment #India`,

      `🌟 ${videoTitle} 🌟

नया वीडियो अपलोड हो गया है!
❤️ लाइक करना न भूलें
↗️ अपने दोस्तों के साथ शेयर करें
✍️ कमेंट करें

#HindiContent #NewVideo #MustWatch #Trending`,

      `🔔 ${videoTitle}

यह वीडियो जरूर देखें! 🎬
✅ लाइक और शेयर करें
📝 कमेंट में अपनी प्रतिक्रिया दें
🔔 पेज को फॉलो करें

#ViralVideo #HindiEntertainment #India #Content`,
    ]

    // Select a random template
    const randomCaption = templates[Math.floor(Math.random() * templates.length)]

    return NextResponse.json({
      success: true,
      caption: randomCaption,
    })
  } catch (error) {
    console.error('Caption generation error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate caption' },
      { status: 500 }
    )
  }
}
