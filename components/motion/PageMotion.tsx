'use client'
import { useGSAP } from '@/hooks/useGSAP'

/**
 * All page-level motion, driven by data attributes so sections stay server components.
 * Smooth:  #smooth-wrapper / #smooth-content (layout) — ScrollSmoother, started after the intro
 * Intro:   data-intro · data-intro-logo · data-intro-tagline · data-intro-count · data-intro-bar
 * Hero:    data-nav-logo · data-nav-item · data-line · data-hero-item · data-hero-content
 *          data-hero-bg-box · data-hero-bg · data-hero-focus · data-hero-frame · data-hero-phone
 * Scroll:  data-animate="fade-up|reveal" · data-reveal · data-words/data-word
 *          data-counter · data-bars/data-bar · data-footer-mark
 * Touch:   data-btn (magnetic, press, ripple) · a[href^="#"] (eased scroll) · data-underline
 *          data-hover-zoom · data-hover-lift/data-hover-icon
 */
export function PageMotion() {
  useGSAP(({ gsap, ScrollTrigger, ScrollSmoother, SplitText }) => {
    const q = <T extends HTMLElement = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel)
    const root = document.documentElement
    const cleanups: (() => void)[] = []
    // Event targets can be the document itself (no .closest) — treat that as "no match"
    const closest = <T extends Element>(e: Event, sel: string) =>
      e.target instanceof Element ? e.target.closest<T>(sel) : null
    const on = (el: EventTarget, type: string, fn: EventListener) => {
      el.addEventListener(type, fn)
      cleanups.push(() => el.removeEventListener(type, fn))
    }

    // ── Smooth scroll ───────────────────────────────────────────────────────
    // Started once the intro is gone: the intro is position:fixed inside the smoothed content,
    // and ScrollSmoother's transform would re-anchor it to the page instead of the viewport.
    let smoother: ScrollSmoother | undefined
    const startSmooth = () => {
      root.style.scrollBehavior = 'auto' // CSS smooth scrolling fights ScrollSmoother
      smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1 })
    }

    // ── Intro → Hero: one timeline so the hand-off feels continuous ──────────
    const intro = document.querySelector<HTMLElement>('[data-intro]')
    const introLogo = document.querySelector<HTMLElement>('[data-intro-logo]')
    const navLogo = document.querySelector<HTMLElement>('[data-nav-logo] svg')
    const countEl = document.querySelector<HTMLElement>('[data-intro-count]')
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    // Real load progress: hero photo, screen photo, phone frame and fonts. The counter and bar
    // follow it, and the curtain only lifts once everything is decoded — the hero opens as one picture.
    const heroImgs = q<HTMLImageElement>('[data-hero-bg], [data-hero-focus] img, [data-hero-frame]')
    const assets = [...heroImgs.map((img) => img.decode().catch(() => {})), document.fonts.ready]
    // Shown value = max(real progress, a slow creep) — on a slow network the number keeps
    // moving instead of freezing while one big photo downloads.
    const progress = { v: 0 }
    const creep = { v: 0 }
    let loaded = 0
    let ready = false
    const render = () => {
      const v = Math.max(progress.v, creep.v)
      if (countEl) countEl.textContent = String(Math.round(v * 100))
      gsap.set('[data-intro-bar]', { scaleX: v })
    }
    gsap.to(creep, { v: 0.9, duration: 3.5, ease: 'power1.out', onUpdate: render })
    const showProgress = (to: number, onComplete?: () => void) =>
      gsap.to(progress, {
        v: Math.max(to, creep.v), duration: 0.7, ease: 'power2.out', overwrite: true, onComplete, onUpdate: render,
      })
    assets.forEach((a) => a.then(() => { if (!ready) showProgress(++loaded / assets.length * 0.95) }))
    Promise.race([
      Promise.all(assets),
      // ponytail: cap the wait so a slow network never traps the page behind the curtain
      new Promise((resolve) => setTimeout(resolve, 3500)),
    ]).then(() => {
      ready = true
      showProgress(1, () => { if (tl.paused()) tl.play() })
    })
    const waitForHero = () => { if (ready && progress.v === 1) tl.play() }

    // The intro logo flies onto the nav logo, then the curtain lifts from the bottom. The nav sits
    // at rest underneath, so when the curtain's edge passes the logo the swap is invisible.
    const flight = () => {
      const from = introLogo!.getBoundingClientRect()
      const to = navLogo!.getBoundingClientRect()
      return { x: to.left - from.left, y: to.top - from.top, scale: to.height / from.height }
    }

    if (intro && introLogo && navLogo) {
      window.scrollTo(0, 0)
      root.style.overflow = 'hidden' // no scrolling behind the curtain
      tl.from(introLogo, { yPercent: 110, duration: 0.9 })
        .from('[data-intro-tagline]', { yPercent: 110, duration: 0.8 }, 0.15)
        .from(countEl?.parentElement ?? [], { opacity: 0, y: 12, duration: 0.6 }, 0.3)
        .addPause('+=0.1', waitForHero)
        .set(introLogo.parentElement, { overflow: 'visible' }) // let the logo leave its mask
        .to('[data-intro-tagline]', { yPercent: -110, duration: 0.5, ease: 'power3.in' })
        .to(countEl?.parentElement ?? [], { opacity: 0, y: -12, duration: 0.4, ease: 'power3.in' }, '<')
        .to('[data-intro-bar]', { transformOrigin: 'right center', scaleX: 0, duration: 0.6, ease: 'power3.inOut' }, '<')
        .addLabel('lift', '-=0.15')
        .to(introLogo, {
          transformOrigin: '0 0', duration: 1.1, ease: 'expo.inOut',
          x: () => flight().x, y: () => flight().y, scale: () => flight().scale,
        }, 'lift')
        .to(intro, {
          clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut',
          onComplete: () => {
            intro.style.display = 'none'
            root.style.overflow = ''
            startSmooth()
          },
        }, 'lift+=0.45')
        .addLabel('hero', 'lift+=0.4')
    } else {
      tl.addPause(0, waitForHero).addLabel('hero', 0)
      tl.eventCallback('onStart', startSmooth)
    }

    // Hero opens while the curtain is still lifting — one "camera" move:
    // 1. Settle: the whole photo, sharp and slightly pushed in, eases back. Backdrop box and
    //    screen photo box are the same box in page space, so scaling both from their centre
    //    keeps them pixel-aligned the whole way.
    // 2. Focus pull: the backdrop softens, leaving only the phone-screen window sharp.
    // 3. Lock-in: the phone frame closes in around that window.
    // 4. Type: the headline rises letter by letter out of its line masks.
    const heroChars = SplitText.create('[data-line]', { type: 'chars' }).chars
    tl.fromTo(['[data-hero-bg-box]', '[data-hero-focus]'], { scale: 1.18 }, { scale: 1, duration: 2.8, ease: 'power3.out' }, 'hero')
      .from('[data-hero-bg]', { filter: 'blur(0px)', duration: 1.4, ease: 'power2.inOut' }, 'hero+=0.6')
      .from('[data-hero-frame]', { opacity: 0, scale: 1.12, duration: 1.4, ease: 'power3.out' }, 'hero+=0.8')
      .from(heroChars, { yPercent: 115, rotate: 8, duration: 1.1, stagger: 0.022, ease: 'power4.out' }, 'hero+=0.45')
      .from('[data-nav-item]', { y: -14, opacity: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out' }, 'hero+=0.7')
      .from('[data-hero-item]', { y: 28, opacity: 0, duration: 1, stagger: 0.1 }, 'hero+=0.75')

    const mm = gsap.matchMedia()
    cleanups.push(() => mm.revert())

    // Hero scroll-out (desktop): the phone rises faster than the page while its screen keeps
    // showing the backdrop exactly behind it — the phone slides over the photo like a lens.
    // Uses yPercent/y, never the scale/opacity the intro animates, so the two never fight.
    mm.add('(min-width: 64rem)', () => {
      const hero = document.querySelector('[data-hero-bg-box]')?.parentElement
      if (!hero) return
      const lift = () => window.innerHeight * 0.18
      const drift = () => window.innerHeight * 0.25
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
      })
        .to('[data-hero-content]', { yPercent: -60 }, 0)
        .to('[data-hero-phone]', { y: () => -lift() }, 0)
        .to('[data-hero-bg-box]', { y: () => drift() }, 0)
        .to('[data-hero-focus]', { y: () => drift() + lift() }, 0) // = backdrop drift, minus the phone's lift
    })

    // ── Scroll entrances ────────────────────────────────────────────────────
    // Generic: hidden first, revealed in batches as they enter
    gsap.set('[data-animate="fade-up"]', { y: 40, opacity: 0 })
    ScrollTrigger.batch('[data-animate="fade-up"]', {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out' }),
    })

    // Section headings: each line rises out of its own mask. autoSplit re-splits on resize and
    // font load, so line breaks always match what's on screen.
    q('[data-animate="reveal"]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 110, duration: 1.2, stagger: 0.12, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
      })
    })

    // Card photos: wait until the photo is decoded, then curtain up from the bottom + zoom settle.
    // Nothing is ever revealed half-loaded.
    q('[data-reveal]').forEach((wrap) => {
      const img = wrap.querySelector('img')
      const t = gsap.timeline({ paused: true })
      t.from(wrap, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' })
      if (img) t.from(img, { scale: 1.35, duration: 1.8, ease: 'power3.out' }, 0)
      ScrollTrigger.create({
        trigger: wrap, start: 'top 85%', once: true,
        onEnter: () => {
          const decoded = img ? img.decode().catch(() => {}) : Promise.resolve()
          Promise.race([decoded, new Promise((r) => setTimeout(r, 1500))]).then(() => t.play())
        },
      })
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

    // ── In-page links: eased glide to the section instead of a jump ──────────
    on(document, 'click', (e) => {
      const link = closest<HTMLAnchorElement>(e, 'a[href^="#"]')
      const hash = link?.getAttribute('href')
      if (!link || !hash || !smoother) return
      const target = hash === '#topo' ? 0 : document.querySelector(hash)
      if (target === null) return
      e.preventDefault()
      const y = target === 0 ? 0 : smoother.offset(target, 'top top')
      const distance = Math.abs(smoother.scrollTop() - y)
      gsap.to(smoother, {
        scrollTop: y, duration: gsap.utils.clamp(0.9, 2, distance / 1800), ease: 'power3.inOut', overwrite: true,
      })
      history.replaceState(null, '', hash)
    })

    // Interactions are delegated from the document, so elements mounted later (the showroom's
    // re-keyed "Quero essa" button, the mobile menu) get the same motion without re-binding.
    const hover = (sel: string, enter: (el: HTMLElement) => void, leave: (el: HTMLElement) => void) => {
      const handle = (fn: typeof enter) => (ev: Event) => {
        const e = ev as PointerEvent
        const el = closest<HTMLElement>(e, sel)
        if (el && !el.contains(e.relatedTarget as Node | null)) fn(el)
      }
      on(document, 'pointerover', handle(enter))
      on(document, 'pointerout', handle(leave))
    }

    // ── Buttons: press, ripple, and (with a mouse) a magnetic pull + icon nudge ──
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const magnets = new WeakMap<HTMLElement, { x: gsap.QuickToFunc; y: gsap.QuickToFunc }>()
    const magnet = (btn: HTMLElement) => {
      if (!magnets.has(btn)) {
        magnets.set(btn, {
          x: gsap.quickTo(btn, 'x', { duration: 0.6, ease: 'power3.out' }),
          y: gsap.quickTo(btn, 'y', { duration: 0.6, ease: 'power3.out' }),
        })
      }
      return magnets.get(btn)!
    }
    const release = (btn: HTMLElement) => gsap.to(btn, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' })
    let pressed: HTMLElement | null = null

    on(document, 'pointerdown', (ev) => {
      const e = ev as PointerEvent
      const btn = closest<HTMLElement>(e, '[data-btn]')
      if (!btn) return
      pressed = btn
      const r = btn.getBoundingClientRect()
      const size = Math.hypot(r.width, r.height) * 2
      const dot = document.createElement('span')
      dot.dataset.ripple = ''
      btn.appendChild(dot)
      gsap.set(dot, { width: size, height: size, left: e.clientX - r.left - size / 2, top: e.clientY - r.top - size / 2 })
      gsap.fromTo(dot, { scale: 0, opacity: 0.28 }, { scale: 1, opacity: 0, duration: 0.9, ease: 'power2.out', onComplete: () => dot.remove() })
      gsap.to(btn, { scale: 0.95, duration: 0.15, ease: 'power2.out', overwrite: 'auto' })
    })
    const letGo = () => { if (pressed) release(pressed); pressed = null }
    on(document, 'pointerup', letGo)
    on(document, 'pointercancel', letGo)

    if (fine) {
      hover('[data-btn]',
        (btn) => { const icon = btn.querySelector('svg'); if (icon) gsap.to(icon, { x: 4, duration: 0.4, ease: 'power3.out' }) },
        (btn) => {
          const m = magnet(btn); m.x(0); m.y(0); release(btn)
          const icon = btn.querySelector('svg')
          if (icon) gsap.to(icon, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
        })
      on(document, 'pointermove', (ev) => {
        const e = ev as PointerEvent
        const btn = closest<HTMLElement>(e, '[data-btn]')
        if (!btn) return
        const r = btn.getBoundingClientRect()
        const m = magnet(btn)
        m.x((e.clientX - (r.left + r.width / 2)) * 0.18)
        m.y((e.clientY - (r.top + r.height / 2)) * 0.3)
      })
    }

    // ── Link underline: draws in from the left, leaves to the right ──────────
    hover('[data-underline]',
      (link) => {
        gsap.set(link, { backgroundPosition: '0% 100%' })
        gsap.fromTo(link, { '--underline': '0%' }, { '--underline': '100%', duration: 0.45, ease: 'power3.out', overwrite: true })
      },
      (link) => {
        gsap.set(link, { backgroundPosition: '100% 100%' })
        gsap.to(link, { '--underline': '0%', duration: 0.45, ease: 'power3.out', overwrite: true })
      })

    // ── Cards: photo zoom (stores), lift + icon spin (features) ──────────────
    hover('[data-hover-zoom]',
      (card) => gsap.to(card.querySelectorAll('img'), { scale: 1.06, duration: 0.9, ease: 'power3.out' }),
      (card) => gsap.to(card.querySelectorAll('img'), { scale: 1, duration: 0.9, ease: 'power3.out' }))
    hover('[data-hover-lift]',
      (card) => {
        gsap.to(card, { y: -6, duration: 0.5, ease: 'power3.out' })
        gsap.to(card.querySelectorAll('[data-hover-icon]'), { rotate: 12, scale: 1.12, duration: 0.5, ease: 'back.out(2)' })
      },
      (card) => {
        gsap.to(card, { y: 0, duration: 0.6, ease: 'power3.out' })
        gsap.to(card.querySelectorAll('[data-hover-icon]'), { rotate: 0, scale: 1, duration: 0.6, ease: 'power3.out' })
      })

    return () => {
      root.style.overflow = ''
      root.style.scrollBehavior = ''
      smoother?.kill()
      cleanups.forEach((fn) => fn())
    }
  })

  return null
}
