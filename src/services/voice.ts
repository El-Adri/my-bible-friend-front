type OptionsLecture = {
  vitesse?: number
  tonalite?: number
  volume?: number
}

const nomsPrioritaires = ['hortense', 'audrey', 'denise', 'thomas', 'amelie', 'marie']

let voixPreferee: SpeechSynthesisVoice | null = null

function decouperTexte(texte: string, tailleMax = 220): string[] {
  const segments = texte
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?;:])\s+/)
    .flatMap((partie) => {
      if (partie.length <= tailleMax) {
        return [partie]
      }

      const morceaux: string[] = []
      for (let i = 0; i < partie.length; i += tailleMax) {
        morceaux.push(partie.slice(i, i + tailleMax))
      }
      return morceaux
    })
    .map((segment) => segment.trim())
    .filter(Boolean)

  return segments.length ? segments : [texte]
}

function choisirVoix(voces: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const francaises = voces.filter((voix) => voix.lang.toLowerCase().startsWith('fr'))
  if (!francaises.length) {
    return null
  }

  for (const nom of nomsPrioritaires) {
    const trouvee = francaises.find((voix) => voix.name.toLowerCase().includes(nom))
    if (trouvee) {
      return trouvee
    }
  }

  const locale = francaises.find((voix) => voix.localService)
  return locale ?? francaises[0]
}

function obtenirVoix(): Promise<SpeechSynthesisVoice | null> {
  if (!('speechSynthesis' in window)) {
    return Promise.resolve(null)
  }

  if (voixPreferee) {
    return Promise.resolve(voixPreferee)
  }

  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices()
    const candidate = choisirVoix(voices)
    if (candidate) {
      voixPreferee = candidate
      resolve(candidate)
      return
    }

    const handleVoicesChanged = () => {
      const updated = choisirVoix(window.speechSynthesis.getVoices())
      if (updated) {
        voixPreferee = updated
      }
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged)
      resolve(updated ?? null)
    }

    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged)
    setTimeout(() => {
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged)
      resolve(choisirVoix(window.speechSynthesis.getVoices()))
    }, 1400)
  })
}

export async function lireTexte(texte: string, options?: OptionsLecture) {
  if (!('speechSynthesis' in window) || !texte.trim()) {
    return
  }

  const voix = await obtenirVoix()
  const parties = decouperTexte(texte)

  window.speechSynthesis.cancel()

  for (const segment of parties) {
    const utterance = new SpeechSynthesisUtterance(segment)
    utterance.lang = 'fr-FR'
    utterance.voice = voix
    utterance.rate = options?.vitesse ?? 0.93
    utterance.pitch = options?.tonalite ?? 1.02
    utterance.volume = options?.volume ?? 1
    window.speechSynthesis.speak(utterance)
  }
}

export function pauseLecture() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.pause()
  }
}

export function reprendreLecture() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.resume()
  }
}

export function stopperLecture() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}
