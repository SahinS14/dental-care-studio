import { Dialog } from '@base-ui/react/dialog'
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { phones, tel, sections, films } from './studio'

export function Spark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="currentColor" aria-hidden>
      <path d="M20 0C22.6 14 26 17.4 40 20 26 22.6 22.6 26 20 40 17.4 26 14 22.6 0 20 14 17.4 17.4 14 20 0Z" />
    </svg>
  )
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className} data-reveal>
      {children}
    </div>
  )
}
export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="label">
      <Spark />
      {children}
    </p>
  )
}

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="The Dental Care Studio, home">
      <span className="monogram">
        <img src="/images/logo.webp" alt="" />
      </span>
      <span>
        The Dental Care<small>Studio</small>
      </span>
    </a>
  )
}

function Links({ close }: { close?: () => void }) {
  return (
    <>
      {sections.map(({ title, id }) => (
        <a key={id} href={'#' + id} onClick={close}>
          {title}
        </a>
      ))}
    </>
  )
}

export function Header() {
  const [menu, setMenu] = useState(false)
  const [mode, setMode] = useState('top')
  useEffect(() => {
    const update = () => {
      setMode(window.scrollY > document.getElementById('home')!.offsetHeight - 80 ? 'paper' : 'top')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <>
      <header className={'header ' + mode}>
        <div className="read-progress" aria-hidden />
        <Logo />
        <nav aria-label="Main">
          <Links />
        </nav>
        <div className="right-nav">
          <Booking className="button compact">
            Book <span>an appointment</span>
            <ArrowUpRight size={18} />
          </Booking>
          <Dialog.Root open={menu} onOpenChange={setMenu}>
            <Dialog.Trigger className="menu-trigger circle" aria-label="Open menu">
              <Menu />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="backdrop" />
              <Dialog.Popup data-lenis-prevent="" className="mobile-menu">
                <Dialog.Title className="sr">Menu</Dialog.Title>
                <Dialog.Close className="close circle" aria-label="Close menu">
                  <X />
                </Dialog.Close>
                <div onClick={() => setMenu(false)}>
                  <Logo />
                </div>
                <nav aria-label="Mobile">
                  <Links close={() => setMenu(false)} />
                  <a href="#journal" className="menu-films" onClick={() => setMenu(false)}>
                    Studio films
                    <img src="/art/instruments.jpg" alt="" />
                  </a>
                </nav>
                <a href={tel(phones[0])} className="button">
                  <Phone size={17} />
                  {phones[0]}
                </a>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
    </>
  )
}

type Trigger = { children: ReactNode; className?: string }

function BookingPanel({ service }: { service?: string }) {
  const [date, setDate] = useState('')
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Kolkata' })
  const preferred = date
    ? new Date(date + 'T12:00:00').toLocaleDateString('en-IN', { dateStyle: 'long' })
    : ''
  const msg =
    'Hello, I’d like to book an appointment at The Dental Care Studio' +
    (service ? ' for ' + service.toLowerCase() : '') +
    (preferred ? ' on ' + preferred : '') +
    '. Could you please let me know which times are available?'
  return (
    <Dialog.Popup data-lenis-prevent="" className="dialog booking">
      <Dialog.Close className="circle close" aria-label="Close">
        <X />
      </Dialog.Close>
      <Label>The Dental Care Studio</Label>
      <Dialog.Title>
        Book a <em>visit.</em>
      </Dialog.Title>
      <Dialog.Description>
        Call the studio or send a request on WhatsApp. Our team will confirm your appointment directly.
      </Dialog.Description>
      <div className="call-list">
        {phones.map((phone) => (
          <a href={tel(phone)} key={phone}>
            <Phone size={18} />
            {phone}
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          window.open(
            'https://wa.me/' + phones[0].replace(/\D/g, '') + '?text=' + encodeURIComponent(msg),
            '_blank',
            'noopener,noreferrer',
          )
        }}
      >
        <label>
          Preferred date <span>(optional)</span>
          <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <button className="button" type="submit">
          <MessageCircle size={19} /> Request on WhatsApp <ArrowUpRight size={19} />
        </button>
      </form>
    </Dialog.Popup>
  )
}

export function Booking({ children, className = 'button', service }: Trigger & { service?: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className={className}>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="backdrop" />
        <BookingPanel service={service} />
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function Instagram() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.8"
      aria-hidden
    >
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" />
      <circle cx="12" cy="12" r="4.45" />
      <circle fill="currentColor" cx="17.45" cy="6.7" r="1.2" stroke="none" />
    </svg>
  )
}

export function Film({
  children,
  index,
  className,
  onChange,
}: Trigger & { index: number; onChange?: (open: boolean) => void }) {
  const film = films[index]
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        setOpen(value)
        if (value) setFailed(false)
        onChange?.(value)
      }}
    >
      <Dialog.Trigger className={className} aria-label={'Play ' + film.title}>
        {children}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="backdrop film-backdrop" />
        <Dialog.Popup data-lenis-prevent="" className={'dialog player ' + (index ? 'portrait' : '')}>
          <div className="film-heading">
            <Dialog.Title>{film.title}</Dialog.Title>
            <Dialog.Close className="circle" aria-label="Close film">
              <X />
            </Dialog.Close>
          </div>
          {failed ? (
            <p className="video-error">This film couldn’t load. Watch it on Instagram below.</p>
          ) : (
            <video
              src={'/films/' + film.id + '.mp4'}
              poster={'/images/' + film.id + '.jpg'}
              controls
              autoPlay
              playsInline
              aria-label={film.title}
              onError={() => setFailed(true)}
            />
          )}
          <a
            className="original"
            href={'https://www.instagram.com/reel/' + film.code + '/'}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram /> View original on Instagram <ArrowUpRight size={16} />
          </a>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
