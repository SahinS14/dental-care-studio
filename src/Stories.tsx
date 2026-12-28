import { useState } from 'react'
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

const reviewTopics = [
  {
    name: 'First visits',
    image: '/images/studio.jpg',
    text: 'Bring your questions and tell us what you’d like help with. We’ll talk through the next steps with you.',
  },
  {
    name: 'Root canal care',
    image: '/art/at-work.jpg',
    text: 'Speak with our endodontist about your tooth, what treatment involves and what to expect afterward.',
  },
  {
    name: 'Smile design',
    image: '/art/portrait-editorial.webp',
    text: 'Talk through the changes you have in mind, from shade to shape, and the features you want to keep.',
  },
  {
    name: 'Restorative care',
    image: '/art/glass.webp',
    text: 'Discuss options for a damaged or missing tooth and how a restoration may fit alongside your natural teeth.',
  },
]

export function Testimonials() {
  const [paused, setPaused] = useState(false)
  return (
    <section className="testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <header className="reviews-heading">
        <div>
          <Label>Patient reviews</Label>
          <h2 id="testimonials-title">
            In their <em>own words.</em>
          </h2>
        </div>
        <a className="story-link" href={reviewsUrl} target="_blank" rel="noreferrer">
          Find reviews on Google Maps <ArrowUpRight size={17} />
        </a>
      </header>
      <div className="reviews-window" data-paused={paused}>
        <div className="reviews-track">
          {[false, true].map((duplicate) => (
            <div className="reviews-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {reviewTopics.map((topic) => (
                <article className="reviews-card" key={topic.name}>
                  <div className="reviews-person">
                    <img src={topic.image} alt="" width="58" height="58" loading="lazy" />
                    <h3>{topic.name}</h3>
                  </div>
                  <div className="reviews-message">
                    <span>What to expect</span>
                    <p>{topic.text}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="reviews-actions">
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? 'Resume scrolling' : 'Pause scrolling'}
        </button>
      </div>
    </section>
  )
}
