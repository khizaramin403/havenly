export const img = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

const P = {
  modern1: 'photo-1600596542815-ffad4c1539a9',
  modern2: 'photo-1600585154340-be6161a56a0c',
  villaPool: 'photo-1613490493576-7fde63acd811',
  interior1: 'photo-1600607687939-ce8a6c25118c',
  kitchen: 'photo-1600566753190-17f0baa2a6c3',
  house1: 'photo-1512917774080-9991f1c4c750',
  modern3: 'photo-1580587771525-78b9dba3b914',
  house2: 'photo-1564013799919-ab600027ffc6',
  house3: 'photo-1568605114967-8130f3a36994',
  house4: 'photo-1570129477492-45c003edd2be',
  apt1: 'photo-1502672260266-1c1ef2d93688',
  apt2: 'photo-1522708323590-d24dbb6b0267',
  modern4: 'photo-1600047509807-ba8f99d2cdde',
  living1: 'photo-1600210492486-724fe5c67fb0',
  living2: 'photo-1600573472550-8090b5e0745e',
  house5: 'photo-1605276374104-dee2a0ed3cd6',
  house6: 'photo-1599809275671-b5942cabc7a2',
  bedroom: 'photo-1616594039964-ae9021a400a0',
  living3: 'photo-1618221195710-dd6b41faaea6',
  interior2: 'photo-1586023492125-27b2c045efd7',
  cabin1: 'photo-1449844908441-8829872d2607',
  cabin2: 'photo-1510798831971-661eb04b3739',
  lake: 'photo-1475855581690-80accde3ae2b',
  bedroom2: 'photo-1505691938895-1758d7feb511',
  living4: 'photo-1493809842364-78817add7ffb',
  forest: 'photo-1416331108676-a22ccb276e35',
  interior3: 'photo-1505843513577-22bb7d21e455',
}
export const PHOTOS = P

export const TYPES = ['Villa', 'Cabin', 'Penthouse', 'Townhouse', 'Lake House', 'Apartment']
export const CITIES = [
  'Sintra, Portugal',
  'Ubud, Bali',
  'Lake Como, Italy',
  'Whistler, Canada',
  'Cape Town, South Africa',
  'Queenstown, New Zealand',
  'Big Sur, California',
  'Hakone, Japan',
]

const AMENITIES = [
  'Infinity pool',
  'Solar roof',
  'Private garden',
  'Rainwater harvesting',
  'Smart home',
  'Wine cellar',
  'Home office',
  'EV charging',
  'Outdoor kitchen',
  'Sauna',
  'Forest trail access',
  'Geothermal heating',
  'Floor-to-ceiling glass',
  'Fireplace',
  'Yoga deck',
  'Guest house',
]

const raw = [
  ['The Moss Pavilion', 'Sintra, Portugal', 'Villa', 'sale', 2450000, 5, 4, 4820, 2022, [P.modern1, P.living1, P.kitchen, P.bedroom], true, 'Carved into a hillside of cork oaks, this glass pavilion frames the Atlantic mist and keeps a quiet, cool interior all summer.'],
  ['Cedar Hollow Cabin', 'Whistler, Canada', 'Cabin', 'sale', 1180000, 3, 2, 2210, 2019, [P.cabin1, P.living4, P.interior3, P.bedroom2], true, 'A timber-framed cabin with a wraparound deck, wood-fired sauna and a fireplace big enough to read beside all winter.'],
  ['Terrace House Ubud', 'Ubud, Bali', 'Villa', 'rent', 6800, 4, 4, 3600, 2021, [P.villaPool, P.interior1, P.living2, P.bedroom], true, 'Open-air living above the rice terraces, with a plunge pool, bamboo pergolas and staff quarters.'],
  ['Lakeside Linea', 'Lake Como, Italy', 'Lake House', 'sale', 3900000, 6, 5, 6100, 2020, [P.lake, P.living3, P.kitchen, P.bedroom2], true, 'A slim stone-and-glass residence with a private boathouse and a garden that steps down to the water.'],
  ['Fynbos Residence', 'Cape Town, South Africa', 'Villa', 'sale', 1890000, 4, 4, 4100, 2023, [P.modern2, P.interior2, P.living1, P.bedroom], false, 'Low-slung villa wrapped in native fynbos gardens with mountain views, a heated pool and full solar independence.'],
  ['Kōyō Penthouse', 'Hakone, Japan', 'Penthouse', 'sale', 2150000, 3, 3, 2600, 2024, [P.apt1, P.living2, P.interior1, P.bedroom2], false, 'Top-floor residence with a private onsen terrace overlooking the maple forest and the peak of Fuji.'],
  ['Ridgeline Retreat', 'Queenstown, New Zealand', 'Villa', 'rent', 9200, 5, 5, 5200, 2021, [P.modern3, P.living4, P.kitchen, P.bedroom], true, 'Cantilevered over the Remarkables with a sculptural concrete hearth and an alpine spa.'],
  ['Coastal Fold House', 'Big Sur, California', 'Villa', 'sale', 5750000, 5, 6, 6900, 2022, [P.modern4, P.living3, P.interior3, P.bedroom2], false, 'A folded copper roof hovers over redwood and glass, a few steps from a private cove on the Pacific.'],
  ['Garden Row Townhouse', 'Lake Como, Italy', 'Townhouse', 'rent', 4200, 3, 2, 1900, 2018, [P.house2, P.living1, P.kitchen, P.bedroom], false, 'A restored townhouse with a lemon courtyard, vaulted ceilings and a rooftop loggia.'],
  ['Pinewood Studio Loft', 'Whistler, Canada', 'Apartment', 'rent', 3100, 1, 1, 980, 2020, [P.apt2, P.interior2, P.living2, P.bedroom2], false, 'A bright, ski-in loft with pine interiors, a gas fireplace and heated boot storage.'],
  ['The Olive Court', 'Sintra, Portugal', 'Townhouse', 'sale', 890000, 3, 3, 2050, 2017, [P.house3, P.living4, P.interior1, P.bedroom], false, 'Whitewashed townhouse around an olive-tree courtyard, two minutes from the old town.'],
  ['Canopy House', 'Ubud, Bali', 'Villa', 'sale', 1450000, 4, 3, 3300, 2022, [P.house5, P.living3, P.kitchen, P.bedroom2], false, 'Raised among jungle treetops, with a timber walkway, open bale pavilion and a river-view yoga deck.'],
  ['Stillwater Lodge', 'Queenstown, New Zealand', 'Lake House', 'sale', 2780000, 5, 4, 4500, 2019, [P.house6, P.interior3, P.living1, P.bedroom], false, 'A lakefront lodge in schist stone and cedar with private jetty and 40 acres of high-country land.'],
  ['Hillside Atelier', 'Cape Town, South Africa', 'Penthouse', 'rent', 5400, 2, 2, 1700, 2023, [P.house4, P.living2, P.interior2, P.bedroom2], false, 'An artist’s penthouse with north-facing studio light, a planted terrace and views over Table Bay.'],
  ['Redwood Glass Cabin', 'Big Sur, California', 'Cabin', 'sale', 1320000, 2, 2, 1450, 2021, [P.cabin2, P.interior1, P.living4, P.bedroom], false, 'A glass A-frame among the redwoods with skylights over the bed and a hot tub on the forest floor.'],
  ['Maple Court Residences', 'Hakone, Japan', 'Apartment', 'sale', 760000, 2, 1, 1100, 2020, [P.house1, P.interior2, P.kitchen, P.bedroom2], false, 'A calm apartment in a cedar-clad building, with a tatami room and a shared moss garden.'],
]

const agentFor = (i) => (i % 6) + 1

export const properties = raw.map(
  ([title, location, type, status, price, beds, baths, area, year, imgs, featured, description], i) => ({
    id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    title,
    location,
    city: location.split(',')[0],
    type,
    status,
    price,
    beds,
    baths,
    area,
    year,
    images: imgs,
    featured,
    description,
    amenities: AMENITIES.filter((_, j) => (j + i) % 3 !== 0).slice(0, 9),
    agentId: agentFor(i),
    eco: 60 + ((i * 7) % 38),
    lot: Math.round(area * (2.2 + (i % 4))),
    garage: (i % 3) + 1,
    listedDays: (i * 5) % 40 + 2,
  }),
)

export const formatPrice = (p, status) =>
  status === 'rent'
    ? `$${p.toLocaleString()}/mo`
    : p >= 1_000_000
      ? `$${(p / 1_000_000).toFixed(p % 1_000_000 === 0 ? 0 : 2)}M`
      : `$${(p / 1000).toFixed(0)}K`

export const getProperty = (id) => properties.find((p) => p.id === id)
