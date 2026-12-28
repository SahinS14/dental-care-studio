import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { Film, Label } from './ui'
import './stories.css'

export function Technology() {
  return (
    <section className="technology" id="approach" aria-labelledby="technology-title">
      <header className="technology-heading">
        <div>
          <Label>Latest technology</Label>
          <h2 id="technology-title">
            A closer look.
            <br /> <em>More precise care.</em>
          </h2>
        </div>
        <div className="technology-intro">
          <p>
            See how Dr. Akansha D. Tilokani uses magnification, focused light and fine instruments to
            work in the small spaces inside a tooth.
          </p>
          <a className="story-link" href="#endo">
            Explore root canal care <ArrowUpRight size={17} />
          </a>
        </div>
      </header>

      <div className="technology-gallery" id="instruments">
        <figure className="technology-feature">
          <div className="technology-image">
            <img
              src="/art/at-work.jpg"
              alt="Dr. Akansha D. Tilokani performing treatment with magnifying loupes"
              loading="lazy"
            />
          </div>
          <figcaption>
            <div>
              <h3>In the treatment room</h3>
              <p>Dr. Akansha D. Tilokani, micro-endodontist</p>
            </div>
            <Film index={0} className="technology-play">
              <Play size={16} fill="currentColor" /> Watch the studio film
            </Film>
          </figcaption>
        </figure>

        <article className="technology-tool">
          <div className="technology-image">
            <img src="/art/instruments.jpg" alt="Dental handpieces at the studio" loading="lazy" />
          </div>
          <div className="technology-tool-copy">
            <h3>Dental handpieces</h3>
            <p>Different tips let the dentist work on a small area of tooth or polish a restoration.</p>
          </div>
        </article>

        <article className="technology-tool">
          <div className="technology-image">
            <img
              src="/art/precision-tools.webp"
              alt="Illustration of a dental mirror and fine exam instruments"
              loading="lazy"
            />
          </div>
          <div className="technology-tool-copy">
            <h3>Mirrors and fine instruments</h3>
            <p>Angled mirrors help us see behind and between teeth, where a direct view is limited.</p>
          </div>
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
