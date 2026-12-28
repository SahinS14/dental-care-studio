import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Label } from './ui'
import './stories.css'

const frames = [
  { image: '/art/portrait-editorial.webp', alt: '', label: 'The smile' },
  {
    image: '/art/precision-tools.webp',
    alt: 'An illustrated dental mirror, explorers and handpiece on burgundy silk',
    label: 'The tools',
  },
  { image: '/art/at-work.jpg', alt: 'Dr. Akansha D. Tilokani at work in the studio', label: 'The care' },
]

function StoryImage({ frame }: { frame: (typeof frames)[number] }) {
  return (
    <figure className="story-frame">
      <img src={frame.image} alt={frame.alt} loading="lazy" />
      <figcaption>{frame.label}</figcaption>
    </figure>
  )
}

export function Philosophy() {
  return (
    <section className="philosophy" id="approach" aria-labelledby="approach-title">
      <div className="story-visual" aria-hidden="true">
        {frames.map((frame) => (
          <StoryImage key={frame.label} frame={frame} />
        ))}
      </div>
      <div className="story-chapters">
        <article className="story-chapter">
          <Label>Our approach</Label>
          <h2 id="approach-title">
            Keep what makes your smile <em>yours.</em>
          </h2>
          <p>
            Tell us what brought you in and what you’d like to preserve. We start there, whether you’re
            here about a single tooth or the shape of your smile.
          </p>
          <a className="story-link" href="#instruments">
            A closer look <ArrowDown size={17} />
          </a>
          <StoryImage frame={frames[0]} />
        </article>
        <article className="story-chapter" id="instruments">
          <Label>Dental instruments</Label>
          <h3>
            The tools behind <em>the detail.</em>
          </h3>
          <p>
            A small mirror lets us see the surfaces you can’t see yourself. Fine instruments help us
            examine each tooth and work precisely in tight spaces.
          </p>
          <StoryImage frame={frames[1]} />
        </article>
        <article className="story-chapter">
          <Label>Inside the studio</Label>
          <h3>
            Precision in <em>practice.</em>
          </h3>
          <p>
            Dr. Akansha D. Tilokani brings her endodontic training to each case, with a focus on
            preserving your natural tooth when possible.
          </p>
          <a className="story-link" href="#treatments">
            Explore treatments <ArrowUpRight size={17} />
          </a>
          <StoryImage frame={frames[2]} />
        </article>
      </div>
    </section>
  )
}

const reviewsUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(
    'The Dental Care Studio, Plot No. 8/5197, Tamarind Road, Sailashree Vihar, Bhubaneswar Odisha 751021',
  )

export function Testimonials() {
  return (
    <section className="testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <figure className="reviews-photo">
        <img src="/images/studio.jpg" alt="Inside The Dental Care Studio" loading="lazy" />
      </figure>
      <div className="reviews-content">
        <span className="reviews-quote" aria-hidden="true">
          “
        </span>
        <Label>Patient reviews</Label>
        <h2 id="testimonials-title">
          In their <em>own words.</em>
        </h2>
        <p>Find The Dental Care Studio on Google Maps to read or share an experience.</p>
        <a className="story-link" href={reviewsUrl} target="_blank" rel="noreferrer">
          Find reviews on Google Maps <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  )
}
