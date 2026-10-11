'use client'
import { useGSAP } from '@/hooks/useGSAP'

/**
 * All page-level motion, driven by data attributes so sections stay server components.
 * Intro:   data-intro · data-intro-logo · data-intro-tagline · data-intro-bar
 * Hero:    data-nav-layout · data-line · data-hero-item · data-hero-bg-box · data-hero-bg
 *          data-hero-focus · data-hero-frame
 * Scroll:  data-animate="fade-up|reveal" · data-reveal · data-words/data-word
 *          data-counter · data-bars/data-bar · data-hover-zoom · data-footer-mark
 */
export function PageMotion() {
  useGSAP(({ gsap, ScrollTrigger }) => {
    const q = <T extends HTMLElement = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel)
    const root = document.documentElement

    // ── Intro → Hero: one timeline so the hand-off feels continuous ──────────
    const intro = document.querySelector<HTMLElement>('[data-intro]')
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    // Hero photo, screen photo and phone frame must all be decoded before the reveal,
    // so they open as one picture instead of popping in one after another.
    let heroReady = false
    const heroImgs = q<HTMLImageElement>('[data-hero-bg], [data-hero-focus] img, [data-hero-frame]')
    Promise.race([
      Promise.all(heroImgs.map((img) => img.decode().catch(() => {}))),
      // ponytail: cap the wait so a slow network never traps the page behind the curtain
      new Promise((resolve) => setTimeout(resolve, 3000)),
    ]).then(() => {
      heroReady = true
      if (tl.paused()) tl.play()
    })
    const waitForHero = () => { if (heroReady) tl.play() }

    if (intro) {
      window.scrollTo(0, 0)
      root.style.overflow = 'hidden' // no scrolling behind the curtain
      tl.from('[data-intro-logo]', { yPercent: 110, duration: 0.8 })
        .from('[data-intro-tagline]', { yPercent: 110, duration: 0.7 }, 0.15)
        .fromTo('[data-intro-bar]', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power2.inOut' }, 0.1)
        .addPause('+=0', waitForHero) // hold the curtain until the hero images are ready
        .to(['[data-intro-logo]', '[data-intro-tagline]'], { yPercent: -110, duration: 0.5, ease: 'power3.in', stagger: 0.05 })
        .to(intro, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1,
          ease: 'power4.inOut',
          onComplete: () => {
            intro.style.display = 'none'
            root.style.overflow = ''
          },
        }, '-=0.1')
    } else {
      tl.addPause(0, waitForHero)
    }

    // Hero starts while the curtain is still lifting — one "camera" move:
    // 1. Settle: the whole photo, sharp and slightly pushed in, eases back. Backdrop box and
    //    screen photo box are the same box in page space, so scaling both from their centre
    //    keeps them pixel-aligned the whole way.
    // 2. Focus pull: the backdrop softens, leaving only the phone-screen window sharp.
    // 3. Lock-in: the phone frame closes in around that window.
    tl.addLabel('hero', intro ? '-=0.55' : 0)
      .fromTo(['[data-hero-bg-box]', '[data-hero-focus]'], { scale: 1.15 }, { scale: 1, duration: 2.6, ease: 'power3.out' }, 'hero')
      .from('[data-hero-bg]', { filter: 'blur(0px)', duration: 1.4, ease: 'power2.inOut' }, 'hero+=0.5')
      .from('[data-hero-frame]', { opacity: 0, scale: 1.12, duration: 1.4, ease: 'power3.out' }, 'hero+=0.7')
      .from('[data-line]', { yPercent: 110, duration: 1.2, stagger: 0.12 }, 'hero+=0.3')
      .from('[data-nav-layout]', { yPercent: -100, opacity: 0, duration: 1 }, 'hero+=0.35')
      .from('[data-hero-item]', { y: 28, opacity: 0, duration: 1, stagger: 0.1 }, 'hero+=0.6')

    // ── Scroll entrances ────────────────────────────────────────────────────
    // Generic: hidden first, revealed in batches as they enter
    gsap.set('[data-animate="fade-up"]', { y: 40, opacity: 0 })
    ScrollTrigger.batch('[data-animate="fade-up"]', {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }),
    })

    // Section headings: wiped up from a bottom mask
    q('[data-animate="reveal"]').forEach((el) => {
      gsap.fromTo(el,
        { clipPath: 'inset(0% 0% 100% 0%)', y: 50 },
        {
          clipPath: 'inset(0% 0% -20% 0%)', y: 0, duration: 1.2, ease: 'power4.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
    })

    // Card photos: curtain from the bottom + zoom settle
    q('[data-reveal]').forEach((wrap) => {
      const img = wrap.querySelector('img')
      const t = gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'top 85%', once: true } })
      t.from(wrap, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut' })
      if (img) t.from(img, { scale: 1.3, duration: 1.6, ease: 'power3.out' }, 0)
    })

    // ── Manifesto — words light up with scroll ───────────────────────────────
    gsap.fromTo('[data-word]', { opacity: 0.15 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: '[data-words]', start: 'top 75%', end: 'bottom 45%', scrub: true },
    })

    // ── Counters ─────────────────────────────────────────────────────────────
    q('[data-counter]').forEach((el) => {
      const target = Number(el.dataset.counter)
      const state = { v: 0 }
      el.textContent = '0'
      gsap.to(state, {
        v: target, duration: 1.8, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top bottom', once: true },
        onUpdate: () => { el.textContent = Math.round(state.v).toString() },
      })
    })

    // Cost bars grow from zero to their inline scale
    gsap.from('[data-bar]', {
      scaleX: 0, duration: 1.4, ease: 'power3.out', stagger: 0.2,
      scrollTrigger: { trigger: '[data-bars]', start: 'top 80%' },
    })

    // Footer wordmark rises out of its mask
    gsap.from('[data-footer-mark]', {
      yPercent: 60, ease: 'none',
      scrollTrigger: { trigger: '[data-footer-mark]', start: 'top bottom', end: 'bottom bottom', scrub: true },
    })

    // ── Product/store image zoom on hover ────────────────────────────────────
    const cleanups = q('[data-hover-zoom]').map((card) => {
      const img = card.querySelector('img')
      if (!img) return () => {}
      const enter = () => gsap.to(img, { scale: 1.05, duration: 0.7, ease: 'power3.out' })
      const leave = () => gsap.to(img, { scale: 1, duration: 0.7, ease: 'power3.out' })
      card.addEventListener('mouseenter', enter)
      card.addEventListener('mouseleave', leave)
      return () => {
        card.removeEventListener('mouseenter', enter)
        card.removeEventListener('mouseleave', leave)
      }
    })

    return () => {
      root.style.overflow = ''
      cleanups.forEach((fn) => fn())
    }
  })

  return null
}
