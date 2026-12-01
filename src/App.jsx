import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { wedding as w } from './config'
import { music } from './music'
import { downloadIcs, googleUrl } from './calendar'
import { Japi, TamulPan, Xorai } from './art'

const initials = `${w.groom[0]} & ${w.bride[0]}`
const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.9, ease: 'easeOut' } }
const btn = 'inline-flex items-center justify-center rounded-full px-7 py-3 text-sm tracking-wide transition-colors'

const galleryPhotos = [
  { src: '/photos/wedding01 (1).jpeg', alt: `${w.groom} portrait`, caption: w.groom, tall: true },
  { src: '/photos/wedding01 (2).jpeg', alt: `${w.groom} and ${w.bride} together`, caption: 'Together' },
  { src: '/photos/wedding01 (3).jpeg', alt: `${w.bride} portrait`, caption: w.bride },
  { src: '/photos/wedding01 (4).jpeg', alt: 'Candid moment 4', caption: 'Golden hour' },
  { src: '/photos/wedding01 (5).jpeg', alt: 'Candid moment 5', caption: 'Laughter & warmth', tall: true },
  { src: '/photos/wedding01 (6).jpeg', alt: 'Candid moment 6', caption: 'Side by side' },
  { src: '/photos/wedding01 (7).jpeg', alt: 'Candid moment 7', caption: 'Sweet memories' },
  { src: '/photos/wedding01 (8).jpeg', alt: 'Candid moment 8', caption: 'Every little smile' },
  { src: '/photos/wedding01 (9).jpeg', alt: 'Candid moment 9', caption: 'Counting down', tall: true },
  { src: '/photos/wedding01 (10).jpeg', alt: 'Candid moment 10', caption: 'Forever begins' },
]
/* ---------- small pieces ---------- */
const Gamusa = ({ className = '', white }) => <div className={`${white ? 'gamusa-w' : 'gamusa'} ${className}`} aria-hidden />

function Photo({ src, alt, className = '' }) {
  return src
    ? <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />
    : <div className={`grid place-items-center bg-linear-to-b from-muga/25 to-gamusa/25 ${className}`}><Japi className="w-16 opacity-70" /></div>
}

function Heading({ small, children, light }) {
  return (
    <motion.div {...fade} className="mb-10 text-center">
      <p className={`font-serif text-lg italic ${light ? 'text-muga' : 'text-gamusa'}`}>{small}</p>
      <h2 className={`mt-1 font-script text-5xl leading-tight sm:text-6xl ${light ? 'text-pat' : 'text-ink'}`}>{children}</h2>
    </motion.div>
  )
}

function useCountdown(target) {
  const calc = () => Math.max(0, new Date(target) - new Date())
  const [ms, setMs] = useState(calc)
  useEffect(() => { const t = setInterval(() => setMs(calc()), 1000); return () => clearInterval(t) }, [])
  const s = Math.floor(ms / 1000)
  return { Days: Math.floor(s / 86400), Hours: Math.floor(s / 3600) % 24, Minutes: Math.floor(s / 60) % 60, Seconds: s % 60 }
}

function Petals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <motion.span key={i} className={`absolute block h-2 w-2 rotate-45 ${i % 3 ? 'bg-muga/60' : 'bg-gamusa/40'}`}
          style={{ left: `${(i * 37 + 8) % 100}%`, top: '-3%' }}
          animate={{ y: '110vh', x: [0, 20, -10, 15], rotate: [45, 180, 300], opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: 15 + (i % 4) * 3, delay: i * 1.3, repeat: Infinity, ease: 'linear' }} />
      ))}
    </div>
  )
}

function Envelope({ onOpen }) {
  const [opening, setOpening] = useState(false)
  const tap = () => { if (!opening) { setOpening(true); onOpen() } }
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-deep px-6" exit={{ opacity: 0, transition: { duration: 0.8 } }}>
      <Gamusa className="absolute inset-x-0 top-0" white />
      <Gamusa className="absolute inset-x-0 bottom-0" white />
      <div className="text-center">
        <motion.button onClick={tap} aria-label="Open invitation" className="relative block h-60 w-[min(86vw,350px)] cursor-pointer drop-shadow-2xl" style={{ perspective: 1000 }}
          animate={opening ? { y: 40, transition: { delay: 0.9, duration: 0.7 } } : { y: [0, -6, 0] }}
          transition={{ repeat: opening ? 0 : Infinity, duration: 3.2, ease: 'easeInOut' }}>
          <div className="absolute inset-0 rounded-md bg-[#e3d9c2]" />
          <motion.div className="absolute inset-x-4 top-3 h-52.5 overflow-hidden rounded-sm bg-[#fffdf7] text-center"
            animate={opening ? { y: -100 } : { y: 0 }} transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}>
            <Gamusa className="h-4! bg-size-[auto_16px]!" />
            <p className="mt-4 font-asm text-xl text-gamusa">শুভ বিবাহ</p>
            <p className="mt-1 font-script text-3xl text-ink">{w.groom} & {w.bride}</p>
            <TamulPan className="mx-auto mt-2 w-12" />
          </motion.div>
          <div className="absolute inset-0 overflow-hidden rounded-md bg-[#f2ead7]" style={{ clipPath: 'polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)' }}>
            <div className="gamusa-sm absolute inset-x-0 bottom-0 h-5.5! bg-size-[auto_22px]!" />
          </div>
          <motion.div className="absolute inset-x-0 top-0 h-33.75 origin-top bg-[#faf5e8]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', backfaceVisibility: 'hidden', zIndex: opening ? 0 : 3 }}
            animate={{ rotateX: opening ? 180 : 0 }} transition={{ duration: 0.7, ease: 'easeInOut' }} />
          <motion.div className="absolute left-1/2 top-25.5 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-gamusa shadow-lg ring-2 ring-muga"
            animate={opening ? { opacity: 0, scale: 0.6 } : { opacity: 1 }} transition={{ duration: 0.3 }}>
            <Japi className="w-9" />
          </motion.div>
        </motion.button>
        <motion.p className="mt-10 font-serif text-lg italic text-pat/85" animate={{ opacity: opening ? 0 : [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2.4 }}>
          Tap the envelope to open
        </motion.p>
      </div>
    </motion.div>
  )
}

/* ---------- Calendar buttons ---------- */
function CalendarButtons({ events, label, file }) {
  const [openMenu, setOpenMenu] = useState(false)
  return (
    <div className="relative inline-block">
      <button onClick={() => setOpenMenu(!openMenu)} aria-expanded={openMenu} className={`${btn} border border-gamusa text-gamusa hover:bg-gamusa hover:text-pat`}>{label}</button>
      <AnimatePresence>
        {openMenu && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="absolute left-1/2 z-20 mt-2 w-64 -translate-x-1/2 rounded-2xl border border-muga/50 bg-pat p-2 text-left shadow-xl">
            {events.length === 1 && <a href={googleUrl(events[0])} target="_blank" rel="noreferrer" className="block rounded-xl px-4 py-3 text-sm hover:bg-muga/20">Google Calendar</a>}
            <button onClick={() => { downloadIcs(events, file); setOpenMenu(false) }} className="block w-full rounded-xl px-4 py-3 text-left text-sm hover:bg-muga/20">
              Apple, Outlook or any calendar (.ics)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Nav({ playing, toggle }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-pat/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-7 py-3">
        <a href="#top" className="font-script text-2xl text-gamusa">{initials}</a>
        <div className="flex items-center gap-3">
          <button onClick={toggle} aria-label={playing ? 'Turn music off' : 'Turn music on'} aria-pressed={playing}
            className="flex h-10 items-center gap-2 rounded-full border border-muga/60 px-4 text-sm text-ink">
            <span className="flex h-3 items-end gap-0.5" aria-hidden>
              {[0, 1, 2].map(i => <motion.i key={i} className="block w-0.75 rounded bg-gamusa" animate={{ height: playing ? ['30%', '100%', '40%'] : '30%' }} transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.2 }} />)}
            </span>
            Music {playing ? 'on' : 'off'}
          </button>
          
        </div>
      </div>
      <div className="gamusa-sm" aria-hidden />
    </header>
  )
}

function Hero() {
  const c = useCountdown(w.date)
  const d = new Date(w.date)
  const main = w.events.find(e => e.name === 'Biya') || w.events[0]
  return (
    <section id="top" className="relative mx-auto flex max-w-xl flex-col items-center px-8 pb-16 pt-32 text-center">
      <motion.div {...fade} className="flex items-center gap-4">
        <img src="/photos/zapi.png" alt="Japi" className="w-14 -rotate-6" />
        <p className="font-asm text-2xl text-gamusa">শুভ বিবাহ</p>
        <img src="/photos/zapi.png" alt="Japi" className="w-14 rotate-6" />
      </motion.div>
      <motion.p {...fade} className="mt-3 font-serif text-lg italic text-ink/70">the wedding ceremony of</motion.p>
      <motion.h1 {...fade} className="mt-3 font-script text-7xl leading-[1.05] text-ink sm:text-8xl">
        {w.groom}<span className="block text-4xl text-muga sm:text-5xl">&</span>{w.bride}
      </motion.h1>
      <motion.div {...fade} className="relative mt-2">
        <motion.div className="absolute inset-0 -z-10 m-auto h-52 w-52 rounded-full bg-muga/25 blur-2xl" animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 4 }} />
        <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}>
          <img src="/photos/xorai.png" alt="Xorai" className="w-100" />
          </motion.div>
      </motion.div>
      <motion.p {...fade} className="max-w-xs font-serif text-lg italic text-ink/70">Tamul-pan on a xorai, as we welcome you in the Assamese way.</motion.p>
      <motion.div {...fade} className="mt-10 flex items-center gap-5 font-serif">
        <span className="text-6xl text-gamusa">{d.getDate()}</span>
        <span className="border-l border-muga pl-5 text-left text-xl leading-tight">{d.toLocaleString('en', { month: 'long' })}<br />{d.getFullYear()}</span>
      </motion.div>
      <motion.p {...fade} className="mt-2 text-sm text-ink/60">{w.city}</motion.p>
      <motion.div {...fade} className="mt-8"><CalendarButtons events={[main]} label="Add to calendar" file="wedding.ics" /></motion.div>
      <motion.div {...fade} className="mt-12 grid w-full grid-cols-4 gap-3">
        {Object.entries(c).map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-gamusa/40 bg-white/60 py-4">
            <div className="font-serif text-3xl tabular-nums">{String(v).padStart(2, '0')}</div>
            <div className="text-xs text-ink/60">{k}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

function Story() {
  return (
    <section className="relative mx-auto max-w-xl px-8 py-16 text-center">
      <Heading small="সাদৰ আমন্ত্ৰণ · You’re invited">Our story</Heading>
      <motion.p {...fade} className="font-serif text-xl leading-relaxed text-ink/80">Together with our families, we invite you to celebrate the wedding of {w.groom} & {w.bride}.</motion.p>
      <motion.p {...fade} className="mt-5 font-serif text-lg leading-relaxed text-ink/70">{w.story}</motion.p>
      <img src="/photos/zapi.png" alt="Japi" className="w-14 -rotate-6 mx-auto" />
      {w.photos.hero && <motion.div {...fade} className="mx-auto mt-8 w-[min(74vw,280px)] rounded-t-full border border-muga p-2"><Photo src={w.photos.hero} alt="The couple" className="aspect-3/4 w-full rounded-t-full" /></motion.div>}
      <div className="mt-10 grid grid-cols-3 items-start gap-3">
  {[
    "/photos/Ruhul.jpeg",
    "/photos/Ruhulashrifa.jpeg",
    "/photos/Ashrifa.jpeg",
  ].map((photo, i) => (
    <motion.div
      key={i}
      {...fade}
      transition={{
        ...fade.transition,
        delay: i * 0.15,
      }}
      className={i === 1 ? "mt-8" : ""}
    >
      <Photo
        src={photo}
        alt={`Our moment ${i + 1}`}
        className="aspect-3/4 w-full rounded-2xl border border-muga/50"
      />
    </motion.div>
  ))}
</div>
    </section>
  )
}

function Venues() {
  return (
    <section className="relative mx-auto max-w-3xl px-8 py-16">
      <Heading small="The wedding">Where we celebrate</Heading>
      <div className="grid gap-8 sm:grid-cols-2">
  {w.venues.map((v, i) => (
    <motion.article
      key={v.title}
      {...fade}
      className="overflow-hidden rounded-3xl border border-muga/60 bg-white/70 text-center"
    >
      <Photo
        src={[
          "/photos/wedb.png",
          "/photos/wedc.png",
        ][i]}
        alt={v.name}
        className="aspect-4/3 w-full"
      />

      <div className="p-6">
        <p className="font-serif text-lg italic text-gamusa">
          {v.title}
        </p>

        <h3 className="mt-1 font-serif text-2xl">{v.name}</h3>

        <p className="text-sm text-ink/60">
          {v.city} · {v.time}
        </p>

        <p className="mt-3 font-serif text-ink/70">{v.note}</p>

        <a
            href="https://www.google.com/maps?q=26.2779875,91.3004844"
            target="_blank"
            rel="noreferrer"
            className={`${btn} mt-5 border border-ink hover:bg-ink hover:text-pat`}
          >
            Open in Google Maps
          </a>
      </div>
    </motion.article>
  ))}
</div>
    </section>
  )
}

function Schedule() {
  const fmtD = s => new Date(s).toLocaleDateString('en', { day: 'numeric', month: 'short' })
  const fmtT = s => new Date(s).toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit' })
  return (
    <section className="relative bg-deep text-pat">
      <Gamusa white />
      <div className="mx-auto max-w-xl px-8 py-16">
        <Heading small="The schedule" light>Wedding celebrations</Heading>
        <div className="border-l border-muga/60 pl-8">
          {w.events.map(e => (
            <motion.div key={e.name} {...fade} className="relative pb-10 last:pb-0">
              <span className="absolute -left-9.25 top-2 h-2.5 w-2.5 rotate-45 bg-muga" />
              <p className="text-sm text-muga">{fmtD(e.start)}, {fmtT(e.start)}</p>
              <h3 className="font-serif text-2xl">{e.name}</h3>
              <p className="font-serif italic text-pat/75">{e.note}</p>
              <a href={googleUrl(e)} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-muga underline underline-offset-4">Add to Google Calendar</a>
            </motion.div>
          ))}
        </div>
        <motion.div {...fade} className="mt-12 text-center">
          <button onClick={() => downloadIcs(w.events, 'wedding-all-events.ics')} className={`${btn} bg-muga text-ink hover:bg-pat`}>Add all events (.ics)</button>
        </motion.div>
      </div>
      <Gamusa white />
    </section>
  )
}

function Gallery() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return
    const onKey = e => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <section className="relative mx-auto max-w-5xl px-8 py-20">
      <Heading small="Captured moments">Our gallery</Heading>
      <motion.p {...fade} className="mx-auto -mt-5 mb-12 max-w-md text-center font-serif text-lg italic text-ink/70">
        Every shared smile is a blessing; here is to a lifetime of growing, dreaming, and walking hand in hand.
      </motion.p>

      <div className="columns-2 gap-4 sm:columns-3 lg:columns-5">
        {galleryPhotos.map((item, i) => (
          <motion.button
            key={item.src}
            type="button"
            onClick={() => setSelected(item)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: (i % 5) * 0.08, ease: 'easeOut' }}
            className="group relative mb-4 block w-full cursor-pointer overflow-hidden rounded-2xl border border-muga/60 bg-white/75 p-1.5 shadow-sm transition-shadow hover:shadow-xl"
          >
            <div className="relative overflow-hidden rounded-xl">
              <Photo
                src={item.src}
                alt={item.alt}
                className={`w-full transition-transform duration-700 group-hover:scale-105 ${item.tall ? 'aspect-3/4' : 'aspect-square'}`}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-linear-to-t from-ink/80 via-ink/35 to-transparent p-3 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-serif text-sm italic text-pat">{item.caption}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-xl overflow-hidden rounded-3xl border border-muga/70 bg-pat p-3 shadow-2xl"
            >
              <img src={selected.src} alt={selected.alt} className="max-h-[75vh] w-full rounded-2xl object-contain" />
              <div className="flex items-center justify-between px-3 pb-1 pt-3">
                <p className="font-serif text-lg italic text-ink">{selected.caption}</p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-muga/70 px-4 py-1.5 text-xs uppercase tracking-wider text-ink transition-colors hover:bg-gamusa hover:text-pat"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative bg-tea pt-14 text-center text-pat">
      <Xorai className="mx-auto w-28" />
      <p className="mt-4 font-script text-6xl">{w.groom}<br></br> & <br></br>{w.bride}</p>
      <p className="mt-3 font-serif text-xl">{w.dateLabel}</p>
      <p className="text-sm text-pat/80">{w.city}</p>
      <p className="mt-8 font-asm text-lg text-muga">শুভ বিবাহ</p>
      <div className="gamusa mt-10" aria-hidden />
      <div className="fringe" aria-hidden />
      <p className="absolute bottom-3 right-4 text-xs text-pat/70">
      Designed & Developed with ❤️ by{" "}
      <a
        href="https://portfolio-xi-olive-bbivd044ds.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline underline-offset-2 hover:text-muga transition-colors"
      >
        Dewan Ariful
      </a>
    </p>
    </footer>
  )
}

/* ---------- App ---------- */
export default function App() {
  const [open, setOpen] = useState(false)
  const [showEnv, setShowEnv] = useState(true)
  const [playing, setPlaying] = useState(false)
  const handleOpen = async () => { setOpen(true); setPlaying(await music.play(w.musicUrl)); setTimeout(() => setShowEnv(false), 2000) }
  const toggle = async () => { if (playing) { music.pause(); setPlaying(false) } else setPlaying(await music.play(w.musicUrl)) }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{showEnv && <Envelope onOpen={handleOpen} />}</AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 1.1, ease: 'easeOut' }} className="text-ink">
          <Petals />
          <div className="gamusa-v fixed inset-y-0 left-0 z-30" aria-hidden /><div className="gamusa-v fixed inset-y-0 right-0 z-30" aria-hidden />
          <Nav playing={playing} toggle={toggle} />
          <main className="relative z-10">
            <Hero /><Gamusa white /><Story /><Venues /><Schedule /><Gallery /><Footer />
          </main>
        </motion.div>
      )}
    </MotionConfig>
  )
}