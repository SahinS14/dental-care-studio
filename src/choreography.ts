import { useLayoutEffect, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
const careQuery =
  '(prefers-reduced-motion: no-preference) and (min-height: 680px) and (min-width: 310px)'
function mediaHook(query: string) {
  const rule = matchMedia(query)
  const subscribe = (notify: () => void) => {
    rule.addEventListener('change', notify)
    return () => rule.removeEventListener('change', notify)
  }
  return function useMatch() {
    return useSyncExternalStore(subscribe, () => rule.matches)
  }
}
export const useReducedMotion = mediaHook('(prefers-reduced-motion: reduce)')
export const usePinnedCare = mediaHook(careQuery)
const get = (selector: string) => document.querySelector<HTMLElement>(selector)!
const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector)

// Wheel smoothing only. Preserve touch inertia, browser history, anchor links,
// keyboard scrolling and Base UI's modal scroll lock.
function smoothWheel() {
  const wheel = new Lenis({
    lerp: 0.12,
    smoothWheel: true,
    syncTouch: false,
    prevent: (el) =>
      el.hasAttribute('data-lenis-prevent') || !!document.querySelector('[role="dialog"]'),
  })
  const tick = (t: number) => wheel.raf(t * 1000)
  gsap.ticker.add(tick)
  wheel.on('scroll', ScrollTrigger.update)
  return () => {
    gsap.ticker.remove(tick)
    wheel.destroy()
  }
}

function pointerDepth() {
  const stage = get('.hero')
  const layers = all('[data-depth]').map((el) => ({
    x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' }),
    y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3.out' }),
    depth: Number(el.dataset.depth),
  }))
  function move(event?: PointerEvent) {
    if (scrollY > innerHeight) return
    const x = event ? (event.clientX / innerWidth - 0.5) * 25 : 0
    const y = event ? (event.clientY / innerHeight - 0.5) * 23 : 0
    layers.forEach((layer) => {
      layer.x(x * layer.depth)
      layer.y(y * layer.depth)
    })
  }
  const reset = () => move()
  stage.addEventListener('pointermove', move)
  stage.addEventListener('pointerleave', reset)
  return () => {
    stage.removeEventListener('pointermove', move)
    stage.removeEventListener('pointerleave', reset)
  }
}

function footerPointer() {
  const footer = get('#contact')
  const flower = get('.floral')
  const x = gsap.quickTo(flower, 'x', { duration: 0.7, ease: 'power3.out' })
  const y = gsap.quickTo(flower, 'y', { duration: 0.7, ease: 'power3.out' })
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const bounds = footer.getBoundingClientRect()
    x(gsap.utils.clamp(-32, 32, ((event.clientX - bounds.left) / bounds.width - 0.5) * 64))
    y(gsap.utils.clamp(-24, 24, ((event.clientY - bounds.top) / bounds.height - 0.5) * 48))
  }
  const reset = () => {
    x(0)
    y(0)
  }
  footer.addEventListener('pointermove', move)
  footer.addEventListener('pointerleave', reset)
  return () => {
    footer.removeEventListener('pointermove', move)
    footer.removeEventListener('pointerleave', reset)
  }
}

function opening() {
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
  intro
    .from('.arrangement', { opacity: 0.4, rotation: -12, scale: 0.83, duration: 1.1 }, 0)
    .from('.bloom img', { scale: 0.65, rotation: -32, stagger: 0.09, duration: 1.45 }, 0.05)
    .from(
      '.dental .glyph',
      { opacity: 0.18, yPercent: 39, rotate: 7, duration: 0.69, stagger: -0.035 },
      0.04,
    )
    .from(
      '.artistry .glyph',
      { opacity: 0.18, yPercent: 39, rotate: -7, duration: 0.69, stagger: 0.035 },
      0.04,
    )
    .from('.intro p,.hero-base', { y: 18, opacity: 0, stagger: 0.065, duration: 0.75 }, 0.32)
    .from('.gleam svg', { scale: 0.9, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.55)

  const sculpture = get('.still-life')
  const film = get('.projection')
  const setInteractivity = (progress: number) => {
    sculpture.inert = progress > 0.25
    film.inert = progress < 0.62
  }
  setInteractivity(0)
  const drift = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
  drift
    .to('.molar img', { yPercent: -2, rotate: 2, duration: 3.6 }, 0)
    .to(
      '.petal img',
      {
        yPercent: (i) => (i % 2 === 0 ? 25 : -26),
        rotation: (i) => (i % 2 === 0 ? 14 : -21),
        stagger: 0.27,
        duration: 4.3,
      },
      0,
    )
    .to('.gleam', { opacity: 0.35, scale: 0.95, duration: 2.3 }, 0.4)
    .to('.bloom [data-depth] img', { yPercent: 2.8, duration: 5, immediateRender: false }, 0)
  // The film opens like an iris through the centre of the moving sculpture.
  const sequence = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      endTrigger: '#studio',
      end: 'top top',
      pin: '.stage',
      pinSpacing: false,
      scrub: 0.38,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onToggle: (self) => drift.paused(!self.isActive && self.progress > 0),
      onUpdate: (self) => setInteractivity(self.progress),
      onRefresh: (self) => setInteractivity(self.progress),
    },
  })
  sequence
    .to('.hero-base,.intro p', { opacity: 0, y: 28, stagger: 0.03, duration: 0.18 }, 0)
    .to('.dental', { xPercent: -114, rotation: -8, duration: 0.55 }, 0)
    .to('.artistry', { xPercent: 114, rotation: 8, duration: 0.55 }, 0)
    .to('.velvet', { scale: 1.6, rotation: -6, duration: 0.88 }, 0)
    .to('.molar', { rotation: 33, scale: 2.7, yPercent: 8, duration: 0.74 }, 0)
    .to('.rear', { xPercent: -145, yPercent: -140, rotation: -70, scale: 2.4, duration: 0.67 }, 0)
    .to('.fore', { xPercent: 184, yPercent: 123, rotation: 80, scale: 2.6, duration: 0.65 }, 0)
    .to(
      '.petal, .drop',
      {
        y: (i) => innerHeight * (i % 2 ? -0.95 : 0.93),
        rotation: 165,
        scale: 1.8,
        stagger: 0.012,
        duration: 0.57,
      },
      0,
    )
    .to('.gleam', { autoAlpha: 0, duration: 0.1 }, 0)
    .fromTo(
      film,
      { clipPath: 'circle(0% at 50% 50%)' },
      { clipPath: 'circle(72% at 50% 50%)', ease: 'power1.inOut', duration: 0.58 },
      0.17,
    )
    .from('.projection video', { scale: 1.35, duration: 0.78 }, 0.22)
    .from(
      '.film-end h2 span,.film-end h2 em',
      { yPercent: 75, opacity: 0, stagger: 0.05, duration: 0.26, ease: 'power2.out' },
      0.48,
    )
    .from(
      '.film-end .label,.full-play,.play-toggle',
      { y: 40, opacity: 0, stagger: 0.045, duration: 0.2 },
      0.59,
    )
  gsap.to('.film-end', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: { trigger: '#studio', start: 'top top', end: 'bottom top', scrub: true },
  })
  return () => {
    sculpture.inert = false
    film.inert = false
  }
}

function careSequence() {
  const panels = all('.chapter')
  const links = all('.treatment-heading a')
  const tab = get('.care-stage')
  let last = -1
  const update = (progress: number) => {
    const active = Math.round(progress * (panels.length - 1))
    if (active === last) return
    last = active
    panels.forEach((panel, i) => {
      panel.inert = i !== active
      links[i].setAttribute('aria-current', i === active ? 'step' : 'false')
    })
  }
  update(0)
  const track = gsap.timeline({
    scrollTrigger: {
      trigger: '.care',
      start: () => 'top ' + getComputedStyle(document.documentElement).getPropertyValue('--bar').trim(),
      end: () => '+=' + (get('.care').offsetHeight - tab.offsetHeight),
      pin: tab,
      scrub: 0.38,
      pinSpacing: false,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      // Restoring browser history may seek the timeline without firing its callbacks.
      onRefresh: (self) => update(self.progress),
      onUpdate: (self) => update(self.progress),
    },
    defaults: { ease: 'none' },
  })
  track.fromTo('.care-progress span', { scaleX: 0.25 }, { scaleX: 1, duration: panels.length - 1 }, 0)
  panels.forEach((panel, i) => {
    const photo = panel.querySelector('.panel-image')!
    const copy = panel.querySelector('.panel-info')!
    const text = panel.querySelectorAll('.chapter-copy > *')
    const pic = photo.querySelector('img')!
    if (i !== 0) {
      const start = i - 0.78
      track
        .fromTo(
          photo,
          { clipPath: 'inset(0% 0% 0% 100%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.56, ease: 'power2.inOut' },
          start,
        )
        .fromTo(
          pic,
          { xPercent: 22, scale: 1.38 },
          { xPercent: 0, scale: 1, duration: 0.78, ease: 'power2.out' },
          start,
        )
        .fromTo(
          copy,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.48, ease: 'power2.inOut' },
          start + 0.04,
        )
        .fromTo(
          text,
          { y: 65, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36, stagger: 0.035, ease: 'power2.out' },
          start + 0.21,
        )
    }
    if (i < panels.length - 1) {
      track
        .to(pic, { xPercent: -16, scale: 1.35, duration: 0.57 }, i + 0.21)
        .to(text, { y: -46, opacity: 0, duration: 0.29, stagger: 0.025 }, i + 0.24)
    }
  })
  return () => {
    panels.forEach((el) => (el.inert = false))
    links.forEach((el) => el.removeAttribute('aria-current'))
  }
}

function editorial() {
  const parallax = (trigger: string | HTMLElement) => ({
    trigger,
    start: 'top bottom',
    end: 'bottom top',
    scrub: 0.55,
  })
  gsap.from('.technology-heading > div', {
    y: 40,
    opacity: 0.45,
    stagger: 0.12,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.technology-heading', start: 'top 85%' },
  })
  all('.technology-image').forEach((frame) => {
    const image = frame.querySelector('img')
    gsap
      .timeline({ scrollTrigger: parallax(frame), defaults: { ease: 'none' } })
      .fromTo(
        frame,
        { clipPath: 'inset(8% 0% 8% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.46 },
        0,
      )
      .fromTo(image, { scale: 1.14, yPercent: -4 }, { scale: 1.14, yPercent: 4, duration: 1 }, 0)
  })
  gsap
    .timeline({ defaults: { ease: 'none' }, scrollTrigger: parallax('.founder') })
    .fromTo('.founder-frame img', { scale: 1.19, yPercent: -6 }, { scale: 1.19, yPercent: 6 }, 0)
    .fromTo('.founder-portrait', { y: 24 }, { y: -20 }, 0)

  for (const chapter of all('.founder-chapter')) {
    gsap.from(chapter.querySelectorAll(':scope > :not(dl), .founder-credentials > div'), {
      y: 38,
      opacity: 0.22,
      stagger: 0.09,
      duration: 0.55,
      ease: 'power2.out',
      scrollTrigger: { ...parallax(chapter), start: 'top 92%', end: 'top 42%' },
    })
  }
  const fan = gsap.timeline({
    scrollTrigger: { trigger: '.reels', start: 'top bottom', end: 'top 36%', scrub: 0.55 },
  })
  fan.from('.reel', {
    rotation: (i) => [10, -4, -10][i],
    xPercent: (i) => (innerWidth > 760 ? [86, 0, -86][i] : 0),
    yPercent: (i) => (i === 1 ? 10 : 21),
    stagger: 0.05,
    duration: 1,
    ease: 'power2.out',
  })
  gsap.fromTo(
    '.consultation-photo img',
    { yPercent: -6, scale: 1.15 },
    { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: parallax('.invitation') },
  )
  gsap.fromTo(
    '.floral img',
    { rotation: -24, yPercent: 18 },
    { rotation: 18, yPercent: -9, ease: 'none', scrollTrigger: parallax('footer') },
  )
  gsap.from('.footer-top .label, .footer-top h2 > :is(span, em), .footer-top .button', {
    y: 30,
    opacity: 0.35,
    stagger: 0.085,
    duration: 0.75,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.footer-top h2', start: 'top 88%', once: true },
  })
  for (const [index, column] of all('.details > *').entries()) {
    gsap.from(column, {
      y: 24,
      opacity: 0.45,
      delay: Math.min(index * 0.06, 0.18),
      duration: 0.65,
      ease: 'power3.out',
      scrollTrigger: { trigger: column, start: 'top 93%', once: true },
    })
  }
  gsap.fromTo(
    '.credits',
    { y: 16, opacity: 0.6 },
    {
      y: 0,
      opacity: 1,
      duration: 0.55,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.credits', start: 'top bottom', once: true },
    },
  )
  all('[data-reveal]').forEach((el) =>
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 95%' },
    }),
  )
  gsap.fromTo(
    '.read-progress',
    { scaleX: 0 },
    { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } },
  )
}

export function useChoreography() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const clear = opening()
      editorial()
      return clear
    })
    media.add(careQuery, careSequence)
    media.add('(prefers-reduced-motion: no-preference) and (hover:hover) and (pointer:fine)', () => {
      const stop = smoothWheel(),
        reset = pointerDepth(),
        resetFooter = footerPointer()
      return () => {
        reset()
        resetFooter()
        stop()
      }
    })
    const ready = () => ScrollTrigger.refresh()
    document.fonts.addEventListener('loadingdone', ready)
    window.addEventListener('load', ready)
    // A shared link can arrive before React creates its target or the pins are measured.
    const initialHash = location.hash
    let disposed = false
    if (initialHash) {
      requestAnimationFrame(async () => {
        await document.fonts.ready
        if (disposed || initialHash !== location.hash) return
        const target = document.getElementById(initialHash.slice(1))
        if (target) {
          ScrollTrigger.refresh()
          target.scrollIntoView({ behavior: 'instant' })
          ScrollTrigger.update()
        }
      })
    }
    return () => {
      disposed = true
      media.revert()
      document.fonts.removeEventListener('loadingdone', ready)
      window.removeEventListener('load', ready)
    }
  }, [])
}
