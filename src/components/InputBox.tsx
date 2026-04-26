import type { FormEvent } from 'react'
import { Mic, SendHorizontal } from 'lucide-react'

type InputBoxProps = {
  value: string
  isLoading: boolean
  isListening?: boolean
  placeholder: string
  onChange: (value: string) => void
  onSend: () => void
  onMicClick: () => void
}

export function InputBox({
  value,
  isLoading,
  isListening = false,
  placeholder,
  onChange,
  onSend,
  onMicClick,
}: InputBoxProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSend()
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-[1.75rem] p-2 sm:p-3">
      <div className="flex items-center gap-2 sm:gap-3">
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-12 flex-1 rounded-full border-none bg-white/60 px-5 text-sm text-sanctuary-text outline-none ring-0 placeholder:text-sanctuary-text-soft focus:bg-white focus:shadow-[0_0_0_3px_rgba(218,199,105,0.26)] sm:h-14 sm:text-base"
          disabled={isLoading}
          aria-label="Message"
        />
        <button
          type="button"
          onClick={onMicClick}
          className={[
            'h-12 w-12 rounded-full text-sanctuary-blue transition sm:h-14 sm:w-14',
            isListening
              ? 'animate-pulse bg-sanctuary-gold/65 shadow-[0_0_0_4px_rgba(218,199,105,0.25)]'
              : 'bg-white/75 hover:bg-white',
          ].join(' ')}
          aria-label={isListening ? 'Arrêter le micro' : 'Démarrer le micro'}
          disabled={isLoading}
        >
          <Mic className="mx-auto" size={19} />
        </button>
        <button
          type="submit"
          className="primary-cta h-12 rounded-full px-4 text-sm font-semibold transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 sm:h-14 sm:px-6 sm:text-base"
          disabled={isLoading || !value.trim()}
        >
          <span className="inline-flex items-center gap-2">
            {isLoading ? 'Envoi...' : 'Envoyer'}
            <SendHorizontal size={16} />
          </span>
        </button>
      </div>
    </form>
  )
}
