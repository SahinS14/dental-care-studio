import { ArrowUpRight, GraduationCap, ScanLine } from 'lucide-react'
import { Booking, Label } from './ui'
import './founder.css'

export function Founder() {
  return (
    <section className="founder" id="doctor" aria-labelledby="founder-name">
      <div className="founder-panel">
        <figure className="founder-portrait">
          <div className="founder-frame">
            <img
              src="/images/doctor-portrait.webp"
              alt="Dr. Akansha D. Tilokani wearing her white dental coat"
              width="1122"
              height="1402"
              loading="lazy"
            />
          </div>
          <figcaption>
            The Dental Care Studio <span>Bhubaneswar, Odisha</span>
          </figcaption>
        </figure>
      </div>
      <div className="founder-bio">
        <div className="founder-chapter">
          <Label>Founder &amp; lead specialist</Label>
          <h2 id="founder-name">
            Dr. Akansha <em>D. Tilokani</em>
          </h2>
          <p className="founder-intro">
            Dr. Tilokani founded The Dental Care Studio in Sailashree Vihar with a focus on preserving
            natural teeth. She brings specialist endodontic training to root canal treatment and complex
            cases, and also practises as a consulting endodontist in Bhubaneswar.
          </p>
        </div>
        <div className="founder-chapter founder-training">
          <Label>Specialist credentials</Label>
          <h3>
            Clinical care.
            <br />
            <em>Academic practice.</em>
          </h3>
          <dl className="founder-credentials">
            <div>
              <dt>
                <ScanLine size={22} strokeWidth={1.5} aria-hidden="true" />{' '}
                <span>Micro-endodontist &amp; root canal specialist</span>
              </dt>
              <dd>BDS, MDS in Conservative Dentistry and Endodontics</dd>
            </div>
            <div>
              <dt>
                <GraduationCap size={23} strokeWidth={1.5} aria-hidden="true" />{' '}
                <span>Senior Lecturer</span>
              </dt>
              <dd>Kalinga Institute of Dental Sciences, KIIT University, where she completed her MDS</dd>
            </div>
          </dl>

          <div className="founder-actions">
            <Booking>
              Book a consultation <ArrowUpRight size={18} />
            </Booking>
            <a className="story-link" href="#approach">
              See her at work <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
