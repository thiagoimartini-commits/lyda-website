'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from '@phosphor-icons/react'
import { useGSAP } from '@/hooks/useGSAP'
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

/**
 * Showroom: model index on the left, one bike on stage at a time (photo + spec sheet).
 * The stage is keyed by model, so each switch remounts it and plays a fresh entrance.
 */
export function BikeShowroom({ bikes }: { bikes: Bike[] }) {
  const [active, setActive] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const shown = useRef(active)
  const bike = bikes[active]

  useGSAP(({ gsap }) => {
    // First paint is handled by the page's scroll entrance — only animate model switches
    if (shown.current === active) return
    shown.current = active
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo('[data-show-photo]', { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power4.inOut' })
      .from('[data-show-img]', { scale: 1.2, duration: 1.3 }, 0)
      .from('[data-show-name]', { yPercent: 110, duration: 0.8 }, 0.15)
      .from('[data-show-item]', { y: 18, opacity: 0, duration: 0.6, stagger: 0.06 }, 0.25)
    gsap.utils.toArray<HTMLElement>('[data-count]', stage.current).forEach((el) => {
      const counter = { value: 0 }
      tl.to(counter, {
        value:    Number(el.dataset.count),
        duration: 1,
        ease:     'power2.out',
        onUpdate: () => { el.textContent = String(Math.round(counter.value)) },
      }, 0.3)
    })
  }, stage, [active])

  return (
    <div className={s.showroom_wrap}>
      {/* Model index */}
      <div className={s.showroom_list} role="tablist" aria-label="Modelos Lyda" data-animate="fade-up">
        {bikes.map((b, i) => (
          <button
            key={b.name}
            type="button"
            role="tab"
            id={`showroom-tab-${i}`}
            aria-selected={i === active}
            aria-controls="showroom-stage"
            className={s.showroom_tab}
            onClick={() => setActive(i)}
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

      {/* Stage — keyed so every switch remounts and replays the entrance */}
      <div
        ref={stage}
        id="showroom-stage"
        role="tabpanel"
        aria-labelledby={`showroom-tab-${active}`}
        className={s.showroom_stage}
        data-animate="fade-up"
      >
        <div key={bike.name} className={s.showroom_stage_inner}>
          <div className={s.showroom_photo} data-show-photo>
            <Image
              src={bike.image}
              alt={`Bike elétrica Lyda ${bike.name}`}
              fill
              sizes="(max-width: 64rem) 100vw, 40vw"
              className={s.showroom_img}
              data-show-img
            />
            <span className={s.showroom_badge}>{bike.badge}</span>
          </div>

          <div className={s.showroom_info}>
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
