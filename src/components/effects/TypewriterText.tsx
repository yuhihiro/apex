import { useEffect, useMemo, useState } from 'react'

type TypewriterTextProps = {
  words: string[]
  className?: string
}

export default function TypewriterText({ words, className }: TypewriterTextProps) {
  const normalizedWords = useMemo(() => words.filter(Boolean), [words])
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    if (normalizedWords.length === 0) {
      return
    }

    const finalText = normalizedWords[0]

    if (displayText === finalText) {
      return
    }

    const timeout = window.setTimeout(() => {
      setDisplayText(finalText.slice(0, displayText.length + 1))
    }, 55)

    return () => window.clearTimeout(timeout)
  }, [displayText, normalizedWords])

  const isComplete = normalizedWords[0] === displayText

  return (
    <span className={className}>
      {displayText}
      {!isComplete && (
        <span className="ml-1 inline-block h-[0.95em] w-[2px] animate-pulse bg-[var(--color-accent)] align-[-0.1em]" />
      )}
    </span>
  )
}
