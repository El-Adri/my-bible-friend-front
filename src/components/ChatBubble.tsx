type ChatBubbleProps = {
  role: 'user' | 'assistant'
  content: string
  onRead?: (text: string) => void
}

export function ChatBubble({ role, content, onRead }: ChatBubbleProps) {
  const isUser = role === 'user'

  return (
    <article className={`animate-fade-in flex w-full items-end gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser ? (
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sanctuary-sky-soft text-sm text-sanctuary-blue">
          ✨
        </div>
      ) : null}
      <div
        className={[
          'max-w-[88%] rounded-3xl px-5 py-4 text-left sm:max-w-[78%]',
          isUser
            ? 'rounded-tr-lg bg-sanctuary-sky text-sanctuary-text shadow-[0_14px_30px_rgba(12,103,128,0.14)]'
            : 'glass-card rounded-tl-lg text-sanctuary-text',
        ].join(' ')}
      >
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed sm:text-base">{content}</p>
        {!isUser && onRead ? (
          <button
            type="button"
            onClick={() => onRead(content)}
            className="mt-3 cursor-pointer rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-sanctuary-blue transition hover:bg-white"
          >
            Lire à voix haute
          </button>
        ) : null}
      </div>
    </article>
  )
}
