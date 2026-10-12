'use client'
import { useEffect, useRef, useState } from 'react'
import { List, X } from '@phosphor-icons/react'
import { gsap } from '@/lib/gsap'
import { navLinks, whatsappUrl } from '@/lib/site'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'
import { Logo } from '@/components/ui/Logo'
import s from './Nav.module.css'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Nav() {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false) // menu stays mounted until its close animation ends
  const menu = useRef<HTMLElement>(null)
  const icon = useRef<HTMLSpanElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    const el = menu.current
    if (reduced()) return // setMenu already showed/hid it instantly

    gsap.fromTo(icon.current, { rotate: open ? -90 : 90, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.5, ease: 'back.out(2)' })
    if (!el) return
    // Padding animates with height, or the closed menu would keep its padding as a sliver
    const collapsed = { height: 0, paddingTop: 0, paddingBottom: 0, opacity: 0 }
    const clear = () => gsap.set(el, { clearProps: 'height,paddingTop,paddingBottom,opacity' })
    if (open) {
      clear() // drop the collapsed inline styles left by the last close, so from() measures the real size
      const tl = gsap.timeline({ onComplete: clear })
      tl.from(el, { ...collapsed, duration: 0.6, ease: 'power4.out' })
        .fromTo(el.children, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' }, 0.1)
      return () => { tl.kill() }
    }
    const tween = gsap.to(el, {
      ...collapsed, duration: 0.4, ease: 'power3.inOut',
      onComplete: () => setShown(false), // styles stay collapsed until React hides it — no flash
    })
    return () => { tween.kill() }
  }, [open])

  // Opening mounts the menu first; closing unmounts it when the animation ends (or right away
  // with reduced motion, since there's no animation to wait for).
  const setMenu = (next: boolean) => {
    if (next || reduced()) setShown(next)
    setOpen(next)
  }

  return (
    <header className={s.nav_wrap} data-theme="dark-brand">
      <Container className={s.nav_contain}>
        <div className={s.nav_layout} data-nav-layout>
          <a href="#topo" className={s.nav_logo} aria-label="Lyda — início" data-nav-logo>
            <Logo className={s.nav_logo_img} />
          </a>

          <nav className={s.nav_links} aria-label="Navegação principal">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={s.nav_link} data-nav-item data-underline>{l.label}</a>
            ))}
          </nav>

          <div className={s.nav_actions}>
            <span data-nav-item>
              <Button href={whatsappUrl()} size="sm" className={s.nav_cta}>Falar com a gente</Button>
            </span>
            <button
              type="button"
              className={s.nav_toggle}
              aria-expanded={open}
              aria-controls="nav-menu"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMenu(!open)}
              data-nav-item
            >
              <span ref={icon} className={s.nav_toggle_icon}>{open ? <X weight="bold" /> : <List weight="bold" />}</span>
            </button>
          </div>
        </div>

        <nav ref={menu} id="nav-menu" className={s.nav_menu} hidden={!shown} aria-label="Navegação mobile">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={s.nav_menu_link} onClick={() => setMenu(false)}>{l.label}</a>
          ))}
          <Button href={whatsappUrl()} onClick={() => setMenu(false)}>Falar com a gente</Button>
        </nav>
      </Container>
    </header>
  )
}
