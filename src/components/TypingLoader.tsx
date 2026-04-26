export function TypingLoader() {
  return (
    <div className="glass-card inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm text-sanctuary-blue animate-fade-in">
      <span className="flex gap-1">
        <span className="h-2 w-2 rounded-full bg-sanctuary-blue/85 animate-loader-bounce [animation-delay:-0.25s]" />
        <span className="h-2 w-2 rounded-full bg-sanctuary-blue/85 animate-loader-bounce [animation-delay:-0.12s]" />
        <span className="h-2 w-2 rounded-full bg-sanctuary-blue/85 animate-loader-bounce" />
      </span>
      Je prépare une réponse…
    </div>
  )
}
