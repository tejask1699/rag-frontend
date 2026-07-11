'use client'

const DEFAULT_API_BASE = 'http://localhost:8000'

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_RAG_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE

export type SearchSource = {
  index: number
  distance: number
  text: string
}

export type SearchResponse = {
  query: string
  answer: string
  top_k: number
  sources: SearchSource[]
}

export type UploadResponse = {
  status: string
  filename: string
  chunks_added: number
}

export async function searchDocuments(query: string, topK = 3): Promise<SearchResponse> {
  const response = await fetch(`${API_BASE_URL}/api/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, top_k: topK }),
  })

  if (!response.ok) {
    const detail = await response.text()
    throw new Error(detail || `Search request failed with status ${response.status}`)
  }

  return response.json()
}

export async function uploadDocument(file: File): Promise<UploadResponse> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/api/upload`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const detail = await response.text()
    throw new Error(detail || `Upload failed with status ${response.status}`)
  }

  return response.json()
}
