import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

// IPFS API endpoint từ Dev 3 - Cần cập nhật với URL thực tế
const IPFS_API_URL = process.env.IPFS_API_URL || 'http://localhost:3001/api/upload'

export async function POST(request: NextRequest) {
  try {
    const { musicUrl, coverUrl, prompt } = await request.json()

    if (!musicUrl || !coverUrl || !prompt) {
      return NextResponse.json(
        { error: 'Thiếu thông tin cần thiết' },
        { status: 400 }
      )
    }

    // Gọi IPFS API để upload và tạo metadata
    const response = await axios.post(IPFS_API_URL, {
      musicUrl,
      coverUrl,
      prompt,
    })

    return NextResponse.json({
      musicUrl: response.data.musicUrl,
      coverUrl: response.data.coverUrl,
      metadataUri: response.data.metadataUri,
    })
  } catch (error: any) {
    console.error('Error uploading to IPFS:', error)
    return NextResponse.json(
      { error: error.response?.data?.error || 'Có lỗi xảy ra khi upload lên IPFS' },
      { status: 500 }
    )
  }
}

