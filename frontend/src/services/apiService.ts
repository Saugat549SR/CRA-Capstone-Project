const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:5000/api'
).replace(/\/+$/, '')

interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
}

export async function fetchAPI<T>(
  endpoint: string
): Promise<T> {

  const path = endpoint.startsWith('/')
    ? endpoint
    : `/${endpoint}`

  const response = await fetch(
    `${API_BASE_URL}${path}`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    }
  )

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status}`
    )
  }

  const result: ApiResponse<T> =
    await response.json()

  if (result.success !== true) {
    throw new Error(
      result.message || 'API request unsuccessful'
    )
  }

  if (result.data === undefined || result.data === null) {
    throw new Error('No data returned from API')
  }

  return result.data
}