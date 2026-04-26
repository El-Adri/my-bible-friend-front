type Reconnaissance = {
  lang: string
  interimResults: boolean
  continuous: boolean
  onstart: (() => void) | null
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type ConstructeurReconnaissance = new () => Reconnaissance

type FenetreAvecReconnaissance = Window & {
  webkitSpeechRecognition?: ConstructeurReconnaissance
  SpeechRecognition?: ConstructeurReconnaissance
}

/**
 * Assemble les segments reconnus : espace entre les morceaux,
 * et point + espace implicite après chaque segment final (si pas déjà ponctué).
 */
export function formaterTranscriptionDictée(results: SpeechRecognitionResultList): string {
  const segments: string[] = []

  for (let i = 0; i < results.length; i++) {
    const morceau = results[i]
    const texte = (morceau[0]?.transcript ?? '').replace(/\s+/g, ' ').trim()
    if (!texte) {
      continue
    }

    if (morceau.isFinal) {
      const phrase = texte.trimEnd()
      const finitParPonctuation = /[.!?…:]$/.test(phrase)
      segments.push(finitParPonctuation ? phrase : `${phrase}.`)
    } else {
      segments.push(texte)
    }
  }

  return segments.join(' ').replace(/\s{2,}/g, ' ').trim()
}

export function creerReconnaissanceVocale() {
  const support = window as FenetreAvecReconnaissance
  const Constructeur = support.SpeechRecognition ?? support.webkitSpeechRecognition

  if (!Constructeur) {
    return null
  }

  const reconnaissance = new Constructeur()
  reconnaissance.lang = 'fr-FR'
  reconnaissance.interimResults = true
  // true = la session reste ouverte après une pause (plusieurs phrases / temps pour réfléchir).
  // false = arrêt dès la fin d’une première phrase, ce qui coupe trop tôt pour beaucoup d’utilisateurs.
  reconnaissance.continuous = true
  return reconnaissance
}
