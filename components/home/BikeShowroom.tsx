'use client'
import { useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from '@phosphor-icons/react'
import { gsap, Observer, ScrollTrigger } from '@/lib/gsap'
import { whatsappUrl } from '@/lib/site'
import { Button } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import s from './BikeShowroom.module.css'

export interface Bike {
  name:         string
  badge:        string
  tagline:      string
  image:        string
  price:        string
  specs:        { value: string; label: string }[]
  placeholder?: boolean   // provisional model — data still to come from the client
}

const pad = (n: number) => String(n).padStart(2, '0')

/** "1000W" → { count: 1000, suffix: 'W' }; non-numeric values ("LCD Color", "—") are shown as-is */
const parseSpec = (value: string) => {
  const m = value.match(/^(\d+)(.*)$/)
  return m ? { count: Number(m[1]), suffix: m[2] } : null
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const SHOWN = 'inset(0% 0% 0% 0%)'
const HIDDEN_RIGHT = 'inset(0% 0% 0% 100%)'
const HIDDEN_LEFT = 'inset(0% 100% 0% 0%)'

/**
 * Showroom: model index on the left, one bike on stage at a time (photo + spec sheet).
 * Every photo stays mounted and stacked, so a switch wipes the new one in over the old one
 * (from the right going forward, from the left going back). The info panel is keyed by model
 * and replays its entrance. Photos can be dragged/swiped; the tab list takes arrow keys.
 */
export function BikeShowroom({ bikes }: { bikes: Bike[] }) {
  const [active, setActive] = useState(0)
  const wrap = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const indicator = useRef<HTMLSpanElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  const info = useRef<HTMLDivElement>(null)
  const shown = useRef(active)
  const bike = bikes[active]

  const go = (i: number) => setActive((i + bikes.length) % bikes.length)

  // Counts every numeric spec in the info panel up from zero
  const countUp = (tl: gsap.core.Timeline, at: number) => {
    gsap.utils.toArray<HTMLElement>('[data-count]', info.current).forEach((el) => {
      const counter = { value: 0 }
      tl.to(counter, {
        value: Number(el.dataset.count), duration: 1.1, ease: 'power2.out',
        onUpdate: () => { el.textContent = String(Math.round(counter.value)) },
      }, at)
    })
  }

  // Highlight pill sits on the active tab. Layout effect = placed before paint, no jump.
  const placeIndicator = (animate: boolean) => {
    const tab = list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[active]
    if (!tab || !indicator.current) return
    const box = { x: tab.offsetLeft, y: tab.offsetTop, width: tab.offsetWidth, height: tab.offsetHeight, opacity: 1 }
    if (animate) gsap.to(indicator.current, { ...box, duration: 0.7, ease: 'power4.out', overwrite: true })
    else gsap.set(indicator.current, box)
  }

  // ── Model switch ────────────────────────────────────────────────────────────
  useLayoutEffect(() => {
    const slides = gsap.utils.toArray<HTMLElement>('[data-slide]', photo.current)
    const prev = shown.current
    const motion = !reduced()
    placeIndicator(motion && prev !== active)
    if (prev === active) return
    shown.current = active

    const incoming = slides[active]
    const outgoing = slides[prev]
    const forward = active > prev
    if (!motion) {
      gsap.set(slides, { clipPath: (i: number) => (i === active ? SHOWN : HIDDEN_RIGHT) })
      return
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.set(slides, { zIndex: (i: number) => (i === active ? 2 : i === prev ? 1 : 0) })
      .fromTo(incoming, { clipPath: forward ? HIDDEN_RIGHT : HIDDEN_LEFT }, { clipPath: SHOWN, duration: 1, ease: 'expo.inOut' }, 0)
      .fromTo(incoming.querySelector('img'), { scale: 1.25, xPercent: forward ? 8 : -8 }, { scale: 1, xPercent: 0, duration: 1.4, ease: 'power3.out' }, 0)
      // the old photo drifts the other way and dims as it's covered — reads as depth, not a cut
      .to(outgoing.querySelector('img'), { xPercent: forward ? -12 : 12, scale: 1.08, filter: 'brightness(0.6)', duration: 1, ease: 'expo.inOut' }, 0)
      .set(outgoing, { clipPath: HIDDEN_RIGHT })
      .set(outgoing.querySelector('img'), { clearProps: 'transform,filter' })
      .from('[data-show-name]', { yPercent: 110, duration: 0.9, ease: 'power4.out' }, 0.2)
      .from(photo.current!.querySelector('[data-show-badge]'), { y: -12, opacity: 0, duration: 0.6 }, 0.45)
      .from(gsap.utils.toArray('[data-show-item]', info.current), { y: 22, opacity: 0, duration: 0.7, stagger: 0.06 }, 0.3)
      .fromTo(list.current!.querySelectorAll('[role="tab"]')[active].querySelector('svg'), { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6 }, 0.1)
    countUp(tl, 0.35)

    // Keep the active chip in view on the horizontal (mobile) list
    list.current!.querySelectorAll('[role="tab"]')[active].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    return () => { tl.progress(1).kill() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  // ── First appearance, drag/swipe, resize ────────────────────────────────────
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => placeIndicator(false))
    ro.observe(list.current!)
    if (reduced()) return () => ro.disconnect()

    const ctx = gsap.context(() => {
      // Plays once when the showroom scrolls in: tabs slide in, photo curtain + settle,
      // name rises, spec sheet staggers, numbers count up.
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      tl.from('[role="tab"]', { x: -24, opacity: 0, duration: 0.8, stagger: 0.08 }, 0)
        .from(indicator.current, { opacity: 0, duration: 0.6 }, 0.3)
        .from('[data-stage]', { y: 40, opacity: 0, duration: 1 }, 0)
        .from(photo.current, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' }, 0.1)
        .from(photo.current!.querySelectorAll('img'), { scale: 1.35, duration: 1.8 }, 0.1)
        .from('[data-show-name]', { yPercent: 110, duration: 1, ease: 'power4.out' }, 0.5)
        .from(gsap.utils.toArray('[data-show-item]', info.current), { y: 22, opacity: 0, duration: 0.8, stagger: 0.07 }, 0.6)
      countUp(tl, 0.7)

      // Don't start the curtain on an undecoded photo
      ScrollTrigger.create({
        trigger: wrap.current, start: 'top 75%', once: true,
        onEnter: () => {
          const img = photo.current!.querySelector<HTMLImageElement>('[data-slide] img')
          Promise.race([img?.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]).then(() => tl.play())
        },
      })

      // Drag or swipe the photo sideways to change model; vertical swipes still scroll the page
      Observer.create({
        target: photo.current, type: 'touch,pointer', lockAxis: true, dragMinimum: 8,
        onPress: () => gsap.to(photo.current, { scale: 0.985, duration: 0.3, ease: 'power2.out' }),
        onRelease: (self) => {
          gsap.to(photo.current, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
          const dx = self.x! - self.startX!
          if (Math.abs(dx) > 50) setActive((a) => (a + (dx < 0 ? 1 : -1) + bikes.length) % bikes.length)
        },
      })
    }, wrap)

    return () => { ro.disconnect(); ctx.revert() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + bikes.length) % bikes.length
    go(next)
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <div ref={wrap} className={s.showroom_wrap}>
      {/* Model index */}
      <div ref={list} className={s.showroom_list} role="tablist" aria-label="Modelos Lyda" onKeyDown={onKeyDown}>
        <span ref={indicator} className={s.showroom_indicator} aria-hidden="true" />
        {bikes.map((b, i) => (
          <button
            key={b.name}
            type="button"
            role="tab"
            id={`showroom-tab-${i}`}
            aria-selected={i === active}
            aria-controls="showroom-stage"
            tabIndex={i === active ? 0 : -1}
            className={s.showroom_tab}
            onClick={() => go(i)}
          >
            <span className={s.showroom_tab_index}>{pad(i + 1)}</span>
            <span className={s.showroom_tab_text}>
              <span className={s.showroom_tab_name}>{b.name}</span>
              <span className={s.showroom_tab_tagline}>{b.tagline}</span>
            </span>
            <ArrowRight weight="bold" className={s.showroom_tab_icon} aria-hidden="true" />
          </button>
        ))}
      </div>

      {/* Stage */}
      <div
        id="showroom-stage"
        role="tabpanel"
        aria-labelledby={`showroom-tab-${active}`}
        className={s.showroom_stage}
        data-stage
      >
        <div className={s.showroom_stage_inner}>
          {/* All photos stacked; only the active one is unclipped */}
          <div ref={photo} className={s.showroom_photo}>
            {bikes.map((b, i) => (
              <div key={b.name} className={s.showroom_slide} data-slide aria-hidden={i !== active}>
                <Image
                  src={b.image}
                  alt={`Bike elétrica Lyda ${b.name}`}
                  fill
                  sizes="(max-width: 64rem) 100vw, 40vw"
                  className={s.showroom_img}
                  draggable={false}
                />
              </div>
            ))}
            <span className={s.showroom_badge} key={bike.badge} data-show-badge>{bike.badge}</span>
          </div>

          {/* Keyed so every switch remounts and replays the entrance */}
          <div ref={info} key={bike.name} className={s.showroom_info}>
            <p className={s.showroom_counter} data-show-item>
              {pad(active + 1)} <span className={s.showroom_counter_total}>/ {pad(bikes.length)}</span>
            </p>
            <div className={s.showroom_name_mask}>
              <Heading as="h3" size="h2" className={s.showroom_name} data-show-name>{bike.name}</Heading>
            </div>
            <p className={s.showroom_tagline} data-show-item>{bike.tagline}</p>

            <dl className={s.showroom_specs}>
              {bike.specs.map((spec) => {
                const parsed = parseSpec(spec.value)
                return (
                  <div key={spec.label} className={s.showroom_spec} data-show-item>
                    <dt className={s.showroom_spec_label}>{spec.label}</dt>
                    <dd className={s.showroom_spec_value}>
                      {parsed
                        ? <><span data-count={parsed.count}>{parsed.count}</span>{parsed.suffix}</>
                        : spec.value}
                    </dd>
                  </div>
                )
              })}
            </dl>

            <div className={s.showroom_footer} data-show-item>
              <div className={s.showroom_price_wrap}>
                <p className={s.showroom_price_label}>{bike.placeholder ? 'Preço' : 'A partir de'}</p>
                <p className={s.showroom_price}>
                  {bike.price}{!bike.placeholder && <span className={s.showroom_price_label}> à vista</span>}
                </p>
              </div>
              <Button href={whatsappUrl(`Olá! Tenho interesse na Lyda ${bike.name}.`)}>
                Quero essa <ArrowRight weight="bold" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
