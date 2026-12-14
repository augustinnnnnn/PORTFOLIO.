import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Vidéo muette en boucle, lue seulement quand elle est à l'écran.
 * Si l'utilisateur réduit les animations : pas de lecture automatique,
 * l'affiche reste visible et les contrôles permettent de la lancer.
 */
export function AutoVideo({ src, poster, label, className, controls = false }: { src: string; poster: string; label: string; className?: string; controls?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (v.preload === 'none') v.preload = 'auto'
          v.play().catch(() => {})
        } else v.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      controls={controls || reduced}
      aria-label={label}
    />
  )
}
