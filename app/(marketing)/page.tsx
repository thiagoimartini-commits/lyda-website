import Image from 'next/image'
import {
  ArrowRight, Buildings, Coins, InstagramLogo, Leaf,
  Lightning, MapPin, Plugs, ShieldCheck, Wrench, WhatsappLogo,
} from '@phosphor-icons/react/dist/ssr'
import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Logo } from '@/components/ui/Logo'
import { LeadForm } from '@/components/home/LeadForm'
import { HeroFocusSync } from '@/components/home/HeroFocusSync'
import { BikeShowroom, type Bike } from '@/components/home/BikeShowroom'
import { PageMotion } from '@/components/motion/PageMotion'
import { stores, whatsappUrl } from '@/lib/site'
import s from './page.module.css'

const bikes: Bike[] = [
  {
    name: 'V8 Pro', badge: '⚡ Top de linha', tagline: 'Potência total.',
    image: '/images/bike-v8-pro.webp', price: 'R$ 8.490',
    specs: [
      { value: '1000W',     label: 'Motor' },
      { value: '60km',      label: 'Autonomia' },
      { value: 'LCD Color', label: 'Display' },
      { value: '20',        label: 'Aro' },
    ],
  },
  {
    name: 'V9', badge: '✦ Urbana e prática', tagline: 'Leveza e agilidade.',
    image: '/images/bike-v9.webp', price: 'R$ 7.990',
    specs: [
      { value: '1000W',    label: 'Motor' },
      { value: '45km',     label: 'Autonomia' },
      { value: 'Dobrável', label: 'Design' },
      { value: '20',       label: 'Aro' },
    ],
  },
  // TODO(cliente): confirmar preço e ficha dos modelos abaixo. V40 = ficha pública do Inow V40 Pro;
  // X18 Plus = ficha da X18 (1000W, ~50km) + tela touch das fotos; N77, X1 e V15 Sport sem ficha pública
  // (só o que se vê nas fotos). Fotos: public/images/Lyda Geral (V15 Sport e V40 da Lyda PB).
  {
    name: 'V40', badge: '⚡ 1000W', tagline: 'Freio hidráulico e NFC.', placeholder: true,
    image: '/images/bike-v40.webp', price: 'Sob consulta',
    specs: [
      { value: '1000W',     label: 'Motor' },
      { value: '60km',      label: 'Autonomia' },
      { value: 'Hidráulico', label: 'Freio' },
      { value: '20',        label: 'Aro' },
    ],
  },
  {
    name: 'V15 Sport', badge: '✦ Esportiva', tagline: 'Estilo moto, pneu largo.', placeholder: true,
    image: '/images/bike-v15-sport.webp', price: 'Sob consulta',
    specs: [
      { value: '—',     label: 'Motor' },
      { value: '—',     label: 'Autonomia' },
      { value: 'Fat',   label: 'Pneu' },
      { value: 'Longo', label: 'Banco' },
    ],
  },
  {
    name: 'X18 Plus', badge: '✦ Scooter', tagline: 'Conforto de scooter, com baú.', placeholder: true,
    image: '/images/bike-x18-plus.webp', price: 'Sob consulta',
    specs: [
      { value: '1000W', label: 'Motor' },
      { value: '50km',  label: 'Autonomia' },
      { value: 'Touch', label: 'Display' },
      { value: 'Baú',   label: 'Bagageiro' },
    ],
  },
  {
    name: 'N77', badge: '✦ Para dois', tagline: 'Garupa com encosto e cesto.', placeholder: true,
    image: '/images/bike-n77.webp', price: 'Sob consulta',
    specs: [
      { value: '—',           label: 'Motor' },
      { value: '—',           label: 'Autonomia' },
      { value: 'Com encosto', label: 'Garupa' },
      { value: 'Dianteiro',   label: 'Cesto' },
    ],
  },
  {
    name: 'X1', badge: '✦ Compacta', tagline: 'Prática pro dia a dia.', placeholder: true,
    image: '/images/bike-x1.webp', price: 'Sob consulta',
    specs: [
      { value: '—',         label: 'Motor' },
      { value: '—',         label: 'Autonomia' },
      { value: 'Duplo',     label: 'Banco' },
      { value: 'Dianteiro', label: 'Cesto' },
    ],
  },
]

const features = [
  { icon: Lightning,          title: 'Alta performance',          text: '1000W de potência pra subir os morros da ilha sem perder o fôlego.' },
  { icon: Wrench,             title: 'Oficina especializada',     text: 'Revisão e manutenção com quem conhece a sua bike, direto na loja.' },
  { icon: Leaf,               title: 'Mobilidade consciente',     text: 'Zero emissão, baixo custo por km, bom para o bolso e para o planeta.' },
  { icon: Buildings,          title: 'Feita pra Floripa',         text: 'Do trabalho à praia, da academia ao fim de tarde na Beira-Mar. Enquanto o trânsito para, você segue no seu ritmo.' },
  { icon: ShieldCheck,        title: 'Sem CNH, sem burocracia',   text: 'Nossas bikes se enquadram como bicicletas elétricas — isso significa que você pode rodar na rua e na ciclofaixa sem precisar de habilitação, emplacamento ou seguro obrigatório.' },
  { icon: Coins,              title: 'Custo que faz sentido',     text: 'Carregue na tomada. O custo por km de uma Lyda é uma fração do que você gasta com carro, moto ou aplicativo todo mês.' },
]

const savings = [
  'Zero gasto com combustível',
  'Autonomia real no seu deslocamento',
  'Manutenção simples e barata',
  'Investimento que se paga',
]

const costs = [
  { label: 'Custo mensal Lyda', value: '~R$ 80',  amount: 80,  highlight: true },
  { label: 'Carro / moto',      value: 'R$ 600+', amount: 600, highlight: false },
]
const maxCost = Math.max(...costs.map((c) => c.amount))

const stats = [
  { counter: 1000, suffix: 'W',  label: 'Potência do motor' },
  { text: 'Livre',               label: 'Sem necessidade de CNH' },
  { counter: 6,    suffix: 'h',  label: 'Tempo de carga' },
  { counter: 150,  suffix: 'kg', label: 'Capacidade máx.' },
]

const manifesto = 'A ilha é de todo mundo. Mas só alguns escolhem'

export default function HomePage() {
  return (
    <>
      {/* ── INTRO — page-load overlay, hands off to the hero (PageMotion) ── */}
      <div className={s.intro_home_wrap} data-theme="dark" data-intro aria-hidden="true">
        <div className={s.intro_home_mask}>
          <div data-intro-logo><Logo className={s.intro_home_logo} title="" /></div>
        </div>
        <div className={s.intro_home_mask}>
          <p className={s.intro_home_tagline} data-intro-tagline>Tua lida em movimento</p>
        </div>
        <p className={s.intro_home_count}><span data-intro-count>0</span>%</p>
        <div className={s.intro_home_bar}><span className={s.intro_home_bar_fill} data-intro-bar /></div>
      </div>

      {/* ── HERO ─────────────────────────────────────────── */}
      <Section theme="dark" spacing="none" className={s.hero_home_wrap}>
        {/* Blurred backdrop; the phone screen shows the same photo, sharp and aligned */}
        <div className={s.hero_home_bg} aria-hidden="true" data-hero-bg-box>
          <Image
            src="/images/hero.avif"
            alt=""
            width={2752}
            height={1536}
            preload
            sizes="(max-width: 64rem) 1800px, 100vw"
            className={s.hero_home_bg_img}
            data-hero-bg
          />
        </div>

        <Container className={s.hero_home_contain}>
          <div className={s.hero_home_layout}>
            <div className={s.hero_home_content} data-hero-content>
              <p className={s.hero_home_eyebrow} data-hero-item>Mobilidade elétrica</p>
              <Heading as="h1" size="h1" className={s.hero_home_heading}>
                <span className={s.hero_home_line}><span data-line>A ilha no</span></span>
                <span className={s.hero_home_line}><span data-line>seu ritmo.</span></span>
              </Heading>
              {/* dark-brand → yellow primary button, same as the nav CTA */}
              <div className={s.hero_home_btn_wrap} data-theme="dark-brand" data-hero-item>
                <Button href="#bikes" className={s.hero_home_btn}>Conhecer as bikes</Button>
              </div>
            </div>

            <div className={s.hero_home_phone} data-hero-phone>
              <div className={s.hero_home_phone_screen}>
                <div className={s.hero_home_focus} data-hero-focus>
                  <Image
                    src="/images/hero.avif"
                    alt="Homem em uma bike elétrica Lyda no gramado à beira da praia"
                    width={2752}
                    height={1536}
                    preload
                    sizes="(max-width: 64rem) 1800px, 100vw"
                    className={s.hero_home_img}
                  />
                </div>
              </div>
              {/* Frame PNG on top; the screen photo shows through its transparent cutout */}
              <Image
                src="/images/phone-frame.png"
                alt=""
                fill
                preload
                sizes="(max-width: 64rem) 80vw, 30vw"
                className={s.hero_home_phone_frame}
                data-hero-frame
              />
            </div>

            <p className={s.hero_home_paragraph} data-hero-item data-hero-content>
              Bikes elétricas que dispensam CNH pra você passar pela fila de carros, chegar na praia sem
              procurar vaga e viver a Grande Floripa no seu ritmo.
            </p>
          </div>
        </Container>
        <HeroFocusSync />
      </Section>

      {/* ── BIKES ────────────────────────────────────────── */}
      <Section id="bikes" theme="light" spacing="lg" className={s.bikes_home_wrap}>
        <Container className={s.bikes_home_contain}>
          <div className={s.bikes_home_layout}>
            <div className={s.bikes_home_header}>
              <div className={s.bikes_home_content}>
                <p className={s.bikes_home_eyebrow} data-animate="fade-up">Sua próxima bike</p>
                <Heading as="h2" size="h1" className={s.bikes_home_heading} data-animate="reveal">
                  Para cada ritmo, uma <em>Lyda.</em>
                </Heading>
              </div>
              {/* Entrance on a wrapper — the button's own transform belongs to the hover motion */}
              <div data-animate="fade-up">
                <Button href={whatsappUrl()} variant="tertiary">
                  Ver todas <ArrowRight weight="bold" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <BikeShowroom bikes={bikes} />
          </div>
        </Container>
      </Section>

      {/* ── POR QUE LYDA ─────────────────────────────────── */}
      <Section id="porque-lyda" theme="dark" spacing="lg" className={s.why_home_wrap}>
        <Container className={s.why_home_contain}>
          <div className={s.why_home_layout}>
            <div className={s.why_home_content}>
              <p className={s.why_home_eyebrow} data-animate="fade-up">Por que Lyda</p>
              <Heading as="h2" size="h1" className={s.why_home_heading} data-animate="reveal">
                A escolha de quem <em>pensa diferente.</em>
              </Heading>
            </div>

            <ul className={s.why_home_grid}>
              {features.map(({ icon: Icon, title, text }) => (
                <li key={title} className={s.why_home_item} data-animate="fade-up">
                  <Card className={s.why_home_card} data-hover-lift>
                    <Icon weight="bold" className={s.why_home_card_icon} aria-hidden="true" data-hover-icon />
                    <Heading as="h3" size="h5" className={s.why_home_card_title}>{title}</Heading>
                    <p className={s.why_home_card_paragraph}>{text}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* ── VISÃO ────────────────────────────────────────── */}
      <Section id="visao" theme="light" spacing="lg" className={s.vision_home_wrap}>
        <Container className={s.vision_home_contain}>
          <div className={s.vision_home_layout}>
            <div className={s.vision_home_content}>
              <p className={s.vision_home_eyebrow} data-animate="fade-up">Nossa visão</p>
              <Heading as="h2" size="h1" className={s.vision_home_heading} data-animate="reveal">
                Cada trajeto é uma escolha. A Lyda é a <em>escolha certa.</em>
              </Heading>
              <p className={s.vision_home_signature} data-animate="fade-up">
                Teu ritmo.<br />Tua rota.<br /><em>Tua Lyda.</em>
              </p>
            </div>

            <div className={s.vision_home_text}>
              <blockquote className={s.vision_home_quote} data-animate="fade-up">
                “Lyda nasceu pra quem entende que mobilidade vai além do ponto A ao ponto B. É sobre presença,
                consciência e estilo de vida. Bikes elétricas entregues com o cuidado que você merece.”
              </blockquote>
              <p className={s.vision_home_paragraph} data-animate="fade-up">
                Selecionamos as melhores bikes elétricas do mercado pra quem não quer perder tempo com escolhas
                erradas. Na Lyda, cada venda é o começo de uma relação com suporte real, garantia rastreável e
                alguém que conhece a sua bike.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── MANIFESTO ────────────────────────────────────── */}
      <Section theme="dark-brand" spacing="xl" className={s.manifesto_home_wrap}>
        <Container size="sm" className={s.manifesto_home_contain}>
          <div className={s.manifesto_home_layout}>
            <div className={s.manifesto_home_content}>
              <p className={s.manifesto_home_eyebrow} data-animate="fade-up">Manifesto</p>
              <Heading as="h2" size="display" className={s.manifesto_home_heading}>
                <span data-words>
                  {manifesto.split(' ').map((word, i) => (
                    <span key={i} data-word>{word} </span>
                  ))}
                  <em><span data-word>realmente </span><span data-word>vivê-la.</span></em>
                </span>
              </Heading>
              <p className={s.manifesto_home_paragraph} data-animate="fade-up">
                A Lyda nasceu pra transformar o tempo que você perderia parado no trânsito em um momento seu.
                De vento no rosto, de movimento, de liberdade.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── ECONOMIA ─────────────────────────────────────── */}
      <Section theme="light" spacing="lg" className={s.savings_home_wrap}>
        <Container className={s.savings_home_contain}>
          <div className={s.savings_home_layout}>
            <div className={s.savings_home_content}>
              <p className={s.savings_home_eyebrow} data-animate="fade-up">Faz sentido na prática</p>
              <Heading as="h2" size="h1" className={s.savings_home_heading} data-animate="reveal">
                Mobilidade que se paga <em>todo mês.</em>
              </Heading>
              <ol className={s.savings_home_list}>
                {savings.map((item, i) => (
                  <li key={item} className={s.savings_home_list_item} data-animate="fade-up">
                    <span className={s.savings_home_list_number}>{String(i + 1).padStart(2, '0')}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>

            <Card className={s.savings_home_card}>
              <div className={s.savings_home_bars} data-bars>
                <Plugs weight="bold" className={s.savings_home_card_icon} aria-hidden="true" />
                {costs.map((c) => (
                  <div key={c.label} className={s.savings_home_bar_row}>
                    <div className={s.savings_home_bar_meta}>
                      <span className={s.savings_home_bar_label}>{c.label}</span>
                      <span className={s.savings_home_bar_value}>{c.value}</span>
                    </div>
                    <div className={s.savings_home_bar_track}>
                      <div
                        className={c.highlight ? s.savings_home_bar_fill_highlight : s.savings_home_bar_fill}
                        style={{ transform: `scaleX(${c.amount / maxCost})` }}
                        data-bar
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <dl className={s.savings_home_stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={s.savings_home_stat} data-animate="fade-up">
                <dt className={s.savings_home_stat_label}>{stat.label}</dt>
                <dd className={s.savings_home_stat_value}>
                  {'counter' in stat
                    ? <><span data-counter={stat.counter}>{stat.counter}</span>{stat.suffix}</>
                    : stat.text}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* ── LOJAS ────────────────────────────────────────── */}
      <Section id="lojas" theme="dark" spacing="lg" className={s.stores_home_wrap}>
        <Container className={s.stores_home_contain}>
          <div className={s.stores_home_layout}>
            <div className={s.stores_home_content}>
              <p className={s.stores_home_eyebrow} data-animate="fade-up">Nossas lojas</p>
              <Heading as="h2" size="h1" className={s.stores_home_heading} data-animate="reveal">
                Três lojas. Uma só <em>Lyda.</em>
              </Heading>
              <p className={s.stores_home_paragraph} data-animate="fade-up">
                Estamos em Florianópolis, Palhoça e São José. Escolha a Lyda mais perto de você e fale direto com a equipe da loja.
              </p>
            </div>

            <ul className={s.stores_home_grid}>
              {stores.map((store) => (
                <li key={store.instagram} className={s.stores_home_item} data-animate="fade-up">
                  <Card className={s.stores_home_card}>
                    <div className={s.stores_home_card_inner} data-hover-zoom>
                      <div className={s.stores_home_img_wrap} data-reveal>
                        <Image
                          src={store.image}
                          alt={`${store.name} — ${store.city}`}
                          fill
                          sizes="(max-width: 64rem) 100vw, 33vw"
                          className={s.stores_home_img}
                        />
                        <span className={s.stores_home_badge}>
                          <MapPin weight="fill" aria-hidden="true" /> {store.city}
                        </span>
                      </div>
                      <div className={s.stores_home_card_body}>
                        <Heading as="h3" size="h4" className={s.stores_home_card_title}>{store.name}</Heading>
                        <a
                          href={`https://www.instagram.com/${store.instagram}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={s.stores_home_instagram}
                        >
                          <InstagramLogo weight="bold" aria-hidden="true" /> @{store.instagram}
                        </a>
                        <p className={s.stores_home_card_paragraph}>{store.description}</p>
                        <Button
                          href={whatsappUrl(`Olá! Vim pelo site e quero falar com a ${store.name}.`, store.whatsapp)}
                          className={s.stores_home_card_btn}
                        >
                          <WhatsappLogo weight="bold" aria-hidden="true" /> Falar com a loja
                        </Button>
                      </div>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* ── CTA / CONTATO ────────────────────────────────── */}
      <Section id="contato" theme="light" spacing="lg" className={s.cta_home_wrap}>
        <Container className={s.cta_home_contain}>
          <div className={s.cta_home_layout}>
            <div className={s.cta_home_content}>
              <p className={s.cta_home_eyebrow} data-animate="fade-up">A bike certa. O momento certo.</p>
              <Heading as="h2" size="display" className={s.cta_home_heading} data-animate="reveal">
                Vem fazer parte da <em>Lyda.</em>
              </Heading>
              <p className={s.cta_home_paragraph} data-animate="fade-up">
                Feita pra quem não quer passar a vida no trânsito. Cada trajeto é uma escolha de se mover melhor,
                chegar mais leve e aproveitar o caminho.
              </p>
              <div className={s.cta_home_btn_wrap} data-animate="fade-up">
                <Button href={whatsappUrl()} size="lg">
                  <WhatsappLogo weight="bold" aria-hidden="true" /> WhatsApp
                </Button>
              </div>
            </div>

            {/* Dark card on the light band — echoes the black/white rhythm of the page */}
            <div className={s.cta_home_form} data-theme="dark" data-animate="fade-up">
              <Card className={s.cta_home_card}>
                <Heading as="h3" size="h4" className={s.cta_home_card_heading}>
                  Prefere que a gente te <em>chame?</em>
                </Heading>
                <LeadForm models={bikes.map((b) => b.name)} />
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <PageMotion />
    </>
  )
}
