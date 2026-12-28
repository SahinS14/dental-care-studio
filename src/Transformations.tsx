import { useState, type PointerEvent } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Booking, Label } from './ui'

const cases = [
  {
    title: 'Conservative restoration',
    treatment: 'A considered repair',
    before: '/art/filling-before.webp',
    after: '/art/filling-after.webp',
    alt: 'Illustrative close-up of a small tooth restoration',
  },
  {
    title: 'Single tooth replacement',
    treatment: 'Made to feel like you',
    before: '/art/single-before.webp',
    after: '/art/single-after.webp',
    alt: 'Illustrative close-up of a single tooth replacement',
  },
]

function Comparison({ item, index }: { item: (typeof cases)[number]; index: number }) {
  const [reveal, setReveal] = useState(50)
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.buttons !== 1 && event.pointerType !== 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    setReveal(Math.max(4, Math.min(96, ((event.clientX - bounds.left) / bounds.width) * 100)))
  }
  return (
    <article className="comparison-card">
      <div className="comparison-copy">
        <span>0{index + 1} / 02</span>
        <h3>{item.title}</h3>
        <p>{item.treatment}</p>
      </div>
      <div
        className="comparison"
        style={{ '--reveal': `${reveal}%` } as React.CSSProperties}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          move(event)
        }}
        onPointerMove={move}
      >
        <img className="comparison-before" src={item.before} alt={item.alt} loading="lazy" />
        <div className="comparison-after" aria-hidden>
          <img src={item.after} alt="" loading="lazy" />
        </div>
        <span className="comparison-tag before-tag">Before</span>
        <span className="comparison-tag after-tag">After</span>
        <input
          type="range"
          min="4"
          max="96"
          value={reveal}
          aria-label={`Compare before and after ${item.title.toLowerCase()}`}
          onChange={(event) => setReveal(Number(event.target.value))}
        />
        <span className="comparison-handle" aria-hidden>
          ↔
        </span>
      </div>
      <Booking service={item.title} className="comparison-link">
        Explore this treatment <ArrowUpRight size={17} />
      </Booking>
    </article>
  )
}

export function Transformations() {
  return (
    <section className="transformations" id="transformations">
      <div className="transformations-head">
        <div>
          <Label>Thoughtful changes, natural results</Label>
          <h2>
            See the <em>difference.</em>
          </h2>
        </div>
        <a href="#treatments" className="transformations-index">
          Explore our treatments <ArrowDown size={16} />
        </a>
      </div>
      <div className="comparison-grid">
        {cases.map((item, index) => (
          <Comparison key={item.title} item={item} index={index} />
        ))}
      </div>
      <p className="comparison-note">
        Illustrative imagery. Every smile and treatment plan is unique to the person.
      </p>
    </section>
  )
}
