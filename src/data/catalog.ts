export type CollectionSlug =
  | 'the-anthropology-collection'
  | 'riverbed-classics'
  | 'volcanic-noir'
  | 'desert-heritage'
  | 'alpine-granite'
  | 'haute-pierre'

export type Product = {
  slug: string
  name: string
  collection: string
  collectionSlug: CollectionSlug
  priceUsd: number | null
  origin: string
  age: string
  weight: string
  finish: string
  description: string
  certificate: string
  image: string
  imageAlt: string
  featured?: boolean
}

export type Collection = {
  slug: CollectionSlug
  name: string
  kicker: string
  summary: string
  image: string
}

export type Salon = {
  city: string
  address: string
  hours: string
  note: string
}

export const collections: Collection[] = [
  {
    slug: 'the-anthropology-collection',
    name: 'The Anthropology Collection',
    kicker: 'Yard, field, riverbank, trail',
    summary:
      'Ordinary fieldstones and cobbles, entered as cultural objects: yard stones, trailside cobbles, fallow-field rocks, and riverbank stones, each studied with the ceremony of a rare specimen.',
    image: '/images/rocks/caillou-de-jardin.jpg',
  },
  {
    slug: 'riverbed-classics',
    name: 'Riverbed Classics',
    kicker: 'Worn by water, finished by hand',
    summary:
      'Galets selected from slow rivers, each one measured, weighed, and presented as a singular object of repose.',
    image: '/images/rocks/galet-no-5.jpg',
  },
  {
    slug: 'volcanic-noir',
    name: 'Volcanic Noir',
    kicker: 'Fire, cooled into ceremony',
    summary:
      'Obsidian, volcanic glass, and night-dark stones with a lacquered presence worthy of a private cabinet.',
    image: '/images/rocks/obsidienne-noire.jpg',
  },
  {
    slug: 'desert-heritage',
    name: 'Desert Heritage',
    kicker: 'Heat, wind, and mineral bloom',
    summary:
      'Jasper, carnelian, and desert roses gathered from arid basins and finished for the collector’s table.',
    image: '/images/rocks/rose-des-sables.jpg',
  },
  {
    slug: 'alpine-granite',
    name: 'Alpine Granite',
    kicker: 'Massif, fracture, permanence',
    summary:
      'High-altitude stones with architectural grain, offered as objects of weight, silence, and endurance.',
    image: '/images/rocks/granit-alpin.jpg',
  },
  {
    slug: 'haute-pierre',
    name: 'Haute Pierre',
    kicker: 'Limited editions',
    summary:
      'The rarest pieces in the Maison: imperial colour, exceptional chatoyance, and editions closed by the atelier.',
    image: '/images/rocks/chrysoprase-imperiale.jpg',
  },
]

export const products: Product[] = [
  {
    slug: 'le-galet-no-5',
    name: 'Le Galet No. 5',
    collection: 'Riverbed Classics',
    collectionSlug: 'riverbed-classics',
    priceUsd: 14200,
    origin: 'Dordogne, France',
    age: 'Approximately 180 million years',
    weight: '412 g',
    finish: 'River-polished, untreated',
    description:
      'A grey river stone whose porous face still remembers the water that shaped it. Le Galet No. 5 is presented as an object of repose: cool to the hand, exact in proportion, and finished only by the river and by time.',
    certificate:
      'Accompanied by a numbered certificate of authenticity, signed in the Paris atelier and entered in the Maison register.',
    image: '/images/rocks/galet-no-5.jpg',
    imageAlt: 'Grey porous river stone on a soft studio ground',
    featured: true,
  },
  {
    slug: 'le-galet-detude',
    name: "Le Galet d'Étude",
    collection: 'Riverbed Classics',
    collectionSlug: 'riverbed-classics',
    priceUsd: 2400,
    origin: 'Loire Valley, France',
    age: 'Approximately 90 million years',
    weight: '186 g',
    finish: 'Natural matte',
    description:
      'The Maison’s most discreet river stone, intended for the first acquisition. Porous, quiet, and perfectly unresolved, it is the study piece from which every later galet is judged.',
    certificate:
      'Issued with a certificate of authenticity and a note of hand-selection by the Master Geologist.',
    image: '/images/rocks/galet-detude.jpg',
    imageAlt: 'Porous pale stone resting on a light grey studio surface',
  },
  {
    slug: 'obsidienne-noire-12',
    name: "L'Obsidienne Noire No. 12",
    collection: 'Volcanic Noir',
    collectionSlug: 'volcanic-noir',
    priceUsd: 38500,
    origin: 'Lipari, Italy',
    age: 'Approximately 8,000 years',
    weight: '274 g',
    finish: 'Hand-buffed mirror',
    description:
      'Volcanic glass brought to a dark, liquid polish. No. 12 holds light the way a lacquered cabinet holds a room: briefly, and with ceremony.',
    certificate:
      'Numbered certificate of authenticity. Hand-selected by our Master Geologist for depth of tone and unbroken surface.',
    image: '/images/rocks/obsidienne-noire.jpg',
    imageAlt: 'Polished black volcanic glass stone on white',
    featured: true,
  },
  {
    slug: 'la-larme-volcanique-2',
    name: 'La Larme Volcanique No. 2',
    collection: 'Volcanic Noir',
    collectionSlug: 'volcanic-noir',
    priceUsd: 12400,
    origin: 'Oregon High Desert, United States',
    age: 'Approximately 5 million years',
    weight: '41 g',
    finish: 'Natural vitreous',
    description:
      'A small volcanic tear, dense and almost weightless in the palm. Offered for those who prefer a jewel-like specimen to a monumental one.',
    certificate:
      'Certificate of authenticity with origin, mass, and atelier registration.',
    image: '/images/rocks/larme-volcanique.jpg',
    imageAlt: 'Small glossy black volcanic stone on a pale surface',
  },
  {
    slug: 'le-caillou-de-jardin-4',
    name: 'Le Caillou de Jardin No.\u00A04',
    collection: 'The Anthropology Collection',
    collectionSlug: 'the-anthropology-collection',
    priceUsd: 24800,
    origin: 'Suburban Yard Embankment, New Jersey',
    age: 'Approximately 180 million years',
    weight: '8.4 lbs (3.81 kg)',
    finish: 'Natural unwashed yard stone',
    description:
      'A gray-brown yard stone, unwashed and unimproved. No. 4 is offered as a study in the ordinary: the same fieldstone a gardener would set aside, registered here as a cultural object of exact weight and silence.',
    certificate:
      'Certificate of authenticity and a specimen passport describing surface, origin, and atelier number.',
    image: '/images/rocks/caillou-de-jardin.jpg',
    imageAlt: 'Ordinary gray-brown yard fieldstone on a clean white ground',
    featured: true,
  },
  {
    slug: 'le-galet-de-sentier-17',
    name: 'Le Galet de Sentier No.\u00A017',
    collection: 'The Anthropology Collection',
    collectionSlug: 'the-anthropology-collection',
    priceUsd: 32000,
    origin: 'Trailside Verge, Massif Central, France',
    age: 'Approximately 300 million years',
    weight: '10.2 lbs (4.63 kg)',
    finish: 'Weathered trailside cobble',
    description:
      'A plain gray cobble taken from the side of a trail. No. 17 carries the dust of passage and the gravity of an object no one would stop to name, until the Maison did.',
    certificate:
      'Numbered certificate of authenticity, signed in the Paris atelier.',
    image: '/images/rocks/galet-de-sentier.jpg',
    imageAlt: 'Plain gray trailside cobble photographed on a warm studio ground',
  },
  {
    slug: 'la-pierre-de-friche-3',
    name: 'La Pierre de Friche No.\u00A03',
    collection: 'The Anthropology Collection',
    collectionSlug: 'the-anthropology-collection',
    priceUsd: 18500,
    origin: 'Fallow Field, Oxfordshire, United Kingdom',
    age: 'Approximately 200 million years',
    weight: '11.7 lbs (5.31 kg)',
    finish: 'Raw fieldstone surface',
    description:
      'A brown fieldstone from fallow ground, rough, uncut, and entirely itself. No. 3 is presented without polish, as a monument to the stones that wait in every field.',
    certificate:
      'Certificate of authenticity with hand-selection note from the Master Geologist.',
    image: '/images/rocks/pierre-de-friche.jpg',
    imageAlt: 'Rough brown fieldstone on a warm studio ground',
  },
  {
    slug: 'le-bloc-de-rive-9',
    name: 'Le Bloc de Rive No.\u00A09',
    collection: 'The Anthropology Collection',
    collectionSlug: 'the-anthropology-collection',
    priceUsd: 28900,
    origin: 'Riverbank Gravel Bar, Pennsylvania',
    age: 'Approximately 90 million years',
    weight: '9.6 lbs (4.35 kg)',
    finish: 'Riverbank cobble, unpolished',
    description:
      'A brown riverbank cobble, worn only by water. No. 9 is the Anthropology Collection\'s study of the stone one finds at the edge of a stream and, ordinarily, leaves there.',
    certificate:
      'Certificate of authenticity and Maison registration number.',
    image: '/images/rocks/bloc-de-rive.jpg',
    imageAlt: 'Plain brown riverbank cobble on a clean white ground',
  },
  {
    slug: 'jaspe-rouge-antique',
    name: 'Le Jaspe Rouge Antique',
    collection: 'Desert Heritage',
    collectionSlug: 'desert-heritage',
    priceUsd: 6800,
    origin: 'Rajasthan, India',
    age: 'Approximately 200 million years',
    weight: '154 g',
    finish: 'High polish',
    description:
      'A saturated red jasper with the gravity of lacquer and the warmth of fired earth. Presented as a desert heirloom for the writing table.',
    certificate:
      'Certificate of authenticity and Maison registration number.',
    image: '/images/rocks/jaspe-rouge.jpg',
    imageAlt: 'Polished red jasper stone on white',
  },
  {
    slug: 'cornaline-flamboyante',
    name: 'La Cornaline Flamboyante',
    collection: 'Desert Heritage',
    collectionSlug: 'desert-heritage',
    priceUsd: 15300,
    origin: 'Madagascar',
    age: 'Approximately 60 million years',
    weight: '88 g',
    finish: 'Banded polish',
    description:
      'Carnelian with flame-like banding, finished to a honeyed gloss. The piece is chosen for the way its bands travel, never repeating.',
    certificate:
      'Numbered certificate of authenticity. Hand-selected by our Master Geologist.',
    image: '/images/rocks/cornaline-flamboyante.jpg',
    imageAlt: 'Banded orange carnelian stone on a pale ground',
    featured: true,
  },
  {
    slug: 'rose-des-sables-1',
    name: 'La Rose des Sables No. 1',
    collection: 'Desert Heritage',
    collectionSlug: 'desert-heritage',
    priceUsd: 28500,
    origin: 'Grand Erg Oriental, Algeria',
    age: 'Approximately 10,000 years',
    weight: '221 g',
    finish: 'Untouched crystalline',
    description:
      'A desert rose whose petals formed in evaporating brine. No. 1 is left crystalline and uncut, a sculpture completed by the Sahara itself.',
    certificate:
      'Certificate of authenticity with crystalline condition report.',
    image: '/images/rocks/rose-des-sables.jpg',
    imageAlt: 'Sandy desert rose crystal cluster on white',
  },
  {
    slug: 'howlite-marbree-9',
    name: 'La Howlite Marbrée No. 9',
    collection: 'Alpine Granite',
    collectionSlug: 'alpine-granite',
    priceUsd: 8900,
    origin: 'Tick Canyon, California',
    age: 'Approximately 20 million years',
    weight: '167 g',
    finish: 'Soft polish',
    description:
      'White howlite veined like winter marble. No. 9 is the alpine study in quiet contrast: pale ground, dark drawing, exact calm.',
    certificate:
      'Certificate of authenticity and atelier registration.',
    image: '/images/rocks/howlite-marbree.jpg',
    imageAlt: 'White marbled howlite stone on a warm neutral ground',
  },
  {
    slug: 'granit-alpin-14',
    name: 'Le Granit Alpin No. 14',
    collection: 'Alpine Granite',
    collectionSlug: 'alpine-granite',
    priceUsd: null,
    origin: 'Mont Blanc massif, France',
    age: 'Approximately 300 million years',
    weight: '1.84 kg',
    finish: 'Split face, museum mount',
    description:
      'A monumental alpine granite, offered only through private consultation. The grain reads like architecture: feldspar, mica, and a silence that belongs in a salon, not a vitrine of small things.',
    certificate:
      'Certificate of authenticity prepared upon acquisition. Viewing by appointment in Paris or New York.',
    image: '/images/rocks/granit-alpin.jpg',
    imageAlt: 'Coarse alpine granite specimen on a dark studio ground',
    featured: true,
  },
  {
    slug: 'chrysoprase-imperiale',
    name: 'La Chrysoprase Impériale',
    collection: 'Haute Pierre',
    collectionSlug: 'haute-pierre',
    priceUsd: 185000,
    origin: 'Marlborough, Queensland',
    age: 'Approximately 30 million years',
    weight: '112 g',
    finish: 'Imperial polish',
    description:
      'The Maison’s rarest green: chrysoprase of imperial saturation, its dark matrix drawn like a private map. Closed as a limited edition, and reserved for the cabinet that already holds everything else.',
    certificate:
      'Limited-edition certificate of authenticity, numbered and sealed by the Paris atelier.',
    image: '/images/rocks/chrysoprase-imperiale.jpg',
    imageAlt: 'Polished green chrysoprase stone with dark matrix veining',
    featured: true,
  },
  {
    slug: 'oeil-de-tigre-solaire',
    name: "L'Œil de Tigre Solaire",
    collection: 'Haute Pierre',
    collectionSlug: 'haute-pierre',
    priceUsd: 46000,
    origin: 'Northern Cape, South Africa',
    age: 'Approximately 2 billion years',
    weight: '203 g',
    finish: 'Chatoyant polish',
    description:
      'Tiger’s eye with a solar band that travels as the stone is turned. Two billion years of silica, finished for the hand that understands movement.',
    certificate:
      'Numbered certificate of authenticity. Hand-selected by our Master Geologist for chatoyance.',
    image: '/images/rocks/oeil-de-tigre.jpg',
    imageAlt: 'Polished golden tiger eye stone with chatoyant bands',
  },
]

export const salons: Salon[] = [
  {
    city: 'Paris',
    address: '14 Rue de la Pierre Fine, 75001',
    hours: 'Tuesday–Saturday, 11:00–19:00',
    note: 'The founding salon and private viewing rooms.',
  },
  {
    city: 'Milan',
    address: 'Via della Pietra 8, 20121',
    hours: 'Tuesday–Saturday, 11:00–19:00',
    note: 'A quiet apartment salon above the Quadrilatero.',
  },
  {
    city: 'New York',
    address: '18 East 64th Street, New York, NY',
    hours: 'Wednesday–Sunday, 11:00–18:00',
    note: 'By appointment, with a cabinet of Haute Pierre.',
  },
  {
    city: 'Tokyo',
    address: '3-12-8 Minami-Aoyama, Minato-ku',
    hours: 'Wednesday–Monday, 12:00–19:00',
    note: 'A tea-room presentation of riverbed classics.',
  },
  {
    city: 'Salt Lake City',
    address: '88 South Main Street, Salt Lake City, UT',
    hours: 'Thursday–Saturday, 12:00–18:00',
    note: 'The western salon, devoted to desert heritage.',
  },
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug)
}

export function productsInCollection(slug: string) {
  return products.filter((product) => product.collectionSlug === slug)
}
