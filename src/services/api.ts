const API_BASE_URL = 'http://127.0.0.1:8000'

export type ChatMode = 'chat' | 'advice' | 'story'

const endpointByMode: Record<ChatMode, string> = {
  chat: '/api/chat',
  advice: '/api/advice',
  story: '/api/story',
}

type ApiSuccess = {
  response: string
}

type ApiError = {
  message?: string[]
  detail?: string
}

export async function sendMessageToApi(
  mode: ChatMode,
  message: string,
): Promise<string> {
  const response = await fetch(`${API_BASE_URL}${endpointByMode[mode]}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message }),
  })

  if (!response.ok) {
    let payload: ApiError | null = null

    try {
      payload = (await response.json()) as ApiError
    } catch {
      // Le backend peut renvoyer une erreur non JSON.
    }

    if (response.status === 400 && payload?.message?.length) {
      throw new Error(payload.message[0])
    }

    if ((response.status === 500 || response.status === 502) && payload?.detail) {
      throw new Error(payload.detail)
    }

    throw new Error('Une erreur est survenue. Réessaie dans quelques instants.')
  }

  const data = (await response.json()) as ApiSuccess
  return data.response
}
