'use client'
import { useEffect } from 'react'

/**
 * Keeps the sharp photo inside the phone screen pixel-aligned with the blurred
 * backdrop, so the phone reads as a "focus window" over the same picture.
 * Copies the backdrop box (size + position) into the screen layer, offset by
 * where the screen sits. Uses offsets, not getBoundingClientRect, so GSAP
 * transforms mid-animation don't skew the measurement.
 */
export function HeroFocusSync() {
  useEffect(() => {
    const bg = document.querySelector<HTMLElement>('[data-hero-bg-box]')
    const focus = document.querySelector<HTMLElement>('[data-hero-focus]')
    const hero = bg?.offsetParent as HTMLElement | null
    if (!bg || !focus || !hero) return

    const sync = () => {
      // Screen's layout position inside the hero (sum offsets up the chain, plus borders)
      let x = 0
      let y = 0
      for (let n: HTMLElement | null = focus.parentElement; n && n !== hero; n = n.offsetParent as HTMLElement | null) {
        const parent = n.offsetParent as HTMLElement | null
        x += n.offsetLeft + (parent?.clientLeft ?? 0)
        y += n.offsetTop + (parent?.clientTop ?? 0)
      }
      focus.style.setProperty('--focus-left', `${bg.offsetLeft - x}px`)
      focus.style.setProperty('--focus-top', `${bg.offsetTop - y}px`)
      focus.style.setProperty('--focus-width', `${bg.offsetWidth}px`)
      focus.style.setProperty('--focus-height', `${bg.offsetHeight}px`)
    }

    sync()
    const ro = new ResizeObserver(sync)
    ro.observe(hero)
    ro.observe(focus.parentElement!)
    return () => ro.disconnect()
  }, [])

  return null
}
