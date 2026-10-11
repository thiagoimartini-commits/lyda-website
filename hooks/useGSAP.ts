'use client'
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export function useGSAP(
  // May return a cleanup function (e.g. to remove event listeners) — gsap.context runs it on revert
  callback: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger }) => void | (() => void),
  scope?: React.RefObject<HTMLElement | null>,
  deps: React.DependencyList = []
) {
  const ctx = useRef<gsap.Context | null>(null)

  useEffect(() => {
    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    ctx.current = gsap.context(() => callback({ gsap, ScrollTrigger }), scope?.current ?? undefined)

    // ponytail: revert() kills only this context's tweens + ScrollTriggers — a global kill would break sibling components
    return () => ctx.current?.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
