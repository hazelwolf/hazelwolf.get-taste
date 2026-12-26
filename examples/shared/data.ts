import type {
  Destination,
  DestinationCategory,
  FilterState,
  Region,
  Trip,
  UserProfile,
} from './types';

export const REGIONS: Array<Region | 'All'> = ['All', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];
export const CATEGORIES: Array<DestinationCategory | 'All'> = [
  'All',
  'Mountains',
  'Coast',
  'Culture',
  'Adventure',
  'City',
];

const GALLERY_POOL = [
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80',
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'zermatt',
    name: 'Zermatt',
    country: 'Switzerland',
    region: 'Europe',
    category: 'Mountains',
    tagline: 'Car-free alpine village framed by the Matterhorn',
    description:
      'Wake to crisp glacial air, ride the Gornergrat cog railway past pine ridges, and trace high-altitude trails overlooking the Matterhorn.',
    rating: 4.9,
    reviewCount: 412,
    pricePerNight: 340,
    bestSeason: 'Jun – Sep / Dec – Mar',
    recommendedDays: 4,
    coordinates: '46.0207° N, 7.7491° E',
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[0],
      GALLERY_POOL[1],
    ],
    highlights: ['Gornergrat Sunrise Train', 'Five Lakes Trail (5-Seenweg)', 'Matterhorn Glacier Paradise', 'Car-free Bahnhofstrasse'],
    reviews: [
      { id: 'r1', author: 'Maya Lin', initials: 'ML', date: 'Oct 2026', rating: 5, comment: 'Riffelsee at 6:30 AM was completely still — best reflection shot of the trip.' },
      { id: 'r2', author: 'Jonas Weber', initials: 'JW', date: 'Aug 2026', rating: 5, comment: 'Rail connections from Zurich are effortless and the mountain huts serve great rösti.' },
      { id: 'r3', author: 'Elena Brooks', initials: 'EB', date: 'Jul 2026', rating: 4.5, comment: 'Pricey lodging in peak summer, so book early near Winkelmatten for quieter views.' },
    ],
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    category: 'Culture',
    tagline: 'Cedar temples, lantern alleys, and quiet moss gardens',
    description:
      'Step between centuries-old machiya townhouses in Gion, misty bamboo groves at dawn, and serene temple tea rooms overlooking autumn maples.',
    rating: 4.9,
    reviewCount: 684,
    pricePerNight: 245,
    bestSeason: 'Mar – May / Oct – Nov',
    recommendedDays: 5,
    coordinates: '35.0116° N, 135.7681° E',
    heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[2],
      GALLERY_POOL[1],
    ],
    highlights: ['Fushimi Inari Dawn Walk', 'Arashiyama Bamboo Grove', 'Kiyomizu-dera Sunset', 'Nishiki Market Tasting'],
    reviews: [
      { id: 'r4', author: 'Kenji Sato', initials: 'KS', date: 'Nov 2026', rating: 5, comment: 'Walk the Philosopher’s Path at sunrise to beat every tour bus by two hours.' },
      { id: 'r5', author: 'Claire Moreau', initials: 'CM', date: 'Oct 2026', rating: 5, comment: 'Our ryokan stay near Higashiyama felt timeless and deeply calming.' },
      { id: 'r6', author: 'David Park', initials: 'DP', date: 'Apr 2026', rating: 4.5, comment: 'Pack light shoes — easily averaged 20k steps a day between shrines and cafes.' },
    ],
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast',
    country: 'Italy',
    region: 'Europe',
    category: 'Coast',
    tagline: 'Lemon groves cascading down cliffs to Tyrrhenian coves',
    description:
      'Drift between pastel cliffside towns by ferry, hike the Path of the Gods above Positano, and linger over long seaside lunches.',
    rating: 4.8,
    reviewCount: 529,
    pricePerNight: 310,
    bestSeason: 'May – Jun / Sep – Oct',
    recommendedDays: 4,
    coordinates: '40.6333° N, 14.6029° E',
    heroImage: 'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[2],
      GALLERY_POOL[1],
    ],
    highlights: ['Path of the Gods Trail', 'Ravello Villa Cimbrone', 'Ferry Hopping to Capri', 'Lemon Farm Tasting'],
    reviews: [
      { id: 'r7', author: 'Sofia Conti', initials: 'SC', date: 'Sep 2026', rating: 5, comment: 'Skip driving the coastal road — ferries are faster and far more scenic.' },
      { id: 'r8', author: 'Liam Grant', initials: 'LG', date: 'Jun 2026', rating: 4.5, comment: 'Ravello feels worlds calmer than Positano during midday.' },
      { id: 'r9', author: 'Nora Hayes', initials: 'NH', date: 'May 2026', rating: 5, comment: 'Fresh lemon pasta and cliffside sunsets never get old.' },
    ],
  },
  {
    id: 'patagonia',
    name: 'Patagonia',
    country: 'Chile',
    region: 'Americas',
    category: 'Adventure',
    tagline: 'Granite spires, turquoise glacial lakes, and roaring wind',
    description:
      'Explore Torres del Paine’s iconic granite towers, trek across windswept steppe, and watch icebergs drift along Grey Glacier.',
    rating: 4.9,
    reviewCount: 298,
    pricePerNight: 275,
    bestSeason: 'Nov – Mar',
    recommendedDays: 6,
    coordinates: '50.9423° S, 73.4068° W',
    heroImage: 'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[0],
      GALLERY_POOL[1],
    ],
    highlights: ['Base Las Torres Hike', 'Grey Glacier Boat Crossing', 'French Valley Lookout', 'Wildlife Spotting'],
    reviews: [
      { id: 'r10', author: 'Mateo Silva', initials: 'MS', date: 'Dec 2026', rating: 5, comment: 'Four seasons in one afternoon — layers and windproof shells are essential.' },
      { id: 'r11', author: 'Hannah Cole', initials: 'HC', date: 'Feb 2026', rating: 5, comment: 'Condors circling above the towers made every uphill switchback worth it.' },
      { id: 'r12', author: 'Samir Patel', initials: 'SP', date: 'Jan 2026', rating: 4.7, comment: 'Book refugios six months ahead for the W-Trek loop.' },
    ],
  },
  {
    id: 'reykjavik',
    name: 'Reykjavik & South Coast',
    country: 'Iceland',
    region: 'Europe',
    category: 'Adventure',
    tagline: 'Black-sand beaches, geothermal lagoons, and northern light',
    description:
      'Pair Nordic cafe culture in Reykjavik with thundering waterfalls, basalt sea stacks, and mineral-rich hot springs along the Ring Road.',
    rating: 4.8,
    reviewCount: 471,
    pricePerNight: 295,
    bestSeason: 'Jun – Aug / Sep – Mar',
    recommendedDays: 5,
    coordinates: '64.1466° N, 21.9426° W',
    heroImage: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[1],
      GALLERY_POOL[0],
    ],
    highlights: ['Skógafoss & Seljalandsfoss', 'Sky Lagoon Soak', 'Reynisfjara Black Beach', 'Jökulsárlón Glacier Lagoon'],
    reviews: [
      { id: 'r13', author: 'Astrid Lind', initials: 'AL', date: 'Sep 2026', rating: 5, comment: 'Caught strong aurora right outside Vik after a crisp sunny drive.' },
      { id: 'r14', author: 'Noah Kim', initials: 'NK', date: 'Jul 2026', rating: 4.8, comment: 'Midnight sun lets you visit waterfalls completely empty around 11 PM.' },
      { id: 'r15', author: 'Tessa Reed', initials: 'TR', date: 'Jun 2026', rating: 4.7, comment: 'Bakery stops in Reykjavik are surprisingly unforgettable.' },
    ],
  },
  {
    id: 'marrakech',
    name: 'Marrakech',
    country: 'Morocco',
    region: 'Africa',
    category: 'Culture',
    tagline: 'Terracotta courtyards, cedar souks, and Atlas vistas',
    description:
      'Lose track of time inside tiled riad gardens, explore spice-scented laneways, and take golden-hour tea overlooking the Koutoubia minaret.',
    rating: 4.7,
    reviewCount: 382,
    pricePerNight: 165,
    bestSeason: 'Mar – May / Oct – Nov',
    recommendedDays: 4,
    coordinates: '31.6295° N, 7.9811° W',
    heroImage: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[2],
      GALLERY_POOL[1],
    ],
    highlights: ['Ben Youssef Madrasa', 'Jardin Majorelle', 'Rooftop Mint Tea', 'Agafay Desert Sunset'],
    reviews: [
      { id: 'r16', author: 'Amira Benali', initials: 'AB', date: 'Oct 2026', rating: 5, comment: 'A quiet riad inside the medina gives you the best contrast to the lively souks.' },
      { id: 'r17', author: 'Owen Hart', initials: 'OH', date: 'Apr 2026', rating: 4.5, comment: 'Hire a local guide for your first morning to orient yourself effortlessly.' },
      { id: 'r18', author: 'Priya Nair', initials: 'PN', date: 'Mar 2026', rating: 4.7, comment: 'The light inside Ben Youssef around 9 AM is pure architectural magic.' },
    ],
  },
  {
    id: 'banff',
    name: 'Banff',
    country: 'Canada',
    region: 'Americas',
    category: 'Mountains',
    tagline: 'Emerald glacial lakes framed by jagged Rockies peaks',
    description:
      'Paddle mirror-calm Moraine Lake, drive the Icefields Parkway through sweeping pine valleys, and unwind in mountain lodges.',
    rating: 4.9,
    reviewCount: 540,
    pricePerNight: 260,
    bestSeason: 'Jun – Sep / Jan – Mar',
    recommendedDays: 5,
    coordinates: '51.1784° N, 115.5708° W',
    heroImage: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[0],
      GALLERY_POOL[1],
    ],
    highlights: ['Moraine Lake Shuttle', 'Icefields Parkway Drive', 'Johnston Canyon Walk', 'Lake Louise Canoeing'],
    reviews: [
      { id: 'r19', author: 'Lucas Roy', initials: 'LR', date: 'Aug 2026', rating: 5, comment: 'The Icefields Parkway is easily the most scenic drive in North America.' },
      { id: 'r20', author: 'Rachel Cho', initials: 'RC', date: 'Jul 2026', rating: 4.9, comment: 'Reserve the Parks Canada shuttle early for hassle-free sunrise access.' },
      { id: 'r21', author: 'Ben Foster', initials: 'BF', date: 'Sep 2026', rating: 4.8, comment: 'Golden larch season in late September is unreal.' },
    ],
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    category: 'Coast',
    tagline: 'Whitewashed caldera cliffs above deep Aegean blue',
    description:
      'Stroll caldera ridges linking Fira to Oia, sample volcanic-soil Assyrtiko wines, and swim in secluded coves off catamaran charters.',
    rating: 4.7,
    reviewCount: 615,
    pricePerNight: 330,
    bestSeason: 'May – Jun / Sep – Oct',
    recommendedDays: 3,
    coordinates: '36.3932° N, 25.4615° E',
    heroImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[2],
      GALLERY_POOL[1],
    ],
    highlights: ['Fira to Oia Caldera Walk', 'Sunset Catamaran Sail', 'Pyrgos Village Views', 'Volcanic Winery Flight'],
    reviews: [
      { id: 'r22', author: 'Chloe Adams', initials: 'CA', date: 'Sep 2026', rating: 4.8, comment: 'Staying in Imerovigli gave us quiet sunsets with zero crowds.' },
      { id: 'r23', author: 'Theo Vance', initials: 'TV', date: 'Jun 2026', rating: 4.6, comment: 'The morning hike along the caldera edge stays cool and scenic.' },
      { id: 'r24', author: 'Hana Novak', initials: 'HN', date: 'May 2026', rating: 4.8, comment: 'Book a late afternoon wine tasting facing the cliffs.' },
    ],
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Europe',
    category: 'City',
    tagline: 'Tiled hillsides, golden trams, and Atlantic light',
    description:
      'Ride Tram 28 past azulejo facades, linger at panoramic miradouros over the Tagus river, and explore coastal palaces in Sintra.',
    rating: 4.8,
    reviewCount: 492,
    pricePerNight: 185,
    bestSeason: 'Apr – Jun / Sep – Oct',
    recommendedDays: 4,
    coordinates: '38.7223° N, 9.1393° W',
    heroImage: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[2],
      GALLERY_POOL[1],
    ],
    highlights: ['Alfama Miradouros', 'Belém Pastéis & Tower', 'Sintra Day Trip', 'LX Factory Design Shops'],
    reviews: [
      { id: 'r25', author: 'Inês Costa', initials: 'IC', date: 'Oct 2026', rating: 5, comment: 'Every neighborhood feels like a postcard, especially near Príncipe Real.' },
      { id: 'r26', author: 'Mark Ellis', initials: 'ME', date: 'May 2026', rating: 4.7, comment: 'Comfortable walking shoes are a must on those polished cobblestones.' },
      { id: 'r27', author: 'Grace Liu', initials: 'GL', date: 'Sep 2026', rating: 4.8, comment: 'Fado dinner in Alfama followed by a riverfront walk was magical.' },
    ],
  },
  {
    id: 'queenstown',
    name: 'Queenstown',
    country: 'New Zealand',
    region: 'Oceania',
    category: 'Adventure',
    tagline: 'Remarkables peaks mirrored over Lake Wakatipu',
    description:
      'Base yourself between alpine lakes and Central Otago vineyards, with Milford Sound day flights and sweeping lakeside trails.',
    rating: 4.9,
    reviewCount: 318,
    pricePerNight: 270,
    bestSeason: 'Nov – Apr / Jul – Sep',
    recommendedDays: 5,
    coordinates: '45.0312° S, 168.6626° E',
    heroImage: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[1],
      GALLERY_POOL[0],
    ],
    highlights: ['Milford Sound Cruise', 'Ben Lomond Summit', 'Arrowtown Autumn Walk', 'TSS Earnslaw Steamer'],
    reviews: [
      { id: 'r28', author: 'Jack Miller', initials: 'JM', date: 'Feb 2026', rating: 5, comment: 'The drive up Glenorchy Road alone justifies flying south.' },
      { id: 'r29', author: 'Zoe Tan', initials: 'ZT', date: 'Jan 2026', rating: 4.9, comment: 'Great coffee roasters in town and unreal mountain views from every bench.' },
      { id: 'r30', author: 'Ryan Bell', initials: 'RB', date: 'Nov 2026', rating: 4.8, comment: 'Balanced our adrenaline days with a calm afternoon in Arrowtown.' },
    ],
  },
  {
    id: 'dolomites',
    name: 'Dolomites',
    country: 'Italy',
    region: 'Europe',
    category: 'Mountains',
    tagline: 'Pale limestone spires glowing pink at dusk',
    description:
      'Trace scenic high passes linking Seceda, Lago di Braies, and Alpe di Siusi with rifugio espresso stops along the ridge.',
    rating: 4.9,
    reviewCount: 356,
    pricePerNight: 290,
    bestSeason: 'Jun – Oct',
    recommendedDays: 5,
    coordinates: '46.4102° N, 11.8440° E',
    heroImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[0],
      GALLERY_POOL[1],
    ],
    highlights: ['Seceda Ridgeline Cable Car', 'Tre Cime Loop', 'Alpe di Siusi Sunset', 'Lago di Braies Morning'],
    reviews: [
      { id: 'r31', author: 'Marco Ferri', initials: 'MF', date: 'Sep 2026', rating: 5, comment: 'Enrosadira alpenglow on the Pale Mountains feels unreal every single evening.' },
      { id: 'r32', author: 'Eva Braun', initials: 'EV', date: 'Jul 2026', rating: 5, comment: 'Rifugio food easily rivals city bistros — try the speck dumplings.' },
      { id: 'r33', author: 'Leo Park', initials: 'LP', date: 'Aug 2026', rating: 4.8, comment: 'Stay in Ortisei for effortless gondola access without long mountain drives.' },
    ],
  },
  {
    id: 'bali',
    name: 'Ubud, Bali',
    country: 'Indonesia',
    region: 'Asia',
    category: 'Culture',
    tagline: 'Emerald rice terraces, jungle villas, and craft studios',
    description:
      'Slow down among sculpted Tegallalang terraces, morning temple ceremonies, wood-fired plant kitchens, and serene infinity pools.',
    rating: 4.6,
    reviewCount: 448,
    pricePerNight: 135,
    bestSeason: 'Apr – Oct',
    recommendedDays: 4,
    coordinates: '8.5069° S, 115.2625° E',
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
      GALLERY_POOL[2],
      GALLERY_POOL[1],
    ],
    highlights: ['Campuhan Ridge Walk', 'Tegallalang Terraces', 'Tirta Empul Water Temple', 'Local Craft Markets'],
    reviews: [
      { id: 'r34', author: 'Sienna Ross', initials: 'SR', date: 'Sep 2026', rating: 4.8, comment: 'Best value luxury villas anywhere, especially north of central Ubud.' },
      { id: 'r35', author: 'Arjun Mehta', initials: 'AM', date: 'Jul 2026', rating: 4.5, comment: 'Start walks by 7 AM while mist still hangs over the jungle canopy.' },
      { id: 'r36', author: 'Mia Chen', initials: 'MC', date: 'May 2026', rating: 4.6, comment: 'Incredible cafe culture and calm creative energy everywhere.' },
    ],
  },
];

export const HERO_DESTINATION_IDS = ['zermatt', 'kyoto', 'amalfi', 'dolomites'];

export const INITIAL_TRIPS: Trip[] = [
  {
    id: 'trip-alpine-rail',
    title: 'Swiss Alps & Dolomites Rail',
    destinationId: 'zermatt',
    destinationLabel: 'Zermatt & Dolomites',
    coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
    startDate: '2027-06-14',
    endDate: '2027-06-18',
    travelers: 2,
    budget: 4200,
    status: 'upcoming',
    notes: 'Scenic rail passes booked. Pack lightweight rain shells and mirrorless lens for sunrise shoots.',
    itinerary: [
      // Day 1 — 5 items
      { id: 'it-01', day: 1, time: '08:15', title: 'Arrive at Zurich Airport (ZRH)', location: 'Terminal 1', category: 'flight', duration: '45m', cost: 0, notes: 'Pick up Swiss Travel Pass at rail counter.', completed: true },
      { id: 'it-02', day: 1, time: '09:30', title: 'InterCity Express to Visp & Zermatt', location: 'Zurich HB → Zermatt', category: 'transit', duration: '3h 15m', cost: 185, notes: 'Sit on the left side approaching Zermatt for valley views.', completed: true },
      { id: 'it-03', day: 1, time: '13:15', title: 'Check in at Cervo Mountain Resort', location: 'Riedweg 156, Zermatt', category: 'stay', duration: '30m', cost: 420, notes: 'Request terrace facing the Matterhorn east face.', completed: true },
      { id: 'it-04', day: 1, time: '14:30', title: 'Late lunch on sunlit terrace', location: 'Chez Vrony, Findeln', category: 'dining', duration: '1h 30m', cost: 110, notes: 'Alpine burger and house elderflower spritz.' },
      { id: 'it-05', day: 1, time: '18:30', title: 'Evening stroll through Bahnhofstrasse', location: 'Old Village, Zermatt', category: 'activity', duration: '1h 15m', cost: 0, notes: 'Golden hour wooden chalets in Hinterdorf.' },
      // Day 2 — 5 items
      { id: 'it-06', day: 2, time: '06:40', title: 'Gornergrat Cogwheel Sunrise Train', location: 'Zermatt GGB Station', category: 'transit', duration: '33m', cost: 128, notes: 'First departure to catch mirror lake reflection.' },
      { id: 'it-07', day: 2, time: '07:30', title: 'Riffelsee Reflection Photo Walk', location: 'Rotenboden Station', category: 'activity', duration: '1h 30m', cost: 0, notes: 'Bring tripod and warm mid-layer.' },
      { id: 'it-08', day: 2, time: '10:30', title: 'Five Lakes Trail (5-Seenweg)', location: 'Blauherd → Sunnegga', category: 'activity', duration: '3h', cost: 0, notes: 'Moderate loop passing Stellisee and Grindjisee.' },
      { id: 'it-09', day: 2, time: '14:00', title: 'Alpine soup & tart at Findlerhof', location: 'Findeln Trail', category: 'dining', duration: '1h 15m', cost: 85 },
      { id: 'it-10', day: 2, time: '19:30', title: 'Tasting menu at After Seven', location: 'Zermatt Center', category: 'dining', duration: '2h', cost: 240, notes: 'Reservation confirmed under Maya.' },
      // Day 3 — 5 items
      { id: 'it-11', day: 3, time: '08:45', title: 'Matterhorn Glacier Paradise Gondola', location: 'Furi → Klein Matterhorn', category: 'activity', duration: '2h 30m', cost: 196, notes: '3,883m viewing deck overlooking Italy and France.' },
      { id: 'it-12', day: 3, time: '12:00', title: 'Espresso & pastry before departure', location: 'Bäckerei Fuchs', category: 'dining', duration: '45m', cost: 28 },
      { id: 'it-13', day: 3, time: '13:30', title: 'Scenic Rail Transfer to Ortisei', location: 'Zermatt → Bolzano', category: 'transit', duration: '5h 10m', cost: 164, notes: 'Cross via Milan and Brenner corridor.' },
      { id: 'it-14', day: 3, time: '19:15', title: 'Check in at Adler Dolomiti Lodge', location: 'Ortisei, Val Gardena', category: 'stay', duration: '30m', cost: 390 },
      { id: 'it-15', day: 3, time: '20:30', title: 'South Tyrolean dinner & wine', location: 'Tubladel, Ortisei', category: 'dining', duration: '1h 45m', cost: 135, notes: 'Try canederli and Lagrein red.' },
      // Day 4 — 5 items
      { id: 'it-16', day: 4, time: '08:00', title: 'Seceda Cableway First Ascent', location: 'Ortisei → Seceda 2,519m', category: 'transit', duration: '30m', cost: 92 },
      { id: 'it-17', day: 4, time: '08:45', title: 'Seceda Ridgeline Panorama Hike', location: 'Fermeda Spires Trail', category: 'activity', duration: '3h 30m', cost: 0, notes: 'Wide angle lens recommended for ridge spires.' },
      { id: 'it-18', day: 4, time: '12:30', title: 'Mountain hut lunch at Pieralongia', location: 'Alpe Cisles', category: 'dining', duration: '1h 15m', cost: 72 },
      { id: 'it-19', day: 4, time: '16:30', title: 'Alpe di Siusi Meadow Walk', location: 'Compatsch Plateau', category: 'activity', duration: '2h', cost: 48, notes: 'Golden light over Sassolungo peak.' },
      { id: 'it-20', day: 4, time: '20:00', title: 'Wood-fired pizza & gelato', location: 'Piazza Sant’Antonio', category: 'dining', duration: '1h 30m', cost: 68 },
      // Day 5 — 4 items (total 24 items!)
      { id: 'it-21', day: 5, time: '07:15', title: 'Lago di Braies Morning Rowboat', location: 'Pragser Wildsee', category: 'activity', duration: '2h', cost: 50, notes: 'Arrive before 8 AM for calm turquoise water.' },
      { id: 'it-22', day: 5, time: '10:30', title: 'Local market & gift stop', location: 'Bolzano Old Town', category: 'activity', duration: '1h 30m', cost: 95 },
      { id: 'it-23', day: 5, time: '13:00', title: 'Farewell espresso & focaccia', location: 'Piazza Walther', category: 'dining', duration: '1h', cost: 34 },
      { id: 'it-24', day: 5, time: '16:45', title: 'Return flight from Venice (VCE)', location: 'Marco Polo Airport', category: 'flight', duration: '2h 40m', cost: 0, notes: 'Online check-in opens 24h prior.' },
    ],
  },
  {
    id: 'trip-kyoto-autumn',
    title: 'Kyoto & Naoshima Autumn',
    destinationId: 'kyoto',
    destinationLabel: 'Kyoto, Japan',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
    startDate: '2027-11-08',
    endDate: '2027-11-11',
    travelers: 2,
    budget: 3450,
    status: 'planning',
    notes: 'Peak maple foliage window. Reserve tea ceremony in Uji before October.',
    itinerary: [
      { id: 'ky-01', day: 1, time: '09:00', title: 'Shinkansen arrival at Kyoto Station', location: 'JR Kyoto', category: 'transit', duration: '2h 15m', cost: 190 },
      { id: 'ky-02', day: 1, time: '15:00', title: 'Check in at Hoshinoya Ryokan', location: 'Arashiyama', category: 'stay', duration: '30m', cost: 510 },
      { id: 'ky-03', day: 2, time: '06:30', title: 'Fushimi Inari Torii Dawn Walk', location: 'Fushimi Ward', category: 'activity', duration: '2h', cost: 0 },
      { id: 'ky-04', day: 2, time: '12:30', title: 'Nishiki Market Tasting Crawl', location: 'Nakagyo Ward', category: 'dining', duration: '1h 30m', cost: 75 },
      { id: 'ky-05', day: 3, time: '08:00', title: 'Arashiyama Bamboo & Tenryu-ji', location: 'Ukyo Ward', category: 'activity', duration: '2h 30m', cost: 18 },
      { id: 'ky-06', day: 3, time: '17:00', title: 'Kiyomizu-dera Sunset Viewing', location: 'Higashiyama', category: 'activity', duration: '1h 30m', cost: 10 },
      { id: 'ky-07', day: 4, time: '10:00', title: 'Matcha ceremony in Uji', location: 'Byodoin Approach', category: 'dining', duration: '1h 30m', cost: 64 },
      { id: 'ky-08', day: 4, time: '18:00', title: 'Evening train back to Tokyo', location: 'Kyoto → Tokyo', category: 'transit', duration: '2h 10m', cost: 190 },
    ],
  },
  {
    id: 'trip-patagonia-trek',
    title: 'Patagonia Ridge Expedition',
    destinationId: 'patagonia',
    destinationLabel: 'Torres del Paine, Chile',
    coverImage: 'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1000&q=80',
    startDate: '2028-01-18',
    endDate: '2028-01-22',
    travelers: 3,
    budget: 5100,
    status: 'draft',
    notes: 'Waiting on refugio confirmations for Cuernos and Paine Grande.',
    itinerary: [
      { id: 'pt-01', day: 1, time: '10:30', title: 'Land in Puerto Natales', location: 'PNT Airport', category: 'flight', duration: '3h 15m', cost: 0 },
      { id: 'pt-02', day: 1, time: '14:00', title: 'Gear check & park shuttle', location: 'Puerto Natales', category: 'transit', duration: '2h', cost: 95 },
      { id: 'pt-03', day: 2, time: '07:00', title: 'Base Las Torres Full-Day Hike', location: 'Ascencio Valley', category: 'activity', duration: '8h', cost: 0 },
      { id: 'pt-04', day: 3, time: '09:00', title: 'Trail to Refugio Cuernos', location: 'Nordenskjöld Lake', category: 'stay', duration: '5h', cost: 280 },
      { id: 'pt-05', day: 4, time: '08:30', title: 'French Valley Lookout Trek', location: 'Británico Mirror', category: 'activity', duration: '6h 30m', cost: 0 },
      { id: 'pt-06', day: 5, time: '11:00', title: 'Grey Glacier Catamaran', location: 'Lago Grey', category: 'activity', duration: '3h', cost: 210 },
    ],
  },
];

export const SAMPLE_USER: UserProfile = {
  name: 'Jane Cooper',
  email: 'jane.cooper@wayfarer.app',
  initials: 'JC',
  role: 'Explorer Member',
  homeAirport: 'SFO — San Francisco',
  currency: 'USD ($)',
  notifications: {
    priceAlerts: true,
    tripReminders: true,
    newsletter: false,
  },
};

export function filterDestinations(destinations: Destination[], filters: FilterState): Destination[] {
  const q = filters.query.trim().toLowerCase();
  const filtered = destinations.filter((d) => {
    if (filters.region !== 'All' && d.region !== filters.region) return false;
    if (filters.category !== 'All' && d.category !== filters.category) return false;
    if (d.pricePerNight > filters.maxPrice) return false;
    if (d.rating < filters.minRating) return false;
    if (q) {
      const hay = `${d.name} ${d.country} ${d.region} ${d.category} ${d.tagline} ${d.highlights.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filters.sortBy === 'rating') {
    return [...filtered].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  }
  if (filters.sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.pricePerNight - b.pricePerNight);
  }
  if (filters.sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.pricePerNight - a.pricePerNight);
  }
  return filtered;
}
