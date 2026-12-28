import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowUp, MapPin, Play, ArrowLeft, ArrowRight } from 'lucide-react'
import { useChoreography, useReducedMotion } from './choreography'
import { Treatments } from './Treatments'
import { Transformations } from './Transformations'
import { Header, Reveal, Booking, Film, Label, Spark, Instagram } from './ui'
import { Hero } from './Hero'
import { Technology, Testimonials } from './Stories'
import { phones, tel, films, directions, instagram } from './studio'
import 'lenis/dist/lenis.css'
import './style.css'
import './scenes.css'

function Founder() {
  return (
    <section className="founder" id="doctor">
      <div className="doctor-photo">
        <div className="founder-frame">
          <img
            src="/images/doctor.webp"
            alt="Dr. Akansha D. Tilokani, founder of The Dental Care Studio"
            loading="lazy"
          />
        </div>
        <img
          className="working"
          src="/art/at-work.jpg"
          alt="Dr. Tilokani at work in the studio"
          loading="lazy"
        />
        <div className="seal" aria-hidden>
          <svg viewBox="0 0 120 120">
            <path id="ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" fill="none" />
            <text>
              <textPath href="#ring" textLength="276">
                THE DENTAL CARE STUDIO　✦　BHUBANESWAR　✦　
              </textPath>
            </text>
          </svg>
          <Spark />
        </div>
      </div>
      <div className="founder-bio">
        <Label>Founder &amp; lead specialist</Label>
        <h2>
          Dr. Akansha
          <br />
          <em>D. Tilokani</em>
        </h2>
        <strong>BDS, MDS · Conservative Dentistry and Endodontics</strong>
        <p>
          Dr. Tilokani founded The Dental Care Studio in Sailashree Vihar. A micro-endodontist and root
          canal specialist, she has a particular interest in preserving natural teeth, including those
          with complex root canals.
        </p>
        <p>
          She completed her MDS at Kalinga Institute of Dental Sciences, KIIT University, where she
          serves as a Senior Lecturer. She also practises as a consulting endodontist in Bhubaneswar.
        </p>
        <Booking>
          Book a visit <ArrowUpRight size={19} />
        </Booking>
      </div>
    </section>
  )
}

function FilmCover({ id, placeholder }: { id: string; placeholder: boolean }) {
  const preview = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const poster = '/images/' + id + '.jpg'
  const pause = () => preview.current?.pause()
  function start() {
    const player = preview.current
    if (!player || document.querySelector('[role="dialog"]')) return
    player.currentTime = 0
    player.play().catch(() => {})
  }
  useEffect(() => {
    if (reduce || placeholder || !matchMedia('(pointer:coarse)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio > 0.7) start()
        else pause()
      },
      { threshold: 0.7 },
    )
    observer.observe(preview.current!)
    return () => observer.disconnect()
  }, [reduce, placeholder])
  return placeholder || reduce ? (
    <img className="cover" src={poster} alt="" loading="lazy" />
  ) : (
    <video
      ref={preview}
      className="cover"
      src={'/films/' + id + '.mp4'}
      playsInline
      muted
      preload="none"
      poster={poster}
      aria-hidden
      onTimeUpdate={(event) => {
        if (event.currentTarget.currentTime >= 4) pause()
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') start()
      }}
      onPointerLeave={pause}
      onClick={pause}
    />
  )
}
function Journal() {
  const [hasUnboxing, setHasUnboxing] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ start: true, end: false })
  const reduce = useReducedMotion()
  function move(direction: number) {
    const gallery = rail.current!
    const next =
      gallery.children[1].getBoundingClientRect().left - gallery.children[0].getBoundingClientRect().left
    gallery.scrollBy({ left: direction * next, behavior: reduce ? 'instant' : 'smooth' })
  }
  useEffect(() => {
    const controller = new AbortController()
    fetch('/films/unboxing.mp4', { method: 'HEAD', signal: controller.signal })
      .then((response) =>
        setHasUnboxing(
          response.ok && response.headers.get('content-type')?.startsWith('video/') === true,
        ),
      )
      .catch(() => {})
    return () => controller.abort()
  }, [])
  return (
    <section id="journal" className="journal">
      <Reveal className="journal-head">
        <div>
          <Label>Studio journal</Label>
          <h2>
            Behind the <em>scenes.</em>
          </h2>
        </div>
        <a className="text-link" href={instagram} rel="noreferrer" target="_blank">
          <Instagram />
          @the_dental_care_studio <ArrowUpRight size={17} />
        </a>
      </Reveal>
      <div
        className="reels"
        ref={rail}
        onScroll={({ currentTarget: el }) => {
          const start = el.scrollLeft < 2
          const end = el.clientWidth + el.scrollLeft >= el.scrollWidth - 2
          if (position.start !== start || position.end !== end) setPosition({ start, end })
        }}
      >
        {films.slice(1).map(({ id, time, title }, i) => {
          const placeholder = id === 'unboxing' && !hasUnboxing
          const cover = (
            <>
              <span className="reel-frame">
                <FilmCover id={id} placeholder={placeholder} />
                {placeholder ? (
                  <span className="coming">Coming soon</span>
                ) : (
                  <>
                    <span className="play-small">
                      <Play strokeWidth={0} fill="currentColor" />
                    </span>
                    <small>{time}</small>
                  </>
                )}
              </span>
              <span className="caption">
                {title}
                {!placeholder && <ArrowUpRight size={21} />}
              </span>
            </>
          )
          return (
            <div key={id} className="reel">
              {placeholder ? <div>{cover}</div> : <Film index={i + 1}>{cover}</Film>}
            </div>
          )
        })}
      </div>
      <div className="film-nav">
        <button
          className="circle"
          disabled={position.start}
          aria-label="Previous film"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={18} />
        </button>
        <button
          className="circle"
          disabled={position.end}
          aria-label="Next film"
          onClick={() => move(1)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  )
}

function Visit() {
  return (
    <footer id="contact">
      <div className="floral" aria-hidden>
        <img loading="lazy" src="/art/orchid.webp" alt="" />
      </div>
      <div className="invitation">
        <div className="consultation-photo" aria-hidden>
          <img src="/art/booking-consultation.webp" alt="" loading="lazy" />
        </div>
        <Reveal className="footer-top">
          <div>
            <Label>Visit the studio</Label>
            <h2>
              Let’s talk about
              <br />
              <em>your smile.</em>
            </h2>
          </div>
          <Booking>
            Book an appointment <ArrowUpRight size={20} />
          </Booking>
        </Reveal>
      </div>
      <div className="details">
        <a href="#home" className="footer-logo">
          <img
            src="/images/logo.webp"
            loading="lazy"
            alt="The Dental Care Studio by Dr. Akansha D. Tilokani, home"
          />
        </a>
        <div>
          <h3>Find us</h3>
          <address>
            Plot No. 8/5197, Tamarind Road,
            <br />
            near Westend Apartment, Sailashree Vihar,
            <br />
            Chandrasekharpur, Bhubaneswar,
            <br />
            Odisha 751021
          </address>
          <a href={directions} rel="noreferrer" target="_blank" className="text-link">
            <MapPin size={17} />
            Get directions
            <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="contacts">
          <h3>Contact</h3>
          {phones.map((n) => (
            <a key={n} href={tel(n)}>
              {n}
              <ArrowUpRight size={16} />
            </a>
          ))}
          <a href={instagram} rel="noreferrer" target="_blank" className="text-link">
            <Instagram />
            Instagram <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="quick">
          <h3>Explore</h3>
          <a href="#studio">The Studio</a>
          <a href="#treatments">Treatments</a>
          <a href="#doctor">Our Doctor</a>
          <a href="#journal">
            Studio films
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
      <div className="credits">
        © {new Date().getFullYear()} The Dental Care Studio{' '}
        <a href="#home">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  )
}

function App() {
  useChoreography()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Technology />
        <Treatments />
        <Transformations />
        <Founder />
        <Testimonials />
        <Journal />
      </main>
      <Visit />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
