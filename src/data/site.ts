import mediaManifest from './mediaManifest.json'

export const brand = {
  name: 'Dreamydecors and hampers',
  shortName: 'Dreamydecors',
  tagline: 'Petal & Jade celebrations — soft balloon artistry for Singapore',
  themeName: 'Petal & Jade',
  whatsapp: '+6581500921',
  whatsappDisplay: '+65 8150 0921',
  location: 'Singapore',
}

export const waLink = (message?: string) => {
  const text = encodeURIComponent(
    message ??
      'Hi Dreamydecors! I would like to enquire about a balloon setup / hamper.',
  )
  return `https://wa.me/${brand.whatsapp.replace('+', '')}?text=${text}`
}

export type GalleryItem = {
  id: string
  src: string
  thumb: string
  title: string
  occasion: string
  kind: 'setup' | 'hamper' | 'detail'
}

/** Curated labels for converted gallery photos */
const imageMeta: Record<
  string,
  { title: string; occasion: string; kind: GalleryItem['kind'] }
> = {
  'img-1979': {
    title: 'Pastel bunny first birthday setup',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-1981': {
    title: 'Kids birthday balloon styling',
    occasion: 'birthday',
    kind: 'setup',
  },
  'bliss-by-jyothi': {
    title: 'Sheer lights birthday backdrop',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-6035': {
    title: 'Fabulous forty organic balloon arch',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-6641': {
    title: "Valentine's bubble balloon hamper",
    occasion: 'valentine',
    kind: 'hamper',
  },
  'a76ef204-fed3-4617-891b-184ce3e2e9d1': {
    title: "Father's Day balloon hamper collection",
    occasion: 'fathers-day',
    kind: 'hamper',
  },
  '2653d0c8-c975-42d6-8445-0c513addad13': {
    title: 'Celebration balloon display',
    occasion: 'birthday',
    kind: 'setup',
  },
  '3a96efc5-f5e2-43d8-b60f-ff38dcc39c81': {
    title: 'Styled party moment',
    occasion: 'birthday',
    kind: 'detail',
  },
  'e19e758f-97cd-4b91-ad97-102118c235bb': {
    title: 'Custom balloon styling',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-3707': {
    title: 'Studio balloon creation',
    occasion: 'birthday',
    kind: 'detail',
  },
  'img-4024': {
    title: 'Event balloon installation',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-4224': {
    title: 'Statement balloon backdrop',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-4380': {
    title: 'Party styling detail',
    occasion: 'birthday',
    kind: 'detail',
  },
  'img-5236': {
    title: 'Full room balloon décor',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-5883': {
    title: 'Premium balloon arrangement',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-7057': {
    title: 'Hamper & balloon gift set',
    occasion: 'gifting',
    kind: 'hamper',
  },
  'img-7246': {
    title: 'Custom celebration setup',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-7429': {
    title: 'Balloon artistry showcase',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-7445': {
    title: 'Dreamy party backdrop',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-7469': {
    title: 'Styled balloon moment',
    occasion: 'birthday',
    kind: 'detail',
  },
  'img-7658': {
    title: 'Elegant balloon décor',
    occasion: 'wedding',
    kind: 'setup',
  },
  'img-7811': {
    title: 'Balloon bouquet styling',
    occasion: 'gifting',
    kind: 'hamper',
  },
  'img-7980': {
    title: 'Party installation detail',
    occasion: 'birthday',
    kind: 'detail',
  },
  'img-7999': {
    title: 'Festive balloon styling',
    occasion: 'birthday',
    kind: 'setup',
  },
  'img-8024': {
    title: 'Celebration hamper moment',
    occasion: 'gifting',
    kind: 'hamper',
  },
  'img-8312': {
    title: 'Signature balloon setup',
    occasion: 'birthday',
    kind: 'setup',
  },
}

export const galleryItems: GalleryItem[] = mediaManifest.images.map((img) => {
  const meta = imageMeta[img.id]
  return {
    id: img.id,
    src: img.src,
    thumb: img.thumb,
    title: meta?.title ?? 'Dreamydecors creation',
    occasion: meta?.occasion ?? 'birthday',
    kind: meta?.kind ?? 'setup',
  }
})

export const videoItems = mediaManifest.videos.map((v, index) => ({
  id: v.id,
  src: v.src,
  title: [
    'Setup process sample',
    'Balloon styling sample',
    'Celebration highlight reel',
    'Hamper & décor sample',
  ][index] ?? v.title,
  blurb: 'Sample video from a real Dreamydecors creation.',
}))

export const occasions = [
  {
    id: 'birthday',
    name: 'Birthday',
    blurb: 'First birthdays to fabulous forties — arches, neon & name boxes.',
  },
  {
    id: 'valentine',
    name: "Valentine's",
    blurb: 'Bubble balloons, roses and chocolate hampers made to gush.',
  },
  {
    id: 'fathers-day',
    name: "Father's Day",
    blurb: 'Blue, black & gold balloon hampers with personal touches.',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    blurb: 'Elegant balloon styling for proposals, receptions and bridal events.',
  },
  {
    id: 'gifting',
    name: 'Gifting',
    blurb: 'Thoughtful balloon hampers for surprise deliveries islandwide.',
  },
  {
    id: 'baby',
    name: 'Baby & shower',
    blurb: 'Soft pastels, welcome setups and keepsake balloon gifts.',
  },
]

export const services = [
  {
    id: 'balloon-setups',
    name: 'Balloon setups & backdrops',
    priceFrom: 180,
    summary:
      'Organic arches, neon signs, name boxes and full party backdrops styled to your theme.',
    image: '/media/images/img-1979.jpg',
  },
  {
    id: 'balloon-hampers',
    name: 'Balloon hampers & gifts',
    priceFrom: 68,
    summary:
      'Bubble balloon hampers with florals, chocolates and custom messages for any occasion.',
    image: '/media/images/img-6641.jpg',
  },
  {
    id: 'personalised',
    name: 'Personalised styling',
    priceFrom: 88,
    summary:
      'Custom lettering, colour palettes and keepsake details designed around your celebration.',
    image: '/media/images/bliss-by-jyothi.jpg',
  },
  {
    id: 'event-packages',
    name: 'Event décor packages',
    priceFrom: 280,
    summary:
      'Coordinated pedestals, florals, balloons and signage for birthdays and milestone parties.',
    image: '/media/images/img-6035.jpg',
  },
]

export const catalog = [
  {
    id: 'pastel-first-birthday',
    slug: 'pastel-first-birthday-setup',
    name: 'Pastel First Birthday Setup',
    price: 320,
    image: '/media/images/img-1979.jpg',
    category: 'setups',
    description:
      'Pastel rainbow balloon frame, themed backdrop, number balloon and personalised name boxes.',
  },
  {
    id: 'organic-milestone-arch',
    slug: 'organic-milestone-arch',
    name: 'Organic Milestone Balloon Arch',
    price: 280,
    image: '/media/images/img-6035.jpg',
    category: 'setups',
    description:
      'Organic balloon garland with florals, neon birthday signage and styled pedestals.',
  },
  {
    id: 'sheer-lights-backdrop',
    slug: 'sheer-lights-birthday-backdrop',
    name: 'Sheer Lights Birthday Backdrop',
    price: 350,
    image: '/media/images/bliss-by-jyothi.jpg',
    category: 'setups',
    description:
      'Soft sheer curtains, warm lights, balloon garland, neon sign and name letter boxes.',
  },
  {
    id: 'valentine-bubble-hamper',
    slug: 'valentine-bubble-hamper',
    name: "Valentine's Bubble Balloon Hamper",
    price: 88,
    image: '/media/images/img-6641.jpg',
    category: 'hampers',
    description:
      'Clear bubble balloon with mini balloons, roses, Ferrero chocolates and custom message.',
  },
  {
    id: 'fathers-day-hamper',
    slug: 'fathers-day-balloon-hamper',
    name: "Father's Day Balloon Hamper",
    price: 98,
    image: '/media/images/a76ef204-fed3-4617-891b-184ce3e2e9d1.jpg',
    category: 'hampers',
    description:
      'Blue, black and gold balloon hamper styling with florals and chocolates.',
  },
  {
    id: 'celebration-hamper',
    slug: 'celebration-balloon-hamper',
    name: 'Celebration Balloon Hamper',
    price: 78,
    image: '/media/images/img-7811.jpg',
    category: 'hampers',
    description:
      'Gift-ready balloon hamper perfect for birthdays, thank-yous and surprise drops.',
  },
]

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Sample Videos', to: '/videos' },
  { label: 'Occasions', to: '/occasions' },
  { label: 'Services', to: '/services' },
  { label: 'Catalog', to: '/catalog' },
  { label: 'About', to: '/about' },
  { label: 'Book', to: '/book' },
]

export function formatPrice(value: number) {
  return `From $${value.toFixed(0)}`
}

export function getCatalogItem(slug: string) {
  return catalog.find((item) => item.slug === slug)
}
