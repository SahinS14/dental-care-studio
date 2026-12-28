export const phones = ['+91 93489 27879', '+91 89265 39927']
export const tel = (number: string) => 'tel:' + number.replaceAll(' ', '')
export const instagram = 'https://www.instagram.com/the_dental_care_studio/'
export const directions =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(
    'The Dental Care Studio, Plot No. 8/5197, Tamarind Road, near Westend Apartment, Sailashree Vihar, Chandrasekharpur, Bhubaneswar, Odisha 751021',
  )
export const sections = [
  { id: 'studio', title: 'The Studio' },
  { id: 'treatments', title: 'Treatments' },
  { id: 'doctor', title: 'Our Doctor' },
  { id: 'contact', title: 'Contact' },
]

export const treatments = [
  {
    title: 'Endodontics',
    art: 'endo',
    photo: 'service-endodontics',
    alt: 'Illustrative clinical scene of a dentist using magnifying loupes during treatment',
    copy: 'A cracked tooth, a sudden injury or a persistent ache. Dr. Tilokani specialises in looking closely at what’s happening inside the tooth and exploring ways to preserve it.',
    options: [
      'Root canal treatment (RCT)',
      'Complex root canal anatomy',
      'Cracked teeth and dental injuries',
    ],
  },
  {
    title: 'Cosmetic dentistry',
    art: 'cosmetic',
    photo: 'service-cosmetic',
    alt: 'A woman with a natural smile against a warm neutral backdrop',
    copy: 'We start with the things you already love about your smile. Then we talk through shade, shape and proportions, from a subtle change to a full smile makeover.',
    options: ['Smile design', 'Smile makeovers', 'Teeth whitening'],
  },
  {
    title: 'Restorative dentistry',
    art: 'restorative',
    photo: 'service-restorative',
    alt: 'A ceramic crown being fitted on a dental model',
    copy: 'Whether a tooth is damaged or missing, we consider how you bite, how you chew and how the restoration will sit alongside your natural teeth.',
    options: ['Dental implants', 'Crowns', 'Bridges'],
  },
  {
    title: 'General care',
    art: 'general',
    photo: 'service-general',
    alt: 'Illustrative scene of a routine dental check-up with a mouth mirror',
    copy: 'A regular visit is a chance to check in on your teeth and gums, ask questions and find a daily routine that works for you.',
    options: ['Routine dental check-ups', 'Scaling and polishing'],
  },
]

export const films = [
  { id: 'studio', title: 'Inside the studio', time: '00:22', code: 'DhcSkXxRSMP' },
  { id: 'opening', title: 'Opening our doors', time: '00:11', code: 'DhZ0e97REFI' },
  { id: 'transformation', title: 'Building the studio', time: '00:12', code: 'DhUjw2MMKee' },
  { id: 'unboxing', title: 'Unboxing with Dr. Akansha', time: '00:45', code: 'DhHpL5NxgA_' },
]
