import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

// API endpoint từ Dev 2 - Cần cập nhật với URL thực tế
const AI_API_URL = process.env.AI_API_URL || 'http://localhost:8000/api/generate'

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt là bắt buộc' },
        { status: 400 }
      )
    }

    // Gọi AI API để tạo nhạc
    const response = await axios.post(AI_API_URL, {
      prompt,
    }, {
      timeout: 300000, // 5 phút timeout
    })

    return NextResponse.json({
      musicUrl: response.data.musicUrl,
      coverUrl: response.data.coverUrl,
    })
  } catch (error: any) {
    console.error('Error generating music:', error)
    return NextResponse.json(
      { error: error.response?.data?.error || 'Có lỗi xảy ra khi tạo nhạc' },
      { status: 500 }
    )
  }
}

