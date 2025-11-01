import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const video = formData.get('video') as File
    const caption = formData.get('caption') as string
    const accessToken = formData.get('accessToken') as string
    const pageId = formData.get('pageId') as string

    if (!video || !accessToken || !pageId) {
      return NextResponse.json(
        { error: 'Video, access token, and page ID are required' },
        { status: 400 }
      )
    }

    // Step 1: Initialize upload
    const initResponse = await fetch(
      `https://graph.facebook.com/v18.0/${pageId}/videos?access_token=${accessToken}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          upload_phase: 'start',
          file_size: video.size,
        }),
      }
    )

    const initData = await initResponse.json()

    if (!initResponse.ok) {
      return NextResponse.json(
        { error: initData.error?.message || 'Failed to initialize upload' },
        { status: initResponse.status }
      )
    }

    const uploadSessionId = initData.upload_session_id

    // Step 2: Upload video file
    const videoBuffer = await video.arrayBuffer()
    const videoBlob = new Blob([videoBuffer], { type: video.type })

    const uploadFormData = new FormData()
    uploadFormData.append('upload_phase', 'transfer')
    uploadFormData.append('upload_session_id', uploadSessionId)
    uploadFormData.append('video_file_chunk', videoBlob)

    const uploadResponse = await fetch(
      `https://graph.facebook.com/v18.0/${pageId}/videos?access_token=${accessToken}`,
      {
        method: 'POST',
        body: uploadFormData,
      }
    )

    const uploadData = await uploadResponse.json()

    if (!uploadResponse.ok) {
      return NextResponse.json(
        { error: uploadData.error?.message || 'Failed to upload video' },
        { status: uploadResponse.status }
      )
    }

    // Step 3: Finalize upload
    const finalizeResponse = await fetch(
      `https://graph.facebook.com/v18.0/${pageId}/videos?access_token=${accessToken}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          upload_phase: 'finish',
          upload_session_id: uploadSessionId,
          description: caption || '',
        }),
      }
    )

    const finalizeData = await finalizeResponse.json()

    if (!finalizeResponse.ok) {
      return NextResponse.json(
        { error: finalizeData.error?.message || 'Failed to finalize upload' },
        { status: finalizeResponse.status }
      )
    }

    return NextResponse.json({
      success: true,
      postId: finalizeData.id,
      message: 'Video uploaded successfully',
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    )
  }
}
