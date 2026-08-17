import { useEffect, useState } from 'react'

export default function IsolationCrashPreview() {
  const [shouldCrash, setShouldCrash] = useState(false)

  useEffect(() => {
    setShouldCrash(true)
  }, [])

  if (shouldCrash) {
    throw new Error('Variante propositalmente problemática para isolamento do catálogo')
  }

  return <span className="sr-only">Preparando teste de isolamento</span>
}
