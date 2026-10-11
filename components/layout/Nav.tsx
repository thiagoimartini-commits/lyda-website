'use client'
import { useState } from 'react'
import { List, X } from '@phosphor-icons/react'
import { navLinks, whatsappUrl } from '@/lib/site'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'
import { Logo } from '@/components/ui/Logo'
import s from './Nav.module.css'

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className={s.nav_wrap} data-theme="dark-brand">
      <Container className={s.nav_contain}>
        <div className={s.nav_layout} data-nav-layout>
          <a href="#topo" className={s.nav_logo} aria-label="Lyda — início">
            <Logo className={s.nav_logo_img} />
          </a>

          <nav className={s.nav_links} aria-label="Navegação principal">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={s.nav_link}>{l.label}</a>
            ))}
          </nav>

          <div className={s.nav_actions}>
            <Button href={whatsappUrl()} size="sm" className={s.nav_cta}>Falar com a gente</Button>
            <button
              type="button"
              className={s.nav_toggle}
              aria-expanded={open}
              aria-controls="nav-menu"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen(!open)}
            >
              {open ? <X weight="bold" /> : <List weight="bold" />}
            </button>
          </div>
        </div>

        <nav id="nav-menu" className={s.nav_menu} hidden={!open} aria-label="Navegação mobile">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={s.nav_menu_link} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <Button href={whatsappUrl()} onClick={() => setOpen(false)}>Falar com a gente</Button>
        </nav>
      </Container>
    </header>
  )
}
