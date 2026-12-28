import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, MapPin, Pause, Play } from 'lucide-react'
import { useReducedMotion } from './choreography'
import { Film, Spark } from './ui'

// Foreground and background are deliberately separate. The pointer, entrance
// and scroll motions each own a wrapper so they can run at the same time.
function Sculpture() {
  return (
    <div className="sculpture" aria-hidden>
      <div className="arrangement">
        <div className="bloom rear">
          <div data-depth="-0.55">
            <img src="/art/orchid.webp" alt="" />
          </div>
        </div>
        <div className="molar">
          <div data-depth="0.8">
            <img fetchPriority="high" src="/art/enamel.webp" alt="" />
          </div>
        </div>
        <div className="bloom fore">
          <div data-depth="1.45">
            <img src="/art/orchid.webp" alt="" />
          </div>
        </div>
        <div className="gleam">
          <Spark />
          <Spark />
        </div>
      </div>
      {[1, 2, 3, 4, 5].map((n) => (
        <div className={'petal p' + n} key={n}>
          <div data-depth={(n % 2 === 0 ? -1 : 1) * n * 0.56}>
            <img alt="" src="/art/petal.webp" />
          </div>
        </div>
      ))}
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className={'drop d' + n}>
          <span data-depth={n * 0.55} />
        </div>
      ))}
    </div>
  )
}

function Word({ text }: { text: string }) {
  return (
    <>
      {[...text].map((char, i) => (
        <span key={i} className="glyph">
          {char}
        </span>
      ))}
    </>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  const [open, setOpen] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const media = video.current!
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting))
    observer.observe(document.getElementById('studio')!)
    return () => {
      observer.disconnect()
      media.pause()
    }
  }, [])
  useEffect(() => {
    const player = video.current!
    if (playing && !paused && !open && !reduce) {
      player.play().catch((e) => {
        if (e.name !== 'AbortError') setPaused(true)
      })
    } else player.pause()
  }, [playing, paused, open, reduce])
  return (
    <section id="home" className="hero" aria-label="The Dental Care Studio">
      <div className="stage">
        <div className="still-life">
          <div className="velvet" />
          <Sculpture />
          <div className="intro">
            <h1 aria-label="Dental Artistry">
              <span className="word dental" aria-hidden>
                <Word text="Dental" />
              </span>{' '}
              <em className="word artistry" aria-hidden>
                <Word text="Artistry" />
              </em>
            </h1>
            <p>
              Specialist dentistry by <a href="#doctor">Dr. Akansha D. Tilokani</a>
            </p>
          </div>
          <div className="hero-base">
            <a className="place" href="#contact">
              <MapPin size={19} strokeWidth={1.5} />
              <span>Bhubaneswar, Odisha</span>
            </a>
            <a className="scroll-link" aria-label="Scroll to explore" href="#studio">
              <span className="orbit">
                <ArrowDown size={18} />
              </span>
              <span>Scroll to explore</span>
            </a>
            <Film className="teaser" index={0} onChange={setOpen}>
              <span className="teaser-text">
                Studio film<small>00:22</small>
              </span>
              <span className="film-thumb">
                <img src="/images/studio.jpg" alt="" />
                <Play fill="currentColor" strokeWidth={0} />
              </span>
            </Film>
          </div>
        </div>
        <div className="projection">
          <video
            ref={video}
            poster="/images/studio.jpg"
            src="/films/studio.mp4"
            loop
            muted
            playsInline
            preload="none"
            aria-hidden
          />
          <div className="film-end">
            <div>
              <p className="label">
                <Spark />
                The Dental Care Studio
              </p>
              <h2>
                <span>Inside the</span> <em>studio.</em>
              </h2>
              <Film index={0} className="full-play" onChange={setOpen}>
                <span className="circle">
                  <Play size={19} strokeWidth={0} fill="currentColor" />
                </span>{' '}
                Watch full film &nbsp; / &nbsp; 00:22
              </Film>
            </div>
            <button
              className="circle play-toggle"
              aria-label={paused ? 'Play background film' : 'Pause background film'}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
          </div>
        </div>
      </div>
      <div id="studio" className="studio-anchor" />
    </section>
  )
}

export function Philosophy() {
  return (
    <section className="philosophy" aria-label="Our approach">
      <div className="gallery-type" aria-hidden>
        <div className="print small">
          <img src="/images/cosmetic.webp" loading="lazy" alt="" />
        </div>
        <div className="print tall">
          <img src="/images/smile.webp" loading="lazy" alt="" />
        </div>
        <div className="print closeup">
          <img src="/images/general.webp" loading="lazy" alt="" />
        </div>
        <div className="print gauze">
          <img src="/images/endo.webp" loading="lazy" alt="" />
        </div>
      </div>
      <div className="ethos">
        <Spark />
        <h2>
          <span>Keep what makes</span>{' '}
          <span>
            your smile <em>yours.</em>
          </span>
        </h2>
        <p>
          From saving a natural tooth to refining the shape of a smile, we begin with what you want to
          keep.
        </p>
        <a href="#treatments" className="text-link">
          Explore treatments <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  )
}
