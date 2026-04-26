import { useEffect, useMemo, useRef, useState } from 'react'
import { ChatBubble } from '../components/ChatBubble'
import { InputBox } from '../components/InputBox'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { TypingLoader } from '../components/TypingLoader'
import { sendMessageToApi } from '../services/api'
import { creerReconnaissanceVocale, formaterTranscriptionDictée } from '../services/speechRecognition'
import { lireTexte, stopperLecture } from '../services/voice'
import type { ChatMode } from '../services/api'

type Message = {
  id: string
  role: 'user' | 'assistant'
  contenu: string
}

const suggestions = [
  {
    libelle: 'Question biblique',
    mode: 'chat' as const,
    prompt: 'Explique-moi simplement Jean 3:16.',
  },
  {
    libelle: 'Besoin de conseil',
    mode: 'advice' as const,
    prompt: 'Je me sens découragé cette semaine, aide-moi à reprendre espoir.',
  },
  {
    libelle: 'Raconter une histoire',
    mode: 'story' as const,
    prompt: 'Raconte-moi une histoire sur la foi et le courage.',
  },
]

const placeholders: Record<ChatMode, string> = {
  chat: 'Posez votre question biblique...',
  advice: 'Partagez votre situation actuelle...',
  story: 'Demandez un récit biblique narratif...',
}

const messageAccueil: Record<ChatMode, string> = {
  chat: 'Bonjour, je suis prêt à répondre à vos questions bibliques.',
  advice: 'Je suis ici pour vous accompagner avec empathie et espérance.',
  story: 'Je peux vous raconter une histoire biblique inspirante.',
}

export function ConseilSpirituel() {
  const [mode, setMode] = useState<ChatMode>('advice')
  const [saisie, setSaisie] = useState('')
  const [chargement, setChargement] = useState(false)
  const [ecouteActive, setEcouteActive] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: 'assistant',
      contenu: messageAccueil.advice,
    },
  ])
  const reconnaissanceRef = useRef<ReturnType<typeof creerReconnaissanceVocale> | null>(null)
  const zoneMessagesRef = useRef<HTMLDivElement>(null)

  const placeholder = useMemo(() => placeholders[mode], [mode])

  useEffect(() => {
    const zone = zoneMessagesRef.current
    if (!zone) {
      return
    }
    zone.scrollTo({ top: zone.scrollHeight, behavior: 'smooth' })
  }, [messages, chargement])

  const envoyer = async () => {
    const propre = saisie.trim()
    if (!propre || chargement) {
      return
    }

    const messageUtilisateur: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      contenu: propre,
    }

    setMessages((precedent) => [...precedent, messageUtilisateur])
    setSaisie('')
    setChargement(true)

    try {
      const reponse = await sendMessageToApi(mode, propre)
      setMessages((precedent) => [
        ...precedent,
        { id: crypto.randomUUID(), role: 'assistant', contenu: reponse },
      ])
    } catch (error) {
      const messageErreur =
        error instanceof Error
          ? error.message
          : 'Un imprévu est survenu. Merci de réessayer dans un instant.'

      setMessages((precedent) => [
        ...precedent,
        { id: crypto.randomUUID(), role: 'assistant', contenu: messageErreur },
      ])
    } finally {
      setChargement(false)
    }
  }

  const appliquerSuggestion = (libelle: string, modeSelectionne: ChatMode, prompt: string) => {
    setMode(modeSelectionne)
    setSaisie(prompt)
    setMessages((precedent) => {
      const dernier = precedent[precedent.length - 1]
      if (dernier?.role === 'assistant' && dernier.contenu === messageAccueil[modeSelectionne]) {
        return precedent
      }
      return [...precedent, { id: crypto.randomUUID(), role: 'assistant', contenu: `Mode actif: ${libelle}.` }]
    })
  }

  const lireDernierMessage = () => {
    const dernierAssistant = [...messages].reverse().find((msg) => msg.role === 'assistant')
    if (dernierAssistant) {
      void lireTexte(dernierAssistant.contenu)
    }
  }

  const basculerMicro = () => {
    if (ecouteActive) {
      reconnaissanceRef.current?.stop()
      setEcouteActive(false)
      return
    }

    const reconnaissance = creerReconnaissanceVocale()
    if (!reconnaissance) {
      setMessages((precedent) => [
        ...precedent,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          contenu: 'La reconnaissance vocale n est pas disponible sur ce navigateur.',
        },
      ])
      return
    }

    reconnaissance.onstart = () => {
      setEcouteActive(true)
    }

    reconnaissance.onresult = (event: SpeechRecognitionEvent) => {
      setSaisie(formaterTranscriptionDictée(event.results))
    }

    reconnaissance.onerror = (event: SpeechRecognitionErrorEvent) => {
      // « no-speech » : pas de son détecté, on laisse l’utilisateur continuer ou arrêter lui-même.
      if (event.error === 'no-speech') {
        return
      }
      setEcouteActive(false)
    }

    reconnaissance.onend = () => {
      setEcouteActive(false)
    }

    reconnaissanceRef.current = reconnaissance
    reconnaissance.start()
  }

  return (
    <div className="flex min-h-screen flex-col">
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
      <Navbar />

      <section className="space-y-2 pt-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sanctuary-gold-deep">
          Parler avec la Bible
        </p>
        <h1 className="text-3xl font-extrabold text-sanctuary-blue sm:text-4xl">
          Un espace d&apos;écoute, de vérité et d&apos;espérance.
        </h1>
      </section>

      <section className="glass-card flex flex-1 flex-col rounded-[2rem] p-4 sm:p-6">
        <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.libelle}
              type="button"
              onClick={() => appliquerSuggestion(suggestion.libelle, suggestion.mode, suggestion.prompt)}
              className={[
                'cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition',
                mode === suggestion.mode
                  ? 'bg-sanctuary-gold/50 text-sanctuary-text'
                  : 'bg-white/65 text-sanctuary-blue hover:bg-white',
              ].join(' ')}
            >
              {suggestion.libelle}
            </button>
          ))}
        </div>

        <div
          ref={zoneMessagesRef}
          className="custom-scrollbar flex h-[420px] flex-col gap-4 overflow-y-auto overflow-x-hidden rounded-[1.5rem] bg-white/50 p-4 sm:p-5"
        >
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              role={message.role}
              content={message.contenu}
              onRead={(texte) => {
                void lireTexte(texte)
              }}
            />
          ))}
          {chargement ? <TypingLoader /> : null}
        </div>
      </section>

      <InputBox
        value={saisie}
        onChange={setSaisie}
        onSend={envoyer}
        onMicClick={basculerMicro}
        isLoading={chargement}
        isListening={ecouteActive}
        placeholder={placeholder}
      />

      <div className="flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={lireDernierMessage}
          className="cursor-pointer rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-sanctuary-blue transition hover:bg-white"
        >
          Lire à voix haute
        </button>
        <button
          type="button"
          onClick={stopperLecture}
          className="cursor-pointer rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-sanctuary-blue transition hover:bg-white"
        >
          Arrêter la lecture
        </button>
      </div>
    </main>
    <Footer />
    </div>
  )
}
