import { ArrowUpRight, ArrowDown, ArrowUp } from 'lucide-react'
import { Booking, Spark } from './ui'
import { treatments } from './studio'

import { usePinnedCare } from './choreography'

export function Treatments() {
  const pinned = usePinnedCare()
  return (
    <section className="care" id="treatments" aria-label="Treatments">
      <div className="care-stage">
        <div className="treatment-heading">
          <h2>
            <Spark /> Treatments
          </h2>
          <nav aria-label="Jump to treatment">
            {treatments.map(({ art, title }, i) => (
              <a key={art} href={'#' + art}>
                <small>0{i + 1}</small>
                {title.split(' ')[0]}
              </a>
            ))}
          </nav>
        </div>
        <div className="chapters">
          {treatments.map(({ title, art, copy, options, photo, alt }, index) => {
            const [word, second] = title.split(' ')
            return (
              <article
                className={'chapter chapter-' + index}
                key={art}
                data-art={art}
                id={pinned ? undefined : art}
                aria-label={title}
              >
                <div className="panel-image">
                  <img src={'/art/' + photo + '.webp'} alt={alt} loading="lazy" />
                </div>
                <div className="panel-info">
                  <div className="chapter-copy">
                    <div className="folio">
                      <span>0{index + 1}</span>
                      <i />
                      04
                    </div>
                    <h3>
                      {word}
                      {second && (
                        <>
                          {' '}
                          <em>{second}</em>
                        </>
                      )}
                    </h3>
                    <p>{copy}</p>
                    <ul>
                      {options.map((option) => (
                        <li key={option}>
                          <Spark />
                          {option}
                        </li>
                      ))}
                    </ul>
                    <Booking service={title} className="text-link">
                      Book a consultation <ArrowUpRight size={18} />
                    </Booking>
                  </div>
                  <div className="chapter-links">
                    {index > 0 && (
                      <a href={'#' + treatments[index - 1].art} aria-label="Previous treatment">
                        <ArrowUp size={17} />
                      </a>
                    )}
                    <a
                      href={'#' + (treatments[index + 1]?.art ?? 'doctor')}
                      aria-label={index === 3 ? 'Meet the doctor' : 'Next treatment'}
                    >
                      <ArrowDown size={17} />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <div className="care-progress">
          <span />
        </div>
      </div>
      {pinned &&
        treatments.map(({ art }, i) => (
          <span key={art} id={art} className={'marker marker-' + i} aria-hidden />
        ))}
    </section>
  )
}
