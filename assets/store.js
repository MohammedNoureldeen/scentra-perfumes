/* =========================================================
   SCENTRA — Full 20-Product Inspired-By (Dupe) Catalog,
   Header, Footer, Search, Cart & COD Checkout Engine
   ========================================================= */

tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Barlow', 'sans-serif'] },
      colors: {
        ink: '#1a1a1a',
        obsidian: '#111213',
        charcoal: '#3D4142',
        concrete: '#CFD1D0',
        frosted: '#EFEFEF',
        mist: '#F4F5F5',
        card: '#ECECEA',
        sale: '#f83a3a',
        star: '#d9983e',
        proof: '#2d6a2d',
      },
      borderRadius: { card: '12px' },
    },
  },
};

/* ---------------- 18 Ready Dupe Perfumes + 2 Custom Bundles ---------------- */
const PRODUCTS = [
  {
    id: 'bottled-noir', type: 'perfume', name: 'Bottled Noir',
    inspired: 'Boss Bottled Parfum — Hugo Boss',
    aliases: ['hugo boss', 'boss', 'bottled', 'apple', 'cinnamon', 'elixir'],
    coverArt: 'Orchard Apple · Cinnamon Quills · Cedar Ring · Vanilla Orchid',
    coverTone: 'Obsidian Black Cover',
    family: 'WOODY', gender: 'him', tags: ['bestseller', 'winter'],
    price: 950, retail: 6200, rating: 4.9, reviews: 612,
    img: 'assets/c-bottled-noir.jpg',
    altImg: 'assets/p-bottled-noir.jpg',
    gallery: ['assets/c-bottled-noir.jpg', 'assets/p-bottled-noir.jpg', 'assets/hero-noir.jpg', 'assets/scentra-bottled-noir.jpg'],
    character: 'Woody · Spicy · Charismatic',
    top: 'Red Apple, Bergamot, Black Plum', heart: 'Ceylon Cinnamon, Cardamom, Mahogany', base: 'Cedarwood Log, Vanilla Orchid, Vetiver',
    heroNotes: ['Red Apple', 'Ceylon Cinnamon', 'Cedarwood Log'],
    accords: [
      { label: 'Warm Spicy', pct: 92, color: '#7A3B23' },
      { label: 'Woody', pct: 84, color: '#4E3829' },
      { label: 'Sweet Vanilla', pct: 74, color: '#9E7442' },
      { label: 'Crisp Fruity', pct: 62, color: '#8D4B3E' },
      { label: 'Aromatic', pct: 46, color: '#3D4142' },
    ],
    seasons: { spring: 68, summer: 38, autumn: 95, winter: 92 },
    time: { day: 62, night: 92 },
    stageCopy: {
      top: 'Opens with a crisp, juicy red apple snap brightened by cold Calabria bergamot before warm spice takes over.',
      heart: 'Rolled Ceylon cinnamon bark and green cardamom bloom across hours 1–4 into unmistakable tailored warmth.',
      base: 'Settles into bone-dry cedarwood, smoky vetiver, and creamy vanilla orchid for a 12-hour skin and collar trail.',
    },
    longevity: 88, sillage: 82,
    desc: 'Our #1 house signature. Crisp orchard apple folded into rolled Ceylon cinnamon bark, grounded over dry cedarwood and dark vanilla orchid. Dressed in our obsidian botanical woodcut bottle cover with matching collector box.',
  },
  {
    id: 'honeyed-elixir', type: 'perfume', name: 'Honeyed Elixir',
    inspired: 'Le Male Elixir — Jean Paul Gaultier',
    aliases: ['jpg', 'jean paul gaultier', 'le male', 'elixir', 'honey', 'mint', 'tonka'],
    coverArt: 'Dripping Honeycomb · Wild Lavender · Mint Leaf · Tonka Bean',
    coverTone: 'Obsidian Black Cover',
    family: 'GOURMAND', gender: 'him', tags: ['bestseller', 'winter', 'new'],
    price: 1050, retail: 7900, rating: 4.9, reviews: 589,
    img: 'assets/c-honeyed-elixir.jpg',
    altImg: 'assets/c-honeyed-elixir.jpg',
    gallery: ['assets/c-honeyed-elixir.jpg', 'assets/hero-lineup.jpg'],
    character: 'Gourmand · Honeyed · Magnetic',
    top: 'Crushed Mint, French Lavender', heart: 'Golden Wild Honey, Benzoin', base: 'Roasted Tonka Bean, Tobacco, Vanilla',
    heroNotes: ['Golden Wild Honey', 'French Lavender', 'Roasted Tonka Bean'],
    accords: [
      { label: 'Sweet Honey', pct: 95, color: '#A36B22' },
      { label: 'Warm Amber', pct: 86, color: '#7A3E1D' },
      { label: 'Vanilla Tonka', pct: 82, color: '#8F6438' },
      { label: 'Aromatic Mint', pct: 58, color: '#3F5D52' },
      { label: 'Rich Tobacco', pct: 52, color: '#4B3228' },
    ],
    seasons: { spring: 54, summer: 24, autumn: 94, winter: 98 },
    time: { day: 35, night: 98 },
    stageCopy: {
      top: 'Chilled crushed mint and crisp lavender slice cleanly through the opening before molten sweetness rises.',
      heart: 'Golden wildflower honey and balsamic Siam benzoin create a thick, luminous, head-turning aura.',
      base: 'Cured tobacco leaf and roasted tonka bean anchor the dry-down onto coats and skin past midnight.',
    },
    longevity: 95, sillage: 94,
    desc: 'Molten golden honey poured over cool lavender, fresh mint, and warm tobacco-tonka. Unapologetically addictive night-out projection.',
  },
  {
    id: 'crimson-540', type: 'perfume', name: 'Crimson 540',
    inspired: 'Baccarat Rouge 540 Extrait — MFK',
    aliases: ['baccarat', 'rouge', '540', 'mfk', 'kurkdjian', 'saffron', 'almond'],
    coverArt: 'Saffron Crocus · Bitter Almond · Jasmine · Crystal Facets',
    coverTone: 'Obsidian Black Cover',
    family: 'AMBER', gender: 'unisex', tags: ['bestseller', 'winter'],
    price: 1250, retail: 19800, rating: 4.9, reviews: 701,
    img: 'assets/c-crimson-540.jpg',
    altImg: 'assets/p-crimson-540.jpg',
    gallery: ['assets/c-crimson-540.jpg', 'assets/p-crimson-540.jpg', 'assets/scentra-studio-hero.jpg'],
    character: 'Amber · Sweet · Luminous',
    top: 'Red Saffron, Bitter Moroccan Almond', heart: 'Grandiflorum Jasmine, White Cedar', base: 'Ambergris Accord, Fir Resin, Musk',
    heroNotes: ['Red Saffron', 'Bitter Moroccan Almond', 'Ambergris Accord'],
    accords: [
      { label: 'Ambergris', pct: 96, color: '#7D2C26' },
      { label: 'Warm Spicy', pct: 84, color: '#94432B' },
      { label: 'Woody Cedar', pct: 76, color: '#534136' },
      { label: 'Nutty Almond', pct: 68, color: '#8E6D4B' },
      { label: 'White Floral', pct: 50, color: '#696661' },
    ],
    seasons: { spring: 74, summer: 46, autumn: 94, winter: 96 },
    time: { day: 55, night: 96 },
    stageCopy: {
      top: 'Opens with metallic-sweet red saffron threads and toasted bitter Moroccan almond in true Extrait richness.',
      heart: 'Airy Egyptian grandiflorum jasmine weaves into dry white cedar, creating an effortless 6-foot cloud.',
      base: 'Crystallized ambergris, balsam fir resin, and skin musk linger on scarves and lapels for days.',
    },
    longevity: 96, sillage: 96,
    desc: 'Red saffron threads and bitter almond spun into a luminous, room-filling ambergris cloud. Captures the coveted Extrait concentration.',
  },
  {
    id: 'mineral-sauvage', type: 'perfume', name: 'Mineral Sauvage',
    inspired: 'Sauvage EDP — Dior',
    aliases: ['dior', 'sauvage', 'ambroxan', 'pepper', 'bergamot'],
    coverArt: 'Sliced Bergamot · Cracked Pepper · Wild Lavender · Desert Stone',
    coverTone: 'Smoked Charcoal Cover',
    family: 'FRESH', gender: 'him', tags: ['bestseller', 'fresh'],
    price: 950, retail: 7400, rating: 4.8, reviews: 534,
    img: 'assets/c-mineral-sauvage.jpg',
    altImg: 'assets/p-mineral-sauvage.jpg',
    gallery: ['assets/c-mineral-sauvage.jpg', 'assets/p-mineral-sauvage.jpg', 'assets/life-hand.jpg'],
    character: 'Fresh · Spicy · Versatile',
    top: 'Reggio Bergamot, Cracked Black Pepper', heart: 'Lavender, Sichuan Pepper, Elemi', base: 'High-Dose Ambroxan, Cedar, Vanilla',
    heroNotes: ['Reggio Bergamot', 'Cracked Black Pepper', 'High-Dose Ambroxan'],
    accords: [
      { label: 'Fresh Spicy', pct: 94, color: '#2F4D5D' },
      { label: 'Amber Mineral', pct: 86, color: '#3D4142' },
      { label: 'Citrus Zest', pct: 78, color: '#788547' },
      { label: 'Aromatic', pct: 66, color: '#505B6E' },
      { label: 'Warm Wood', pct: 54, color: '#5A4638' },
    ],
    seasons: { spring: 92, summer: 88, autumn: 86, winter: 76 },
    time: { day: 92, night: 86 },
    stageCopy: {
      top: 'Explodes with sun-ripened Reggio Calabria bergamot rind and freshly cracked black peppercorns.',
      heart: 'Electric Sichuan pepper, resinous elemi, and wild highland lavender project crisp, magnetic clarity.',
      base: 'High-dose mineral Ambroxan smoothed by Papua vanilla clings cleanly through Egyptian heat.',
    },
    longevity: 90, sillage: 90,
    desc: 'Electric bergamot and cracked pepper colliding with mineral Ambroxan. Built to cut effortlessly through warm Cairo days and nights.',
  },
  {
    id: 'bourbon-althair', type: 'perfume', name: 'Bourbon Althaïr',
    inspired: 'Althaïr — Parfums de Marly',
    aliases: ['pdm', 'parfums de marly', 'althair', 'bourbon', 'vanilla', 'praline'],
    coverArt: 'Vanilla Orchid · Cinnamon Bark · Orange Blossom · Praline',
    coverTone: 'Obsidian Black Cover',
    family: 'AMBER', gender: 'unisex', tags: ['bestseller', 'winter', 'new'],
    price: 1150, retail: 15400, rating: 4.9, reviews: 442,
    img: 'assets/c-bourbon-althair.jpg',
    altImg: 'assets/c-bourbon-althair.jpg',
    gallery: ['assets/c-bourbon-althair.jpg', 'assets/hero-lineup.jpg'],
    character: 'Vanilla · Spiced · Noble',
    top: 'Orange Blossom, Bergamot, Ceylon Cinnamon', heart: 'Bourbon Vanilla Pod, Elemi', base: 'Roasted Praline, Ambrox, Guaiac Wood, Musk',
    heroNotes: ['Bourbon Vanilla Pod', 'Ceylon Cinnamon', 'Roasted Praline'],
    accords: [
      { label: 'Bourbon Vanilla', pct: 96, color: '#8F6438' },
      { label: 'Warm Spicy', pct: 80, color: '#7A3B23' },
      { label: 'Sweet Praline', pct: 74, color: '#9D5F35' },
      { label: 'Smoky Guaiac', pct: 60, color: '#4E3829' },
      { label: 'White Floral', pct: 48, color: '#6E6A63' },
    ],
    seasons: { spring: 56, summer: 22, autumn: 96, winter: 98 },
    time: { day: 45, night: 94 },
    stageCopy: {
      top: 'Luminous Moroccan orange blossom and bergamot lift dusty Ceylon cinnamon in a refined, airy opening.',
      heart: 'Rich cured Bourbon vanilla pod takes center stage without turning syrupy, balanced by green elemi.',
      base: 'Caramelized praline and smoky guaiac wood melt into a plush, aristocratic second-skin dry-down.',
    },
    longevity: 93, sillage: 88,
    desc: 'Smoky, aristocratic Bourbon vanilla brightened with orange blossom and warm cinnamon spice — cozy luxury without feeling heavy.',
  },
  {
    id: 'azure-mirage', type: 'perfume', name: 'Azure Mirage',
    inspired: 'Imagination — Louis Vuitton',
    aliases: ['louis vuitton', 'lv', 'imagination', 'tea', 'citron', 'ginger'],
    coverArt: 'Sicilian Citron · Ceylon Tea Leaf · Fresh Ginger · Sea Breeze',
    coverTone: 'Matte Botanical Cover',
    family: 'FRESH', gender: 'unisex', tags: ['bestseller', 'new', 'fresh'],
    price: 1200, retail: 18500, rating: 4.9, reviews: 518,
    img: 'assets/c-azure-mirage.jpg',
    altImg: 'assets/c-azure-mirage.jpg',
    gallery: ['assets/c-azure-mirage.jpg', 'assets/life-shelf.jpg'],
    character: 'Citrus · Black Tea · Crisp',
    top: 'Sicilian Citron, Calabrian Bergamot, Neroli', heart: 'Nigerian Ginger, Ceylon Cinnamon', base: 'Chinese Black Tea, Ambroxan, Olibanum',
    heroNotes: ['Sicilian Citron', 'Chinese Black Tea', 'Nigerian Ginger'],
    accords: [
      { label: 'Bright Citrus', pct: 95, color: '#4A7C88' },
      { label: 'Black Tea', pct: 86, color: '#4E443B' },
      { label: 'Fresh Ginger', pct: 76, color: '#8A733D' },
      { label: 'Clean Amber', pct: 64, color: '#3D4142' },
      { label: 'Neroli Soap', pct: 52, color: '#6E7872' },
    ],
    seasons: { spring: 96, summer: 98, autumn: 76, winter: 52 },
    time: { day: 98, night: 64 },
    stageCopy: {
      top: 'Sparkling Sicilian citron and sunlit neroli petals open like a freshly pressed white linen shirt.',
      heart: 'CO₂-extracted Nigerian ginger and subtle cinnamon add an effervescent sparkle over warm skin.',
      base: 'Smoky Chinese black tea leaves and pure Ambroxan deliver rare 12-hour tenacity for a fresh scent.',
    },
    longevity: 91, sillage: 88,
    desc: 'Sparkling citron zest and zingy ginger steeped over iced Ceylon black tea and clean Ambroxan. The ultimate clean-luxury daytime signature.',
  },
  {
    id: 'velvet-khamrah', type: 'perfume', name: 'Velvet Khamrah',
    inspired: 'Angels’ Share — Kilian',
    aliases: ['kilian', 'angels share', 'khamrah', 'cognac', 'cinnamon', 'dates'],
    coverArt: 'Oak Barrel Grain · Cinnamon Quills · Medjool Dates · Praline',
    coverTone: 'Obsidian Black Cover',
    family: 'GOURMAND', gender: 'unisex', tags: ['bestseller', 'winter'],
    price: 1150, retail: 14900, rating: 4.9, reviews: 623,
    img: 'assets/c-velvet-khamrah.jpg',
    altImg: 'assets/c-velvet-khamrah.jpg',
    gallery: ['assets/c-velvet-khamrah.jpg', 'assets/hero-noir.jpg'],
    character: 'Boozy · Spiced · Velvety',
    top: 'Spiced Cognac Accord, Cinnamon Bark', heart: 'Tonka Bean, Aged Oakwood, Dates', base: 'Praline Paste, Vanilla, Sandalwood',
    heroNotes: ['Spiced Cognac Accord', 'Cinnamon Bark', 'Praline Paste'],
    accords: [
      { label: 'Warm Boozy', pct: 94, color: '#7D3B1E' },
      { label: 'Sweet Praline', pct: 88, color: '#995D2D' },
      { label: 'Cinnamon Spice', pct: 84, color: '#7A3521' },
      { label: 'Oakwood', pct: 72, color: '#533B2A' },
      { label: 'Creamy Vanilla', pct: 68, color: '#9E7442' },
    ],
    seasons: { spring: 40, summer: 18, autumn: 96, winter: 99 },
    time: { day: 30, night: 99 },
    stageCopy: {
      top: 'Rich golden cognac accord and crushed cinnamon bark create an immediate fireplace-glow warmth.',
      heart: 'Sweet Medjool dates, roasted tonka bean, and charred oak barrel staves deepen the gourmand core.',
      base: 'Whipped praline paste, vanilla, and creamy sandalwood linger on wool coats for days.',
    },
    longevity: 96, sillage: 94,
    desc: 'Warm spiced apple-pie cinnamon, toasted praline, and aged oak barrel richness that lingers on winter coats for days.',
  },
  {
    id: 'libre-blanc', type: 'perfume', name: 'Libre Blanc',
    inspired: 'Libre Intense — YSL',
    aliases: ['ysl', 'saint laurent', 'libre', 'lavender', 'orange blossom'],
    coverArt: 'French Lavender · Orange Blossom · Mandarin · Vanilla Bean',
    coverTone: 'Matte Botanical Cover',
    family: 'FLORAL', gender: 'her', tags: ['bestseller'],
    price: 950, retail: 7100, rating: 4.9, reviews: 457,
    img: 'assets/c-libre-blanc.jpg',
    altImg: 'assets/p-libre-blanc.jpg',
    gallery: ['assets/c-libre-blanc.jpg', 'assets/p-libre-blanc.jpg', 'assets/life-shelf.jpg'],
    character: 'Floral · Warm · Couture',
    top: 'Mandarin, French Lavender, Petitgrain', heart: 'Moroccan Orange Blossom, Jasmine, Orchid', base: 'Madagascan Vanilla, Tonka, Ambergris',
    heroNotes: ['Moroccan Orange Blossom', 'French Lavender', 'Madagascan Vanilla'],
    accords: [
      { label: 'White Floral', pct: 94, color: '#7D4063' },
      { label: 'Warm Vanilla', pct: 86, color: '#9E7442' },
      { label: 'Aromatic Lavender', pct: 76, color: '#59507A' },
      { label: 'Sweet Amber', pct: 68, color: '#8A5638' },
      { label: 'Bright Citrus', pct: 54, color: '#987E40' },
    ],
    seasons: { spring: 84, summer: 58, autumn: 94, winter: 90 },
    time: { day: 72, night: 94 },
    stageCopy: {
      top: 'Crisp French Diva lavender and juicy mandarin peel strike a bold, tailored couture opening.',
      heart: 'Honeyed Moroccan orange blossom and radiant orchid bloom into lush, confident femininity.',
      base: 'Molten Madagascan vanilla, roasted tonka, and smooth ambergris leave a golden trail.',
    },
    longevity: 88, sillage: 86,
    desc: 'Cool aromatic lavender contrasted with sun-lit orange blossom and molten golden vanilla inside our Frosted White botanical cover.',
  },
  {
    id: 'frosted-avent', type: 'perfume', name: 'Frosted Avent',
    inspired: 'Aventus — Creed',
    aliases: ['creed', 'aventus', 'pineapple', 'birch', 'oakmoss'],
    coverArt: 'Crown Pineapple · Blackcurrant · Birch Bark · Oakmoss',
    coverTone: 'Matte Botanical Cover',
    family: 'FRUITY', gender: 'him', tags: ['bestseller', 'fresh'],
    price: 1150, retail: 16500, rating: 4.8, reviews: 388,
    img: 'assets/c-frosted-avent.jpg',
    altImg: 'assets/p-frosted-avent.jpg',
    gallery: ['assets/c-frosted-avent.jpg', 'assets/p-frosted-avent.jpg', 'assets/life-shelf.jpg'],
    character: 'Fruity · Smoky · Executive',
    top: 'Roasted Pineapple, Blackcurrant, Apple', heart: 'Smoky Birch, Patchouli, Jasmine', base: 'Oakmoss, Coastal Ambergris, Musk',
    heroNotes: ['Roasted Pineapple', 'Smoky Birch', 'Oakmoss'],
    accords: [
      { label: 'Fruity Pineapple', pct: 92, color: '#8C7A2D' },
      { label: 'Smoky Birch', pct: 84, color: '#3D4142' },
      { label: 'Earthy Moss', pct: 74, color: '#4A5B40' },
      { label: 'Woody Chypre', pct: 66, color: '#5A4A38' },
      { label: 'Fresh Musk', pct: 54, color: '#6E7172' },
    ],
    seasons: { spring: 94, summer: 88, autumn: 86, winter: 70 },
    time: { day: 92, night: 84 },
    stageCopy: {
      top: 'Sun-caramelized pineapple, tart blackcurrant buds, and crisp apple deliver instant executive presence.',
      heart: 'Dry smoky Nordic birchwood and Indonesian patchouli give the fruit a dark, commanding backbone.',
      base: 'Green oakmoss, salty coastal ambergris, and clean musk lock in a signature chypre trail.',
    },
    longevity: 87, sillage: 84,
    desc: 'Juicy pineapple and blackcurrant layered over smoky Nordic birch tar and oakmoss — crisp, authoritative, and timeless.',
  },
  {
    id: 'silk-delina', type: 'perfume', name: 'Silk Delina',
    inspired: 'Delina Exclusif — Parfums de Marly',
    aliases: ['pdm', 'delina', 'exclusif', 'rose', 'lychee', 'rhubarb'],
    coverArt: 'Damask Rose · Lychee Fruit · Rhubarb Stem · Vanilla Blossom',
    coverTone: 'Matte Botanical Cover',
    family: 'FLORAL', gender: 'her', tags: ['bestseller', 'new'],
    price: 1150, retail: 15800, rating: 4.9, reviews: 495,
    img: 'assets/c-silk-delina.jpg',
    altImg: 'assets/c-silk-delina.jpg',
    gallery: ['assets/c-silk-delina.jpg', 'assets/life-shelf.jpg'],
    character: 'Rose · Lychee · Creamy',
    top: 'Juicy Lychee, Pear, Crisp Rhubarb', heart: 'Turkish Damask Rose, Soft Incense', base: 'Creamy Vanilla, Cashmeran, White Musk',
    heroNotes: ['Turkish Damask Rose', 'Juicy Lychee', 'Creamy Vanilla'],
    accords: [
      { label: 'Velvet Rose', pct: 95, color: '#8A3B52' },
      { label: 'Dewy Lychee', pct: 84, color: '#9D5361' },
      { label: 'Creamy Vanilla', pct: 76, color: '#9E7442' },
      { label: 'Soft Incense', pct: 58, color: '#584E54' },
      { label: 'Powdery Musk', pct: 52, color: '#787274' },
    ],
    seasons: { spring: 94, summer: 72, autumn: 88, winter: 82 },
    time: { day: 84, night: 90 },
    stageCopy: {
      top: 'Sparkling pink lychee, dewy pear, and tart crisp rhubarb open with bright, mouthwatering radiance.',
      heart: 'Plush Turkish Damask rose petals misted in whisper-soft white incense create a silk-draped heart.',
      base: 'Whipped vanilla, cashmeran wood, and clean white musk wrap the rose in an unforgettable cloud.',
    },
    longevity: 92, sillage: 90,
    desc: 'Dewy Turkish rose petals and sparkling pink lychee wrapped in velvety vanilla cream and whisper-soft incense.',
  },
  {
    id: 'nomade-smoke', type: 'perfume', name: 'Nomade Smoke',
    inspired: 'Ombre Nomade — Louis Vuitton',
    aliases: ['louis vuitton', 'lv', 'ombre nomade', 'oud', 'raspberry', 'incense'],
    coverArt: 'Wild Raspberry · Damask Rose · Aged Oud Bark · Incense',
    coverTone: 'Obsidian Black Cover',
    family: 'WOODY', gender: 'unisex', tags: ['bestseller', 'winter'],
    price: 1250, retail: 21500, rating: 4.9, reviews: 471,
    img: 'assets/c-nomade-smoke.jpg',
    altImg: 'assets/c-nomade-smoke.jpg',
    gallery: ['assets/c-nomade-smoke.jpg', 'assets/hero-lineup.jpg'],
    character: 'Oud · Raspberry · Smoky',
    top: 'Tart Dark Raspberry, Saffron, Pink Pepper', heart: 'Damask Rose, Birch Smoke, Geranium', base: 'Aged Assam Oud, Benzoin Tears, Amberwood',
    heroNotes: ['Aged Assam Oud', 'Tart Dark Raspberry', 'Birch Smoke'],
    accords: [
      { label: 'Smoky Oud', pct: 98, color: '#38251C' },
      { label: 'Incense Leather', pct: 88, color: '#2E2A2B' },
      { label: 'Dark Raspberry', pct: 76, color: '#732638' },
      { label: 'Crimson Rose', pct: 68, color: '#7B3442' },
      { label: 'Warm Benzoin', pct: 60, color: '#7A4D2A' },
    ],
    seasons: { spring: 36, summer: 14, autumn: 95, winter: 100 },
    time: { day: 25, night: 100 },
    stageCopy: {
      top: 'Tart dark raspberry, crimson saffron, and pink pepper ignite the unmistakable desert-night hook.',
      heart: 'Smoky birchwood and velvet Damask rose bridge juicy berry into deep Middle Eastern opulence.',
      base: 'Resinous Assam oud and golden benzoin tears project a nuclear 18-hour trail across garments.',
    },
    longevity: 98, sillage: 97,
    desc: 'Dark smoky oud wood drenched in tart raspberry and swirling benzoin incense. Nuclear 18-hour sillage for evenings that matter.',
  },
  {
    id: 'midnight-bleu', type: 'perfume', name: 'Midnight Bleu',
    inspired: 'Bleu de Chanel EDP — Chanel',
    aliases: ['chanel', 'bleu', 'bleu de chanel', 'grapefruit', 'incense'],
    coverArt: 'Sliced Grapefruit · Mint Leaf · Ginger Root · Silver Incense',
    coverTone: 'Smoked Charcoal Cover',
    family: 'FRESH', gender: 'him', tags: ['bestseller', 'fresh'],
    price: 990, retail: 8200, rating: 4.8, reviews: 410,
    img: 'assets/c-midnight-bleu.jpg',
    altImg: 'assets/c-midnight-bleu.jpg',
    gallery: ['assets/c-midnight-bleu.jpg', 'assets/life-hand.jpg'],
    character: 'Citrus · Woody · Clean',
    top: 'White Grapefruit, Crushed Mint, Lemon Zest', heart: 'Fresh Ginger, Nutmeg, Jasmine', base: 'Silver Frankincense, New Caledonian Sandalwood',
    heroNotes: ['White Grapefruit', 'Silver Frankincense', 'New Caledonian Sandalwood'],
    accords: [
      { label: 'Crisp Citrus', pct: 90, color: '#395E73' },
      { label: 'Woody Aromatic', pct: 84, color: '#45515C' },
      { label: 'Silver Incense', pct: 74, color: '#3D4142' },
      { label: 'Fresh Ginger', pct: 62, color: '#7A6B40' },
      { label: 'Creamy Sandal', pct: 56, color: '#6E5B46' },
    ],
    seasons: { spring: 94, summer: 92, autumn: 88, winter: 76 },
    time: { day: 94, night: 86 },
    stageCopy: {
      top: 'Zesty white grapefruit rind, crushed garden mint, and lemon oil deliver razor-sharp suit-ready polish.',
      heart: 'Warm nutmeg, fresh ginger root, and airy jasmine give depth without ever feeling heavy.',
      base: 'Cool silver frankincense over creamy New Caledonian sandalwood lasts from morning commute to dinner.',
    },
    longevity: 86, sillage: 82,
    desc: 'Chilled grapefruit rind and cool mint settling into smoky silver incense and creamy sandalwood. Effortless 365-day polish.',
  },
  {
    id: 'royal-stallion', type: 'perfume', name: 'Royal Stallion',
    inspired: 'Layton — Parfums de Marly',
    aliases: ['pdm', 'parfums de marly', 'layton', 'apple', 'cardamom'],
    coverArt: 'Crisp Apple · Lavender Stalks · Cardamom Pods · Vanilla',
    coverTone: 'Smoked Charcoal Cover',
    family: 'WOODY', gender: 'him', tags: ['new', 'winter'],
    price: 1150, retail: 14800, rating: 4.9, reviews: 367,
    img: 'assets/c-royal-stallion.jpg',
    altImg: 'assets/c-royal-stallion.jpg',
    gallery: ['assets/c-royal-stallion.jpg', 'assets/hero-lineup.jpg'],
    character: 'Spiced Apple · Vanilla · Regal',
    top: 'Caramelized Apple, Lavender, Mandarin', heart: 'Violet, Geranium, Jasmine', base: 'Crushed Cardamom, Madagascan Vanilla, Guaiac Wood',
    heroNotes: ['Caramelized Apple', 'Crushed Cardamom', 'Madagascan Vanilla'],
    accords: [
      { label: 'Warm Spicy', pct: 92, color: '#6E482C' },
      { label: 'Sweet Vanilla', pct: 86, color: '#9E7442' },
      { label: 'Fruity Apple', pct: 74, color: '#84503B' },
      { label: 'Aromatic Herb', pct: 66, color: '#4B5750' },
      { label: 'Guaiac Wood', pct: 58, color: '#47392E' },
    ],
    seasons: { spring: 68, summer: 34, autumn: 96, winter: 94 },
    time: { day: 56, night: 94 },
    stageCopy: {
      top: 'Crisp caramelized apple meets cool lavender and sunlit mandarin in a magnetic opening.',
      heart: 'Powdery violet leaf, green geranium, and clean jasmine balance sweet freshness with regal poise.',
      base: 'Aromatic crushed cardamom pods and smoky guaiac-vanilla woods anchor an iconic date-night trail.',
    },
    longevity: 92, sillage: 89,
    desc: 'Fresh aromatic apple and lavender melting into warm cardamom spice and seductive guaiac-vanilla woods.',
  },
  {
    id: 'golden-naxos', type: 'perfume', name: 'Golden Naxos',
    inspired: 'XJ 1861 Naxos — Xerjoff',
    aliases: ['xerjoff', 'naxos', 'honey', 'tobacco', 'lemon'],
    coverArt: 'Sicilian Lemon · Honeycomb · Tobacco Leaf · Cinnamon',
    coverTone: 'Obsidian Black Cover',
    family: 'GOURMAND', gender: 'unisex', tags: ['new', 'winter'],
    price: 1200, retail: 13200, rating: 4.9, reviews: 319,
    img: 'assets/c-golden-naxos.jpg',
    altImg: 'assets/c-golden-naxos.jpg',
    gallery: ['assets/c-golden-naxos.jpg', 'assets/hero-lineup.jpg'],
    character: 'Honey · Tobacco · Mediterranean',
    top: 'Sicilian Bergamot, Lemon, Lavender', heart: 'Wild Honey, Cinnamon, Sambac Jasmine', base: 'White Tobacco Leaf, Tonka Bean, Vanilla',
    heroNotes: ['Wild Honey', 'White Tobacco Leaf', 'Sicilian Bergamot'],
    accords: [
      { label: 'Golden Honey', pct: 94, color: '#A67226' },
      { label: 'Sweet Tobacco', pct: 88, color: '#613B28' },
      { label: 'Sicilian Citrus', pct: 74, color: '#8C8138' },
      { label: 'Lavender Spice', pct: 66, color: '#584E68' },
      { label: 'Vanilla Tonka', pct: 62, color: '#8F6438' },
    ],
    seasons: { spring: 70, summer: 38, autumn: 96, winter: 95 },
    time: { day: 54, night: 96 },
    stageCopy: {
      top: 'Bright Sicilian lemon and bergamot sparkle above crisp mountain lavender in true Mediterranean flair.',
      heart: 'Raw golden wild honey, warm cinnamon, and creamy Sambac jasmine create an opulent golden core.',
      base: 'Smooth sun-cured white tobacco leaf and tonka bean glide smoothly for 14+ hours.',
    },
    longevity: 94, sillage: 91,
    desc: 'Bright Sicilian citrus drizzled with warm golden honey and smooth white pipe tobacco — opulent Italian elegance.',
  },
  {
    id: 'cerise-noire', type: 'perfume', name: 'Cerise Noire',
    inspired: 'Lost Cherry — Tom Ford',
    aliases: ['tom ford', 'lost cherry', 'cherry', 'almond'],
    coverArt: 'Twin Black Cherries · Bitter Almond · Turkish Rose',
    coverTone: 'Obsidian Black Cover',
    family: 'FRUITY', gender: 'unisex', tags: ['new'],
    price: 1150, retail: 16200, rating: 4.8, reviews: 284,
    img: 'assets/c-cerise-noire.jpg',
    altImg: 'assets/c-cerise-noire.jpg',
    gallery: ['assets/c-cerise-noire.jpg', 'assets/hero-lineup.jpg'],
    character: 'Black Cherry · Almond · Seductive',
    top: 'Black Cherry, Cherry Liqueur, Bitter Almond', heart: 'Sour Cherry Syrup, Turkish Rose, Plum', base: 'Roasted Tonka, Peru Balsam, Sandalwood',
    heroNotes: ['Black Cherry', 'Bitter Almond', 'Roasted Tonka'],
    accords: [
      { label: 'Black Cherry', pct: 96, color: '#782128' },
      { label: 'Bitter Almond', pct: 84, color: '#8C6649' },
      { label: 'Warm Balsam', pct: 74, color: '#5D3628' },
      { label: 'Sweet Tonka', pct: 68, color: '#8A5D38' },
      { label: 'Turkish Rose', pct: 52, color: '#863D4E' },
    ],
    seasons: { spring: 68, summer: 42, autumn: 94, winter: 92 },
    time: { day: 46, night: 96 },
    stageCopy: {
      top: 'Lush dark black cherry soaked in velvety cherry liqueur and crushed bitter almond.',
      heart: 'Rich Griotte sour cherry syrup meets velvet Turkish rose and dark plum depth.',
      base: 'Resinous Peru balsam, roasted tonka bean, and creamy sandalwood linger softly on skin.',
    },
    longevity: 89, sillage: 86,
    desc: 'Luscious dark cherries soaked in bitter almond liqueur, smoky tonka bean, and velvety rose.',
  },
  {
    id: 'espresso-femme', type: 'perfume', name: 'Espresso Femme',
    inspired: 'Black Opium Le Parfum — YSL',
    aliases: ['ysl', 'black opium', 'coffee', 'espresso', 'vanilla'],
    coverArt: 'Roasted Coffee Beans · White Jasmine · Ripe Pear · Vanilla',
    coverTone: 'Obsidian Black Cover',
    family: 'GOURMAND', gender: 'her', tags: ['new', 'winter'],
    price: 950, retail: 7600, rating: 4.9, reviews: 412,
    img: 'assets/c-espresso-femme.jpg',
    altImg: 'assets/c-espresso-femme.jpg',
    gallery: ['assets/c-espresso-femme.jpg', 'assets/hero-lineup.jpg'],
    character: 'Espresso · Quartet Vanilla · Night',
    top: 'Juicy Pear, Green Mandarin, Cinnamon', heart: 'Solar Jasmine, Orange Blossom', base: 'Dark Espresso Shot, 4-Vanilla Infusion, Patchouli',
    heroNotes: ['Dark Espresso Shot', '4-Vanilla Infusion', 'Solar Jasmine'],
    accords: [
      { label: 'Creamy Vanilla', pct: 95, color: '#946838' },
      { label: 'Dark Espresso', pct: 88, color: '#3E271E' },
      { label: 'White Floral', pct: 74, color: '#786D68' },
      { label: 'Warm Patchouli', pct: 60, color: '#4E3E33' },
      { label: 'Juicy Pear', pct: 48, color: '#7D7648' },
    ],
    seasons: { spring: 56, summer: 26, autumn: 94, winter: 96 },
    time: { day: 38, night: 98 },
    stageCopy: {
      top: 'Crisp pear nectar and green mandarin dusted with cinnamon brighten the opening seconds.',
      heart: 'Sunlit Sambac jasmine and luminous orange blossom glow against dark roasted coffee.',
      base: 'An intense dark espresso shot melts into four rich Madagascan vanillas and clean patchouli.',
    },
    longevity: 91, sillage: 88,
    desc: 'A shot of dark roasted espresso swirled into four rich Madagascan vanillas and luminous white florals.',
  },
  {
    id: 'chestnut-flame', type: 'perfume', name: 'Chestnut Flame',
    inspired: 'Stronger With You Intensely — Armani',
    aliases: ['armani', 'stronger with you', 'intensely', 'chestnut', 'toffee'],
    coverArt: 'Roasted Chestnuts · Cinnamon Bark · Sage · Vanilla',
    coverTone: 'Smoked Charcoal Cover',
    family: 'AMBER', gender: 'him', tags: ['winter', 'bestseller'],
    price: 950, retail: 6400, rating: 4.9, reviews: 528,
    img: 'assets/c-chestnut-flame.jpg',
    altImg: 'assets/c-chestnut-flame.jpg',
    gallery: ['assets/c-chestnut-flame.jpg', 'assets/hero-lineup.jpg'],
    character: 'Toffee · Chestnut · Warm',
    top: 'Pink Pepper, Juniper, Violet', heart: 'Melted Toffee, Cinnamon, Aromatic Sage', base: 'Sugar-Coated Chestnut, Vanilla, Suede Amber',
    heroNotes: ['Melted Toffee', 'Sugar-Coated Chestnut', 'Cinnamon'],
    accords: [
      { label: 'Sweet Toffee', pct: 95, color: '#965627' },
      { label: 'Roasted Chestnut', pct: 88, color: '#6E4124' },
      { label: 'Warm Amber', pct: 80, color: '#7D3B20' },
      { label: 'Cinnamon Spice', pct: 72, color: '#823D28' },
      { label: 'Aromatic Sage', pct: 46, color: '#4E5C4E' },
    ],
    seasons: { spring: 44, summer: 18, autumn: 96, winter: 98 },
    time: { day: 34, night: 97 },
    stageCopy: {
      top: 'Sparkling pink peppercorn and crisp juniper berry cut cleanly into cool violet leaf.',
      heart: 'Warm salted toffee, spicy cinnamon, and herbal clary sage form a deeply comforting core.',
      base: 'Glazed roasted chestnuts, dark vanilla, and supple suede amber pull people closer all evening.',
    },
    longevity: 93, sillage: 91,
    desc: 'Roasted candied chestnuts, melted toffee, and warm cinnamon suede — an instant cold-weather compliment magnet.',
  },
  {
    id: 'spiced-vanille', type: 'perfume', name: 'Spiced Vanille',
    inspired: 'Tobacco Vanille — Tom Ford',
    aliases: ['tom ford', 'tobacco', 'vanille', 'vanilla', 'clove', 'cacao'],
    coverArt: 'Tobacco Leaves · Vanilla Pods · Cacao · Clove Buds',
    coverTone: 'Obsidian Black Cover',
    family: 'GOURMAND', gender: 'unisex', tags: ['winter'],
    price: 1150, retail: 13900, rating: 4.8, reviews: 296,
    img: 'assets/c-spiced-vanille.jpg',
    altImg: 'assets/p-spiced-vanille.jpg',
    gallery: ['assets/c-spiced-vanille.jpg', 'assets/p-spiced-vanille.jpg', 'assets/scentra-studio-hero.jpg'],
    character: 'Tobacco · Clove · Opulent',
    top: 'Tobacco Leaf, Clove Bud, Ginger', heart: 'Vanilla Blossom, Cacao, Tonka', base: 'Dried Fruits, Benzoin, Guaiac Wood',
    heroNotes: ['Tobacco Leaf', 'Vanilla Blossom', 'Clove Bud'],
    accords: [
      { label: 'Cured Tobacco', pct: 96, color: '#5C3220' },
      { label: 'Creamy Vanilla', pct: 90, color: '#996D39' },
      { label: 'Clove & Spice', pct: 82, color: '#703121' },
      { label: 'Dark Cacao', pct: 70, color: '#3E271E' },
      { label: 'Dried Fruit', pct: 62, color: '#6E3C2B' },
    ],
    seasons: { spring: 34, summer: 12, autumn: 96, winter: 100 },
    time: { day: 22, night: 98 },
    stageCopy: {
      top: 'Honeyed pipe tobacco leaf infused with aromatic clove buds and warm spiced ginger.',
      heart: 'Velvety vanilla blossom, bitter roasted cacao nibs, and coumarin-rich tonka deepen the blend.',
      base: 'Plum-like dried fruits, resinous benzoin, and smoky guaiac wood deliver effortless winter authority.',
    },
    longevity: 95, sillage: 90,
    desc: 'Sweet cured tobacco leaf, aromatic clove, and creamy black vanilla bean with matching matte SCENTRA collector box.',
  },
  {
    id: 'scentra-box', type: 'box', name: 'The SCENTRA Box',
    inspired: 'Pick any 3 of 18 scents · 3 × 100 ML',
    aliases: ['box', 'bundle', 'gift', 'set', 'wardrobe'],
    family: 'BUNDLE', gender: 'unisex', tags: ['bestseller'],
    price: 2450, compare: 3450, rating: 4.9, reviews: 845,
    img: 'assets/hero-lineup.jpg',
    altImg: 'assets/scentra-studio-hero.jpg',
    gallery: ['assets/hero-lineup.jpg', 'assets/scentra-studio-hero.jpg', 'assets/c-bottled-noir.jpg', 'assets/c-honeyed-elixir.jpg'],
    character: 'Customisable · 3 Collector Boxes Included',
    desc: 'Build your own 3-bottle wardrobe from all 18 SCENTRA Extrait creations. Each 100 ML bottle arrives in its custom botanical wrap cover & rigid collector box, plus free 2 ML testers.',
  },
  {
    id: 'tester-kit', type: 'kit', name: 'Discovery Kit (Pick 6)',
    inspired: '6 × 5 ML · full 450 EGP credited back',
    aliases: ['sample', 'tester', 'discovery', 'kit', 'decant'],
    family: 'SAMPLER', gender: 'unisex', tags: ['new'],
    price: 450, rating: 4.9, reviews: 1204,
    img: 'assets/scentra-brand-board.jpg',
    altImg: 'assets/scentra-studio-hero.jpg',
    gallery: ['assets/scentra-brand-board.jpg', 'assets/hero-lineup.jpg'],
    character: 'Try any 6 scents before committing',
    desc: 'Choose any six 5 ML sprays from our 18-scent library. Test them on skin across a full week and get the entire 450 EGP credited back on your next 100 ML bottle.',
  },
];

/* ---------------- Ingredient Dossier Database & Studio Visuals ---------------- */
const INGREDIENT_DB = {
  'red apple': { img: 'assets/notes/red-apple.jpg', cat: 'fruit', origin: 'Grasse Accord · Crisp Orchard Extract', scent: 'Crisp, chilled red-skin apple brightness that gives the opening an immediate, clean lift.' },
  'caramelized apple': { img: 'assets/notes/red-apple.jpg', cat: 'fruit', origin: 'French Orchard Accord', scent: 'Warm, lightly spiced apple sweetness with smooth aromatic polish.' },
  'apple': { img: 'assets/notes/red-apple.jpg', cat: 'fruit', origin: 'Northern European Green Apple Accord', scent: 'Clean, snappy green fruit facet balancing darker smoky woods.' },
  'bergamot': { img: 'assets/notes/bergamot.jpg', cat: 'citrus', origin: 'Calabria, Italy · Cold-Pressed Peel', scent: 'Sparkling, slightly floral citrus rind that brightens heavy spices without turning sour.' },
  'reggio bergamot': { img: 'assets/notes/bergamot.jpg', cat: 'citrus', origin: 'Reggio Calabria, Italy · First-Press', scent: 'Sunlit, effervescent Mediterranean bergamot prized for radiant top-note projection.' },
  'calabrian bergamot': { img: 'assets/notes/bergamot.jpg', cat: 'citrus', origin: 'Calabria, Italy · Cold-Pressed', scent: 'Clean, airy citrus sparkle that lifts tea, ginger, and white florals.' },
  'sicilian bergamot': { img: 'assets/notes/bergamot.jpg', cat: 'citrus', origin: 'Sicily, Italy · Cold-Pressed Oil', scent: 'Bright golden citrus oil bringing Mediterranean freshness to warm honey and tobacco.' },
  'sicilian citron': { img: 'assets/notes/citron.jpg', cat: 'citrus', origin: 'Sicily, Italy · Zested Peel Oil', scent: 'Ultra-crisp, fizzy citron zest reminiscent of chilled iced lemonade in linen.' },
  'lemon': { img: 'assets/notes/citron.jpg', cat: 'citrus', origin: 'Amalfi & Sicily · Cold-Pressed', scent: 'Lively sunlit lemon brightness cutting cleanly through rich amber and honey.' },
  'lemon zest': { img: 'assets/notes/citron.jpg', cat: 'citrus', origin: 'Mediterranean Peel Expression', scent: 'Aromatic, slightly dry lemon oil that keeps woody compositions crisp.' },
  'white grapefruit': { img: 'assets/notes/grapefruit.jpg', cat: 'citrus', origin: 'Florida & Israel · Bitter-Crisp Peel', scent: 'Clean, tart, slightly mineral grapefruit fizz with zero cloying sweetness.' },
  'mandarin': { img: 'assets/notes/citron.jpg', cat: 'citrus', origin: 'Sicily · Sweet Red Mandarin Oil', scent: 'Juicy, sunlit citrus nectar softening sharp aromatics.' },
  'green mandarin': { img: 'assets/notes/citron.jpg', cat: 'citrus', origin: 'Brazil · Early-Harvest Peel', scent: 'Zesty, bright green citrus lift that contrasts dark espresso.' },
  'neroli': { img: 'assets/notes/orange-blossom.jpg', cat: 'floral', origin: 'Tunisia · Steam-Distilled Bitter Orange Blossom', scent: 'Soapy, sunlit white blossom with crisp green nuance.' },
  'petitgrain': { img: 'assets/notes/mint.jpg', cat: 'herb', origin: 'Paraguay · Bitter Orange Twigs & Leaves', scent: 'Green, woody-citrus leaf note adding tailored structure.' },
  'black plum': { img: 'assets/notes/black-cherry.jpg', cat: 'fruit', origin: 'French Orchard Accord', scent: 'Velvety dark stone-fruit richness bridging fresh top notes into warm spice.' },
  'plum': { img: 'assets/notes/black-cherry.jpg', cat: 'fruit', origin: 'Damask Plum Accord', scent: 'Dark jammy fruit depth that enriches cherry and rose.' },
  'roasted pineapple': { img: 'assets/notes/pineapple.jpg', cat: 'fruit', origin: 'Pineapple Natural Isolate Blend', scent: 'Juicy, golden pineapple with a slightly caramelized tropical snap.' },
  'blackcurrant': { img: 'assets/notes/raspberry.jpg', cat: 'fruit', origin: 'Burgundy, France · Crème de Cassis Bud', scent: 'Tart, green-fruity berry brilliance with crisp sophistication.' },
  'juicy lychee': { img: 'assets/notes/pear-lychee.jpg', cat: 'fruit', origin: 'Southeast Asian Botanical Accord', scent: 'Dewy, translucent rose-water fruitiness that makes florals sparkle.' },
  'pear': { img: 'assets/notes/pear-lychee.jpg', cat: 'fruit', origin: 'Williams Pear Accord', scent: 'Cool, juicy orchard pear softness smoothing crisp openings.' },
  'juicy pear': { img: 'assets/notes/pear-lychee.jpg', cat: 'fruit', origin: 'Anjou Pear Accord', scent: 'Sweet, crisp fruit sparkle preceding dark coffee and vanilla.' },
  'crisp rhubarb': { img: 'assets/notes/pear-lychee.jpg', cat: 'herb', origin: 'Green Stalk Accord', scent: 'Tart, lively botanical tang preventing sweet rose from feeling heavy.' },
  'tart dark raspberry': { img: 'assets/notes/raspberry.jpg', cat: 'fruit', origin: 'Wild Berry Accord', scent: 'Velvety dark berry edge cutting directly through smoky oud and incense.' },
  'black cherry': { img: 'assets/notes/black-cherry.jpg', cat: 'fruit', origin: 'Morello Cherry Accord', scent: 'Deep, glossy crimson cherry richness with irresistible gourmand allure.' },
  'cherry liqueur': { img: 'assets/notes/black-cherry.jpg', cat: 'gourmand', origin: 'Griotte Cordial Accord', scent: 'Warm, boozy cherry infusion adding nocturnal depth.' },
  'sour cherry syrup': { img: 'assets/notes/black-cherry.jpg', cat: 'fruit', origin: 'Turkish Sour Cherry Accord', scent: 'Tangy-sweet syrupy fruit heart paired with rose petals.' },
  'dried fruits': { img: 'assets/notes/dates-cognac.jpg', cat: 'fruit', origin: 'Fig & Raisin Resin Accord', scent: 'Chewy, sun-dried fruit warmth rounding out spicy tobacco.' },
  'dates': { img: 'assets/notes/dates-cognac.jpg', cat: 'gourmand', origin: 'Medjool Date Nectar Accord', scent: 'Dark caramel-like fruit sweetness inspired by Arabian hospitality.' },
  'ceylon cinnamon': { img: 'assets/notes/cinnamon.jpg', cat: 'spice', origin: 'Sri Lanka · True Inner Bark Oil', scent: 'Warm, sweet-woody spice bark without harsh red-hot sharpness.' },
  'cinnamon bark': { img: 'assets/notes/cinnamon.jpg', cat: 'spice', origin: 'Sri Lanka · Steam-Distilled Bark', scent: 'Rich, fiery cinnamon quill warmth that drives winter projection.' },
  'cinnamon': { img: 'assets/notes/cinnamon.jpg', cat: 'spice', origin: 'Ceylon & Cassia Spice Blend', scent: 'Cozy, glowing spice bridge linking bright tops to amber bases.' },
  'cardamom': { img: 'assets/notes/cardamom.jpg', cat: 'spice', origin: 'Guatemala · CO₂ Green Pod Extract', scent: 'Aromatic, slightly camphoraceous green spice prized for elegance.' },
  'crushed cardamom': { img: 'assets/notes/cardamom.jpg', cat: 'spice', origin: 'Guatemala · Fresh Pod Seed', scent: 'Warm, sensual, lightly sweet spice anchoring woody-vanilla bases.' },
  'cracked black pepper': { img: 'assets/notes/pepper-ginger.jpg', cat: 'spice', origin: 'Madagascar · Steam-Distilled Berry', scent: 'Dry, sparkling woody heat that energizes citrus openings.' },
  'sichuan pepper': { img: 'assets/notes/pepper-ginger.jpg', cat: 'spice', origin: 'Sichuan, China · CO₂ Berry Extract', scent: 'Electric, tingling citrus-spice snap with modern mineral energy.' },
  'pink pepper': { img: 'assets/notes/pepper-ginger.jpg', cat: 'spice', origin: 'Réunion Island · CO₂ Berry', scent: 'Rosy, effervescent peppercorn lift without smoky heat.' },
  'nigerian ginger': { img: 'assets/notes/pepper-ginger.jpg', cat: 'spice', origin: 'Nigeria · Fresh Rhizome CO₂', scent: 'Juicy, lemony-spicy ginger zing that stays radiant for hours.' },
  'fresh ginger': { img: 'assets/notes/pepper-ginger.jpg', cat: 'spice', origin: 'Fresh Root Cold Extract', scent: 'Clean, brisk spicy warmth behind crisp grapefruit.' },
  'ginger': { img: 'assets/notes/pepper-ginger.jpg', cat: 'spice', origin: 'Dried Root Oil', scent: 'Subtle spicy lift cutting through rich tobacco and clove.' },
  'nutmeg': { img: 'assets/notes/cacao-clove.jpg', cat: 'spice', origin: 'Indonesia · Mace & Seed Oil', scent: 'Dry, velvety woody spice bridging fresh tops to sandalwood.' },
  'clove bud': { img: 'assets/notes/cacao-clove.jpg', cat: 'spice', origin: 'Zanzibar · Dried Flower Bud Oil', scent: 'Rich, balsamic, warmly spiced depth essential to classic tobacco blends.' },
  'red saffron': { img: 'assets/notes/saffron.jpg', cat: 'spice', origin: 'Khorasan · Crimson Crocus Stigmas', scent: 'Leathery, honeyed-metallic luxury spice with immense radiance.' },
  'saffron': { img: 'assets/notes/saffron.jpg', cat: 'spice', origin: 'Royal Crimson Thread Accord', scent: 'Velvety, warm leathery spice amplifying rose and oud.' },
  'crushed mint': { img: 'assets/notes/mint.jpg', cat: 'herb', origin: 'Nana Spearmint & Peppermint Leaf', scent: 'Cool, crisp green leaf freshness balancing heavy amber and honey.' },
  'french lavender': { img: 'assets/notes/lavender.jpg', cat: 'herb', origin: 'Haute-Provence, France · High-Altitude', scent: 'Clean, aromatic purple blossom lending tailored sophistication.' },
  'lavender': { img: 'assets/notes/lavender.jpg', cat: 'herb', origin: 'Mediterranean Highland Lavender', scent: 'Crisp herbal calm connecting citrus tops with warm woods.' },
  'aromatic sage': { img: 'assets/notes/mint.jpg', cat: 'herb', origin: 'French Clary Sage Oil', scent: 'Warm, slightly ambered green herb keeping sweet toffee masculine.' },
  'juniper': { img: 'assets/notes/mint.jpg', cat: 'herb', origin: 'Balkan Gin Berry Oil', scent: 'Brisk, resinous pine-berry freshness in the opening.' },
  'violet': { img: 'assets/notes/lavender.jpg', cat: 'floral', origin: 'Egyptian Violet Leaf & Petal', scent: 'Powdery, slightly green suede softness.' },
  'geranium': { img: 'assets/notes/damask-rose.jpg', cat: 'floral', origin: 'Egypt · Bourbon Leaf Distillation', scent: 'Rosy-minty green nuance lifting dark woods and spices.' },
  'grandiflorum jasmine': { img: 'assets/notes/jasmine.jpg', cat: 'floral', origin: 'Grasse & Egypt · Night-Picked Absolute', scent: 'Luminous, opulent white petal radiance without heaviness.' },
  'solar jasmine': { img: 'assets/notes/jasmine.jpg', cat: 'floral', origin: 'Sambac Sunlit Blossom', scent: 'Warm, creamy white floral glow softening dark roasted espresso.' },
  'sambac jasmine': { img: 'assets/notes/jasmine.jpg', cat: 'floral', origin: 'India · Night-Blooming Jasmine', scent: 'Honeyed, tea-like white blossom pairing seamlessly with citrus.' },
  'jasmine': { img: 'assets/notes/jasmine.jpg', cat: 'floral', origin: 'Egyptian Jasmine Sambac Absolute', scent: 'Rich, radiant floral heart adding natural depth and lift.' },
  'orange blossom': { img: 'assets/notes/orange-blossom.jpg', cat: 'floral', origin: 'Morocco · Bitter Orange Flower Water', scent: 'Sun-warmed, honeyed white floral brightness.' },
  'moroccan orange blossom': { img: 'assets/notes/orange-blossom.jpg', cat: 'floral', origin: 'Atlas Foothills · Pure Absolute', scent: 'Plush, luminous white petal richness at the heart of Libre Blanc.' },
  'orchid': { img: 'assets/notes/vanilla.jpg', cat: 'floral', origin: 'Vanilla-Tinted Blossom Accord', scent: 'Creamy, exotic floral silkiness wrapping white florals in warmth.' },
  'turkish damask rose': { img: 'assets/notes/damask-rose.jpg', cat: 'floral', origin: 'Isparta, Turkey · Dawn Harvest Otto', scent: 'Dewy, velvety, honey-spiced crimson rose with immense richness.' },
  'damask rose': { img: 'assets/notes/damask-rose.jpg', cat: 'floral', origin: 'Taif & Isparta Rose Absolute', scent: 'Deep, velvety rose heart that softens smoky oud and birch.' },
  'turkish rose': { img: 'assets/notes/damask-rose.jpg', cat: 'floral', origin: 'Isparta Rose Essence', scent: 'Silky dark-red petals balancing tart cherry liqueur.' },
  'vanilla orchid': { img: 'assets/notes/vanilla.jpg', cat: 'gourmand', origin: 'Madagascar · Blossom & Pod Accord', scent: 'Airy, floral-creamy vanilla warmth that avoids sugary heaviness.' },
  'bourbon vanilla pod': { img: 'assets/notes/vanilla.jpg', cat: 'gourmand', origin: 'Madagascar · Cured Black Bean CO₂', scent: 'Rich, slightly boozy, woody vanilla pod of extraordinary depth.' },
  'madagascan vanilla': { img: 'assets/notes/vanilla.jpg', cat: 'gourmand', origin: 'Sava Region, Madagascar · Absolute', scent: 'Golden, silky vanilla warmth anchoring florals and spiced woods.' },
  '4-vanilla infusion': { img: 'assets/notes/vanilla.jpg', cat: 'gourmand', origin: 'Bourbon, Planifolia & Tahitian Blend', scent: 'Multi-layered dark creaminess wrapping espresso in velvet.' },
  'creamy vanilla': { img: 'assets/notes/vanilla.jpg', cat: 'gourmand', origin: 'Whipped Vanilla Bean Absolute', scent: 'Soft, lactonic sweetness smoothing rose and woods.' },
  'vanilla blossom': { img: 'assets/notes/vanilla.jpg', cat: 'gourmand', origin: 'Warm Floral Vanilla Accord', scent: 'Soft, enveloping sweetness balancing dry tobacco.' },
  'vanilla': { img: 'assets/notes/vanilla.jpg', cat: 'gourmand', origin: 'Madagascan Bean Extract', scent: 'Warm, comforting base fixative extending sillage.' },
  'golden wild honey': { img: 'assets/notes/honey.jpg', cat: 'gourmand', origin: 'Wildflower Honeycomb Accord', scent: 'Thick, dripping amber nectar radiating golden warmth.' },
  'wild honey': { img: 'assets/notes/honey.jpg', cat: 'gourmand', origin: 'Mediterranean Blossom Honey', scent: 'Rich, floral-amber sweetness brightening citrus and tobacco.' },
  'roasted tonka bean': { img: 'assets/notes/tonka.jpg', cat: 'gourmand', origin: 'Venezuela · Cured Dipteryx Bean', scent: 'Almond-hay, warm vanilla-cinnamon richness with huge longevity.' },
  'tonka bean': { img: 'assets/notes/tonka.jpg', cat: 'gourmand', origin: 'Amazonian Tonka Absolute', scent: 'Warm coumarin sweetness smoothing spices and woods.' },
  'tonka': { img: 'assets/notes/tonka.jpg', cat: 'gourmand', origin: 'Cured Tonka Bean Extract', scent: 'Velvety almond-vanilla undertone in the dry-down.' },
  'roasted praline': { img: 'assets/notes/praline-toffee.jpg', cat: 'gourmand', origin: 'Caramelized Hazelnut Accord', scent: 'Nutty, toasted sugar warmth adding plush gourmand texture.' },
  'praline paste': { img: 'assets/notes/praline-toffee.jpg', cat: 'gourmand', origin: 'Confectioner Praline Accord', scent: 'Rich, creamy caramelized nuttiness over warm oak.' },
  'melted toffee': { img: 'assets/notes/praline-toffee.jpg', cat: 'gourmand', origin: 'Salted Butterscotch Accord', scent: 'Warm, golden caramelized sweetness balanced by spice.' },
  'sugar-coated chestnut': { img: 'assets/notes/chestnut.jpg', cat: 'gourmand', origin: 'Glazed Marron Accord', scent: 'Toasty, nutty autumn sweetness with addictive warmth.' },
  'bitter moroccan almond': { img: 'assets/notes/almond.jpg', cat: 'gourmand', origin: 'Atlas Almond Oil', scent: 'Marzipan-like nutty richness signature to Extrait ambergris.' },
  'bitter almond': { img: 'assets/notes/almond.jpg', cat: 'gourmand', origin: 'Sweet-Bitter Kernel Extract', scent: 'Velvety, slightly smoky nut note framing black cherry.' },
  'dark espresso shot': { img: 'assets/notes/espresso.jpg', cat: 'gourmand', origin: 'Arabica Roasted Bean CO₂', scent: 'Bold, bittersweet dark-roast coffee aroma with nocturnal energy.' },
  'cacao': { img: 'assets/notes/cacao-clove.jpg', cat: 'gourmand', origin: 'West African Roasted Cacao Nib', scent: 'Dry, powdery dark chocolate depth without excess sugar.' },
  'chinese black tea': { img: 'assets/notes/black-tea.jpg', cat: 'herb', origin: 'Ceylon & Yunnan Black Leaf', scent: 'Crisp, tannic, slightly smoky tea leaf giving airy longevity.' },
  'spiced cognac accord': { img: 'assets/notes/dates-cognac.jpg', cat: 'gourmand', origin: 'Aged Oak Cask Spirit Accord', scent: 'Warm, golden ambered warmth reminiscent of oak barrels.' },
  'tobacco': { img: 'assets/notes/tobacco.jpg', cat: 'oud', origin: 'Sun-Cured Leaf Accord', scent: 'Rich, aromatic dried-leaf depth anchoring sweet honey.' },
  'tobacco leaf': { img: 'assets/notes/tobacco.jpg', cat: 'oud', origin: 'Virginia & Burley Leaf Absolute', scent: 'Plush, honeyed pipe-tobacco warmth.' },
  'white tobacco leaf': { img: 'assets/notes/tobacco.jpg', cat: 'oud', origin: 'Golden Blossom Tobacco Accord', scent: 'Smooth, non-ashy aromatic tobacco leaf with Mediterranean warmth.' },
  'cedarwood log': { img: 'assets/notes/cedarwood.jpg', cat: 'wood', origin: 'Atlas Mountains, Morocco · Heartwood', scent: 'Dry, pencil-shaving architectural cedar that anchors warm spices.' },
  'white cedar': { img: 'assets/notes/cedarwood.jpg', cat: 'wood', origin: 'Virginia Cedarwood Heart', scent: 'Clean, radiant dry wood framing luminous ambergris.' },
  'cedar': { img: 'assets/notes/cedarwood.jpg', cat: 'wood', origin: 'Atlas Cedarwood Oil', scent: 'Crisp, structured wood backbone keeping fresh notes grounded.' },
  'mahogany': { img: 'assets/notes/cedarwood.jpg', cat: 'wood', origin: 'Warm Rosewood Accord', scent: 'Polished, reddish-warm wood tone supporting cinnamon.' },
  'aged oakwood': { img: 'assets/notes/cedarwood.jpg', cat: 'wood', origin: 'French Limousin Oak Cask', scent: 'Toasted, slightly vanilla-tinted barrel woodiness.' },
  'guaiac wood': { img: 'assets/notes/oud-birch.jpg', cat: 'wood', origin: 'Paraguay · Smoked Palo Santo Heart', scent: 'Creamy, faintly smoky campfire wood wrapping vanilla in elegance.' },
  'new caledonian sandalwood': { img: 'assets/notes/sandalwood.jpg', cat: 'wood', origin: 'New Caledonia · Sustainably Harvested', scent: 'Ultra-creamy, lactonic milky sandalwood smoothing sharp citrus.' },
  'sandalwood': { img: 'assets/notes/sandalwood.jpg', cat: 'wood', origin: 'Mysore-Style Creamy Sandalwood', scent: 'Soft, velvety wood pillow supporting rich bases.' },
  'vetiver': { img: 'assets/notes/vetiver-moss.jpg', cat: 'wood', origin: 'Haiti · Steam-Distilled Root', scent: 'Earthy, clean grassy-woody root keeping sweet bases sharp.' },
  'patchouli': { img: 'assets/notes/vetiver-moss.jpg', cat: 'wood', origin: 'Aceh, Indonesia · Aged Dark Leaf', scent: 'Clean, mossy-earthy depth adding shadow and longevity.' },
  'oakmoss': { img: 'assets/notes/vetiver-moss.jpg', cat: 'herb', origin: 'Balkan Lichen IFRA-Compliant Absolute', scent: 'Damp, forest-floor chypre richness locking in fruity tops.' },
  'smoky birch': { img: 'assets/notes/oud-birch.jpg', cat: 'oud', origin: 'Nordic Birch Tar Rectified', scent: 'Dry, leathery campfire smoke giving Aventus DNA its grit.' },
  'birch smoke': { img: 'assets/notes/oud-birch.jpg', cat: 'oud', origin: 'Smoked Bark Accord', scent: 'Dark, aristocratic hearth smoke framing rose and oud.' },
  'aged assam oud': { img: 'assets/notes/oud-birch.jpg', cat: 'oud', origin: 'Assam, India · Resinous Aquilaria', scent: 'Deep, complex dark-wood resinous power lasting 18+ hours.' },
  'cashmeran': { img: 'assets/notes/musk-cashmere.jpg', cat: 'wood', origin: 'Cashmere Wood Molecule', scent: 'Soft, velvety mineral-musk wood wrapping florals like cashmere.' },
  'elemi': { img: 'assets/notes/frankincense.jpg', cat: 'resin', origin: 'Philippines · Lemon-Pepper Resin', scent: 'Bright, balsamic citrus-incense resin lifting dark bases.' },
  'benzoin': { img: 'assets/notes/benzoin-amber.jpg', cat: 'resin', origin: 'Laos · Golden Styrax Tears', scent: 'Warm, cinnamic-vanilla resin giving amber blends a glowing body.' },
  'benzoin tears': { img: 'assets/notes/benzoin-amber.jpg', cat: 'resin', origin: 'Siam Resinoid Tears', scent: 'Sweet, balsamic amber resin smoothing smoky oud.' },
  'soft incense': { img: 'assets/notes/frankincense.jpg', cat: 'resin', origin: 'Somali White Olibanum', scent: 'Sheer, meditative temple smoke adding couture mystery to rose.' },
  'silver frankincense': { img: 'assets/notes/frankincense.jpg', cat: 'resin', origin: 'Oman · Green Hojari Olibanum', scent: 'Crisp, mineral citrus-pine incense creating tailored elegance.' },
  'olibanum': { img: 'assets/notes/frankincense.jpg', cat: 'resin', origin: 'Omani Frankincense Resin', scent: 'Breezy, mineral resin giving black tea ethereal lift.' },
  'peru balsam': { img: 'assets/notes/benzoin-amber.jpg', cat: 'resin', origin: 'El Salvador · Dark Vanilla Resin', scent: 'Warm, balsamic cinnamon-vanilla resin anchoring cherry.' },
  'ambergris accord': { img: 'assets/notes/ambergris.jpg', cat: 'resin', origin: 'Crystalline Marine Amber', scent: 'Salty, radiant skin-warm aura that projects endlessly.' },
  'coastal ambergris': { img: 'assets/notes/ambergris.jpg', cat: 'resin', origin: 'Oceanic Mineral Accord', scent: 'Clean, breezy marine-amber fixative for warm climates.' },
  'ambergris': { img: 'assets/notes/ambergris.jpg', cat: 'resin', origin: 'Golden Marine Amber Accord', scent: 'Warm, radiant skin-glowing base.' },
  'suede amber': { img: 'assets/notes/benzoin-amber.jpg', cat: 'resin', origin: 'Labdanum & Soft Leather Accord', scent: 'Supple, velvety amber leather warmth.' },
  'amberwood': { img: 'assets/notes/oud-birch.jpg', cat: 'wood', origin: 'Dry Resinous Woods', scent: 'Crisp, high-projection woody amber fixative.' },
  'high-dose ambroxan': { img: 'assets/notes/ambergris.jpg', cat: 'resin', origin: 'Pure Crystalline Ambroxide', scent: 'Clean, magnetic mineral skin radiance built for Egyptian heat.' },
  'ambroxan': { img: 'assets/notes/ambergris.jpg', cat: 'resin', origin: 'Crystalline Ambergris Molecule', scent: 'Airy, radiant amber fixative boosting projection.' },
  'ambrox': { img: 'assets/notes/ambergris.jpg', cat: 'resin', origin: 'Velvet Amber Molecule', scent: 'Smooth, mineral warmth supporting vanilla and praline.' },
  'fir resin': { img: 'assets/notes/benzoin-amber.jpg', cat: 'resin', origin: 'Canadian Balsam Fir', scent: 'Sweet, crisp evergreen-sugar resin characteristic of 540 Extrait.' },
  'white musk': { img: 'assets/notes/musk-cashmere.jpg', cat: 'resin', origin: 'Clean Cotton Skin Musk', scent: 'Soft, freshly laundered silk-skin finish.' },
  'musk': { img: 'assets/notes/musk-cashmere.jpg', cat: 'resin', origin: 'Clean Skin-Chemistry Musk', scent: 'Weightless, velvety skin halo binding every tier together.' },
};

const CAT_TINTS = {
  citrus: { bg: '#F2F4EC', accent: '#627332', label: 'Citrus' },
  fruit: { bg: '#F6EFEF', accent: '#8E3E44', label: 'Fruit' },
  spice: { bg: '#F5EFEA', accent: '#8B4527', label: 'Spice' },
  floral: { bg: '#F5EFF3', accent: '#7D3B5E', label: 'Floral' },
  wood: { bg: '#F2EFEA', accent: '#5A402E', label: 'Wood' },
  resin: { bg: '#F0F1F2', accent: '#3D4142', label: 'Resin & Amber' },
  gourmand: { bg: '#F6F0E6', accent: '#8F602B', label: 'Gourmand' },
  herb: { bg: '#EDF3EE', accent: '#365B43', label: 'Botanical' },
  oud: { bg: '#EAE8E6', accent: '#231B18', label: 'Oud & Smoke' },
};

function lookupIngredient(rawName) {
  const key = rawName.trim().toLowerCase();
  if (INGREDIENT_DB[key]) return INGREDIENT_DB[key];
  const partial = Object.keys(INGREDIENT_DB).find((k) => key.includes(k) || k.includes(key));
  return partial ? INGREDIENT_DB[partial] : {
    img: 'assets/notes/benzoin-amber.jpg',
    cat: 'resin',
    origin: 'Grasse Fine Fragrance Extraction',
    scent: `Signature ${rawName.trim().toLowerCase()} facet selected for high-tenacity 30% Extrait balance.`,
  };
}

function ingredientTileTint(cat) {
  return CAT_TINTS[cat] || CAT_TINTS.resin;
}

function ingredientEmblemSVG(cat, strokeColor = '#1a1a1a') {
  const icons = {
    citrus: `<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="10.5" stroke-width="1"/><path d="M24 13.5v21M13.5 24h21M16.6 16.6l14.8 14.8M31.4 16.6 16.6 31.4"/>`,
    fruit: `<path d="M24 14c-4.5-2-9.5 1.5-9.5 7.5 0 6.5 4.2 12.5 9.5 12.5s9.5-6 9.5-12.5c0-6-5-9.5-9.5-7.5z"/><path d="M24 14c.5-3.5 2.5-5.5 5.5-6M24 14c2.5 0 5-2 6-4.5"/>`,
    spice: `<ellipse cx="24" cy="24" rx="5.5" ry="13" transform="rotate(35 24 24)"/><path d="M16 32c3-4 13-12 16-16"/><circle cx="15" cy="16" r="2.2"/><circle cx="33" cy="31" r="2"/>`,
    floral: `<circle cx="24" cy="24" r="3"/><ellipse cx="24" cy="14" rx="3.8" ry="6"/><ellipse cx="24" cy="34" rx="3.8" ry="6"/><ellipse cx="14" cy="24" rx="6" ry="3.8"/><ellipse cx="34" cy="24" rx="6" ry="3.8"/><path d="M17 17l2.5 2.5M31 17l-2.5 2.5M17 31l2.5-2.5M31 31l-2.5-2.5"/>`,
    wood: `<ellipse cx="24" cy="17" rx="12" ry="5"/><path d="M12 17v13c0 2.8 5.4 5 12 5s12-2.2 12-5V17"/><ellipse cx="24" cy="17" rx="6.5" ry="2.5" stroke-width="1"/><path d="M17 24v7M24 26v7M31 24v7" stroke-width="1"/>`,
    resin: `<path d="M24 10s9 10.5 9 17.5a9 9 0 0 1-18 0C15 20.5 24 10 24 10z"/><path d="M20.5 26.5c0 2.5 1.8 4.2 4 4.5" stroke-width="1.2"/>`,
    gourmand: `<polygon points="24,11 31,15 31,23 24,27 17,23 17,15"/><polygon points="31,23 37,26.5 37,33.5 31,37 25,33.5 25,26.5"/><polygon points="17,23 23,26.5 23,33.5 17,37 11,33.5 11,26.5"/>`,
    herb: `<path d="M14 34C14 21 21 14 34 14c0 13-7 20-20 20z"/><path d="M14 34L30 18M21 27l5-1M24 24l-1-5" stroke-width="1.2"/>`,
    oud: `<path d="M17 35c-2-5 3-8 1-14-1.5-4.5 2-8 4-11M26 35c-1.5-4.5 3.5-7.5 1.5-13-1-3.5 1.5-6.5 3.5-9.5"/><path d="M13 36h22"/>`,
  };
  return `<svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="${strokeColor}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[cat] || icons.resin}</svg>`;
}

function parseNotes(str) {
  return (str || '').split(',').map((s) => s.trim()).filter(Boolean);
}

function findPerfumesWithNote(noteName, excludeId) {
  const target = noteName.trim().toLowerCase();
  const core = target.split(' ').slice(-1)[0];
  return perfumes().filter((p) => {
    if (p.id === excludeId) return false;
    const all = `${p.top}, ${p.heart}, ${p.base}`.toLowerCase();
    return all.includes(target) || (core.length > 4 && all.includes(core));
  });
}

const FAMILY_STYLE = {
  WOODY: 'linear-gradient(90deg,#4a2e1a,#9a6a3e)',
  FRESH: 'linear-gradient(90deg,#1f3b4d,#5f8fa8)',
  AMBER: 'linear-gradient(90deg,#6b1f1f,#c0563a)',
  FRUITY: 'linear-gradient(90deg,#5a4a10,#c9a227)',
  FLORAL: 'linear-gradient(90deg,#6b2f55,#c06a9a)',
  GOURMAND: 'linear-gradient(90deg,#7a4010,#d4902a)',
  BUNDLE: 'linear-gradient(90deg,#111213,#3D4142)',
  SAMPLER: 'linear-gradient(90deg,#3D4142,#8a8d8e)',
};

const REVIEWS = [
  { name: 'Karim M.', city: 'New Cairo', product: 'bottled-noir', img: 'assets/c-bottled-noir.jpg', text: 'Tested Bottled Noir against my original Boss Bottled on the other wrist. Identical apple-cinnamon opening, and SCENTRA stayed on my shirt till next morning. Love the engraved bottle cover and hard box!' },
  { name: 'Ziad F.', city: 'Heliopolis', product: 'honeyed-elixir', img: 'assets/c-honeyed-elixir.jpg', text: 'Honeyed Elixir is 1:1 Le Male Elixir. The honeycomb artwork on the black bottle cover looks insane on my dresser.' },
  { name: 'Nourhan A.', city: 'Zamalek', product: 'silk-delina', img: 'assets/c-silk-delina.jpg', text: 'سيلك ديلينا تحفة بجد! نفس ريحة ديلينا إكسكلوزيف بالظبط وثبات يوم كامل، والعلبة الكفر شيك جدا للهدايا.' },
  { name: 'Youssef H.', city: 'Alexandria', product: 'azure-mirage', img: 'assets/c-azure-mirage.jpg', text: 'Finally an LV Imagination alternative in Egypt that gets the ginger + black tea dry-down right. Paid COD, arrived in 48 hours.' },
  { name: 'Mariam S.', city: 'Sheikh Zayed', product: 'crimson-540', img: 'assets/c-crimson-540.jpg', text: 'Crimson 540 fills the entire room with two sprays. Every single bottle having its own botanical drawing on the cover makes collecting them addictive.' },
  { name: 'Omar T.', city: 'Maadi', product: 'bourbon-althair', img: 'assets/c-bourbon-althair.jpg', text: 'بوربون التائير خطير في الشتا، فانيليا وقرفة فخمة جدا ومش مسكرة زيادة. جبت البوكس الـ 3 عطور ووفر معايا كتير.' },
  { name: 'Salma K.', city: 'Dokki', product: 'espresso-femme', img: 'assets/c-espresso-femme.jpg', text: 'Espresso Femme smells just like Black Opium Le Parfum — rich coffee and vanilla that lasts 12+ hours easily.' },
];

const FREE_SHIP = 2000;
const fmt = (n) => n.toLocaleString('en-US') + ' EGP';
const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
const perfumes = () => PRODUCTS.filter((p) => p.type === 'perfume');

/* ---------------- Icons ---------------- */
const ICON = {
  search: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  bag: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  chevR: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>',
  chevL: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 6-6 6 6 6"/></svg>',
  chevD: '<svg class="chev transition" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  truck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
  cash: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
  drop: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
};

const starRow = (cls = 'text-star', size = 'text-sm') => `<span class="${cls} ${size} tracking-[1px]">★★★★★</span>`;

/* ---------------- Product card ---------------- */
function familyPill(f, extraCls = '') {
  return `<span class="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider text-white px-2.5 py-0.5 rounded-full shadow-sm ${extraCls}" style="background:${FAMILY_STYLE[f]}">${f}</span>`;
}

function sizePrice(p, size) {
  if (p.type !== 'perfume') return p.price;
  return size === '50' ? Math.round((p.price * 0.68) / 10) * 10 : p.price;
}

function selectHoverNotes(p) {
  const topNotes = parseNotes(p.top);
  const heartNotes = parseNotes(p.heart);
  const baseNotes = parseNotes(p.base);
  const heroSet = new Set((p.heroNotes || []).map((h) => h.trim().toLowerCase()));
  const usedImgs = new Set();
  const usedNames = new Set();

  const pickTierNote = (notes, tier, color) => {
    if (!notes.length) return null;
    const chosen =
      notes.find((n) => heroSet.has(n.trim().toLowerCase()) && !usedImgs.has(lookupIngredient(n).img)) ||
      notes.find((n) => !usedImgs.has(lookupIngredient(n).img)) ||
      notes[0];
    const img = lookupIngredient(chosen).img;
    usedImgs.add(img);
    usedNames.add(chosen.trim().toLowerCase());
    return { tier, color, name: chosen, img };
  };

  const featured = [
    pickTierNote(topNotes, 'Top', '#E2B384'),
    pickTierNote(heartNotes, 'Heart', '#E07A7A'),
    pickTierNote(baseNotes, 'Base', '#D6D8D7'),
  ].filter(Boolean);

  const supportingNames = [...topNotes, ...heartNotes, ...baseNotes]
    .filter((n) => !usedNames.has(n.trim().toLowerCase()));

  const seenSupImgs = new Set();
  const supportingImgs = [];
  for (const passUnused of [true, false]) {
    for (const n of supportingNames) {
      if (supportingImgs.length >= 4) break;
      const img = lookupIngredient(n).img;
      if (seenSupImgs.has(img)) continue;
      if (passUnused && usedImgs.has(img)) continue;
      seenSupImgs.add(img);
      supportingImgs.push({ name: n, img });
    }
  }

  return { featured, supportingImgs, supportingNames };
}

function noteHoverOverlay(p) {
  if (p.type !== 'perfume') return '';
  const { featured, supportingImgs, supportingNames } = selectHoverNotes(p);
  const savePct = Math.round((1 - p.price / p.retail) * 100);
  const supRow = supportingNames.length
    ? `<div class="hover-note-tile hover-note-d4 flex items-center gap-2 pt-2 border-t border-white/10">
         <div class="flex -space-x-1.5 shrink-0">
           ${supportingImgs.map((s) => `<img src="${s.img}" alt="${s.name}" class="w-5 h-5 rounded-full object-cover ring-1 ring-[#111213]">`).join('')}
         </div>
         <p class="text-[10px] text-white/80 truncate">+ ${supportingNames.join(', ')}</p>
       </div>`
    : '';
  return `
    <div class="hidden sm:flex hover-notes-panel absolute inset-0 z-10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 text-white p-3.5 sm:p-4 flex-col justify-between">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[9.5px] font-bold uppercase tracking-[0.18em] text-white/75">Olfactory Notes</span>
        <span class="text-[9px] font-bold uppercase tracking-wider text-white px-2 py-0.5 rounded-full shrink-0" style="background:${FAMILY_STYLE[p.family]}">${p.family}</span>
      </div>
      <div class="grid grid-cols-3 gap-2 my-auto">
        ${featured.map((item, i) => `
          <div class="hover-note-tile hover-note-d${i + 1} flex flex-col items-center text-center min-w-0">
            <span class="text-[9px] font-bold uppercase tracking-[0.14em] mb-1" style="color:${item.color}">${item.tier}</span>
            <div class="w-full aspect-square rounded-[10px] overflow-hidden ring-1 ring-white/25 shadow-lg bg-white/10">
              <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover">
            </div>
            <span class="mt-1.5 text-[10px] sm:text-[10.5px] font-semibold text-white leading-[1.15] line-clamp-2 w-full">${item.name}</span>
          </div>`).join('')}
      </div>
      ${supRow}
      <div class="flex items-center justify-between text-[10px] text-white/70 pt-1.5 border-t border-white/10">
        <span>30% Extrait · Save ${savePct}%</span>
        <span class="font-semibold text-white">Full notes →</span>
      </div>
    </div>`;
}

function productCard(p) {
  const hoverFade = p.type === 'perfume' ? 'sm:group-hover:opacity-0 sm:group-focus-visible:opacity-0 transition-opacity duration-200' : '';
  const hoverPanel = noteHoverOverlay(p);
  const saleBadge = p.compare
    ? `<span class="absolute top-2.5 left-2.5 bg-sale text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full ${hoverFade}">Save ${fmt(p.compare - p.price)}</span>`
    : (p.type === 'perfume' ? `<span class="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur text-ink text-[10px] font-semibold px-2 py-0.5 rounded-full ${hoverFade}">+ Collector Box</span>` : '');
  const notesStrip = p.type === 'perfume' && p.heroNotes
    ? (() => {
        const { featured } = selectHoverNotes(p);
        return `<div class="mt-1.5 px-1.5 py-1 rounded-full bg-mist flex items-center gap-1.5 min-w-0">
          <div class="flex -space-x-1 shrink-0">
            ${featured.map((item) => `<img src="${item.img}" alt="${item.name}" loading="lazy" class="w-4 h-4 rounded-full object-cover ring-1 ring-white">`).join('')}
          </div>
          <span class="text-[10px] sm:text-[11px] font-semibold text-ink/75 truncate">${p.heroNotes.join(' · ')}</span>
        </div>`;
      })()
    : `<p class="mt-1.5 px-2.5 py-1 rounded-full bg-mist text-ink/75 text-[10px] sm:text-[11px] font-semibold truncate">${p.character}</p>`;
  const priceHtml = p.compare
    ? `<span class="text-sale font-semibold">${fmt(p.price)}</span> <span class="text-ink/45 line-through text-xs sm:text-sm ml-1">${fmt(p.compare)}</span>`
    : `<span class="font-semibold">${fmt(p.price)}</span> <span class="text-xs text-ink/45 ml-1">${p.type === 'perfume' ? '(50 ML ' + fmt(sizePrice(p, '50')) + ')' : ''}</span>`;
  return `
    <a href="product.html?id=${p.id}" class="group flex flex-col">
      <div class="relative aspect-square rounded-card overflow-hidden bg-card">
        <img src="${p.img}" alt="${p.name}" class="${p.type === 'perfume' ? 'hover-bottle-img' : 'zoom-img'} absolute inset-0 w-full h-full object-cover">
        ${hoverPanel}
        ${saleBadge}
        ${familyPill(p.family, hoverFade)}
      </div>
      <div class="pt-3 flex-1 flex flex-col justify-between gap-0.5 min-w-0">
        <div>
          <p class="text-[11px] sm:text-xs text-ink/60 truncate">${p.type === 'perfume' ? 'Inspired by ' : ''}${p.inspired}</p>
          <p class="font-bold text-[14px] sm:text-base leading-snug line-clamp-1 mt-0.5">${p.name}${p.type === 'perfume' ? ' · 100 ML' : ''}</p>
          ${notesStrip}
        </div>
        <div class="pt-1.5">
          <div class="flex items-center gap-1 text-xs text-ink/60">${starRow('text-star', 'text-[11px] sm:text-xs')}<span>(${p.reviews})</span></div>
          <p class="pt-0.5 text-[13px] sm:text-[15px]">${priceHtml}</p>
        </div>
      </div>
    </a>`;
}

/* ---------------- Cart state ---------------- */
let cart = JSON.parse(localStorage.getItem('scentra_cart') || '[]');
let checkoutStep = 'cart';

function saveCart() {
  localStorage.setItem('scentra_cart', JSON.stringify(cart));
  renderCart();
}
function cartCount() { return cart.reduce((a, i) => a + i.qty, 0); }
function cartTotal() { return cart.reduce((a, i) => a + i.qty * i.price, 0); }

function addToCart(item) {
  const key = item.id + '|' + item.variant;
  const found = cart.find((i) => i.key === key);
  if (found) found.qty += item.qty || 1;
  else cart.push({ ...item, key, qty: item.qty || 1 });
  checkoutStep = 'cart';
  saveCart();
  openDrawer('cart');
}
function changeQty(key, d) {
  const it = cart.find((i) => i.key === key);
  if (!it) return;
  it.qty += d;
  if (it.qty <= 0) cart = cart.filter((i) => i.key !== key);
  saveCart();
}

/* ---------------- Chrome ---------------- */
const NAV = [
  ['Home', 'index.html', 'home'],
  ['All 18 Scents', 'collection.html', 'all'],
  ['New Drops', 'collection.html?tag=new', 'new'],
  ['For Him', 'collection.html?g=him', 'him'],
  ['For Her', 'collection.html?g=her', 'her'],
  ['Build Your Box', 'product.html?id=scentra-box', 'box'],
];

function renderChrome({ transparent = false, active = '' } = {}) {
  const marqueeItems = [
    '18 DESIGNER-INSPIRED EXTRAITS IN CUSTOM BOTANICAL COVERS',
    'FREE SHIPPING ON ORDERS OVER 2,000 EGP',
    'CASH ON DELIVERY ALL OVER EGYPT',
    'PICK ANY 3 × 100 ML FOR 2,450 EGP (SAVE 1,000 EGP)',
  ];
  const marqueeRow = marqueeItems.map((t) => `<span class="px-6 whitespace-nowrap">${t}</span><span class="opacity-50">•</span>`).join('');

  const header = document.getElementById('site-header');
  header.innerHTML = `
    <div class="bg-obsidian text-white text-[13px] sm:text-sm font-semibold tracking-wide overflow-hidden h-10 flex items-center">
      <div class="marquee-track">${marqueeRow}${marqueeRow}${marqueeRow}</div>
    </div>
    <div id="hdr" class="sticky top-0 z-40 transition-colors duration-300 ${transparent ? 'text-white' : 'bg-white text-ink border-b border-black/5'}">
      <div class="max-w-[1600px] mx-auto grid grid-cols-[1fr_auto_1fr] items-center h-16 lg:h-[88px] px-5 lg:px-10">
        <div class="flex items-center gap-3">
          <button class="lg:hidden" onclick="openDrawer('menu')" aria-label="Menu">${ICON.menu}</button>
          <button class="lg:hidden" onclick="openSearch()" aria-label="Search">${ICON.search}</button>
          <a href="index.html" class="hidden lg:inline-block"><span class="wordmark text-[22px]">SCENTRA</span></a>
        </div>
        <div>
          <a href="index.html" class="lg:hidden"><span class="wordmark text-lg">SCENTRA</span></a>
          <nav class="hidden lg:flex items-center gap-7 text-[15px] font-bold">
            ${NAV.map(([l, h, k]) => `<a href="${h}" class="relative py-1 hover:opacity-70 transition ${active === k ? 'after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:bg-current' : ''}">${l}</a>`).join('')}
          </nav>
        </div>
        <div class="flex items-center justify-end gap-5">
          <button class="hidden lg:block hover:opacity-70" onclick="openSearch()" aria-label="Search">${ICON.search}</button>
          <a href="collection.html" class="hidden lg:block hover:opacity-70" aria-label="Shop catalog">${ICON.user}</a>
          <button class="relative hover:opacity-70" onclick="openDrawer('cart')" aria-label="Cart">
            ${ICON.bag}
            <span id="cart-badge" class="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-white text-obsidian text-[11px] font-bold flex items-center justify-center ring-1 ring-black/10 hidden"></span>
          </button>
        </div>
      </div>
    </div>`;

  if (transparent) {
    const hdr = document.getElementById('hdr');
    const onScroll = () => {
      const solid = window.scrollY > 60;
      hdr.classList.toggle('bg-white', solid);
      hdr.classList.toggle('text-ink', solid);
      hdr.classList.toggle('text-white', !solid);
      hdr.classList.toggle('shadow-sm', solid);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.getElementById('site-footer').innerHTML = `
    <footer class="bg-obsidian text-white">
      <div class="max-w-[1600px] mx-auto px-5 lg:px-10 pt-16 pb-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div class="lg:col-span-6">
            <span class="wordmark text-2xl">SCENTRA</span>
            <h3 class="text-2xl sm:text-3xl mt-8 max-w-md leading-tight">Sign up for new drops and members-only offers</h3>
            <form onsubmit="event.preventDefault(); this.querySelector('input').value=''; this.querySelector('p').classList.remove('hidden')" class="mt-6 max-w-md">
              <div class="relative">
                <input type="email" required placeholder="E-mail" class="w-full bg-transparent border border-white/30 rounded-lg h-14 pl-4 pr-16 placeholder:text-white/50 focus:outline-none focus:border-white">
                <button class="absolute right-2 top-2 w-10 h-10 rounded-full bg-white text-obsidian flex items-center justify-center" aria-label="Subscribe">${ICON.chevR}</button>
              </div>
              <p class="hidden text-sm text-white/70 mt-3">Thanks — you’re on the list.</p>
            </form>
          </div>
          <div class="lg:col-span-3">
            <p class="font-bold mb-4">Shop</p>
            <ul class="space-y-2.5 text-white/70">
              ${NAV.slice(1).map(([l, h]) => `<li><a class="hover:text-white" href="${h}">${l}</a></li>`).join('')}
            </ul>
          </div>
          <div class="lg:col-span-3">
            <p class="font-bold mb-4">Help</p>
            <ul class="space-y-2.5 text-white/70">
              <li><a class="hover:text-white" href="index.html#faq">FAQ</a></li>
              <li><a class="hover:text-white" href="index.html#faq">Shipping &amp; COD</a></li>
              <li><a class="hover:text-white" href="index.html#faq">14-Day Returns</a></li>
              <li><a class="hover:text-white" href="https://wa.me/201000000000" target="_blank" rel="noopener">WhatsApp Concierge</a></li>
            </ul>
          </div>
        </div>
        <div class="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-white/55">
          <div class="flex items-center gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" class="hover:text-white"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
            <a href="https://tiktok.com" target="_blank" rel="noopener" aria-label="TikTok" class="hover:text-white"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.4 2.3 1.9 3.9 4 4.2v3.1a7.3 7.3 0 0 1-4-1.2v6.4A5.5 5.5 0 1 1 10.5 10v3.2a2.4 2.4 0 1 0 2.4 2.4V3z"/></svg></a>
            <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook" class="hover:text-white"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6H16l.6-4h-3.1V9c0-.6.4-1 1-1z"/></svg></a>
          </div>
          <div class="flex flex-wrap gap-2 text-[11px] font-semibold">
            ${['Cash on Delivery', 'Visa', 'Mastercard', 'InstaPay', 'valU'].map((x) => `<span class="border border-white/20 rounded px-2 py-1">${x}</span>`).join('')}
          </div>
          <p>© 2026, SCENTRA. All rights reserved.</p>
        </div>
        <p class="mt-6 text-[11px] text-white/35 max-w-4xl leading-relaxed">SCENTRA is an independent fragrance house. Designer names are trademarks of their respective owners and are used only to describe the scent profile our perfumes are inspired by. We are not affiliated with these brands.</p>
      </div>
    </footer>`;

  const shell = document.createElement('div');
  shell.innerHTML = `
    <div id="overlay" class="overlay fixed inset-0 bg-black/45 z-50 opacity-0 pointer-events-none" onclick="closeDrawers()"></div>

    <aside id="drawer-menu" class="drawer fixed top-0 left-0 bottom-0 w-[86%] max-w-sm bg-white z-[60] -translate-x-full flex flex-col">
      <div class="flex items-center justify-between h-16 px-5 border-b border-black/5">
        <span class="wordmark text-lg">SCENTRA</span>
        <button onclick="closeDrawers()" aria-label="Close">${ICON.close}</button>
      </div>
      <nav class="flex-1 overflow-y-auto px-5 py-4">
        ${NAV.map(([l, h]) => `<a href="${h}" class="flex items-center justify-between py-4 text-xl font-bold border-b border-black/5">${l}<span class="text-ink/40">${ICON.chevR}</span></a>`).join('')}
      </nav>
      <div class="p-5 bg-mist text-sm space-y-2">
        <p class="flex items-center gap-2">${ICON.cash} Cash on delivery all over Egypt</p>
        <p class="flex items-center gap-2">${ICON.truck} 1–3 day delivery</p>
      </div>
    </aside>

    <aside id="drawer-cart" class="drawer fixed top-0 right-0 bottom-0 w-full max-w-[440px] bg-white z-[60] translate-x-full flex flex-col"></aside>

    <div id="search-panel" class="fixed inset-x-0 top-0 z-[60] bg-white shadow-xl -translate-y-full drawer">
      <div class="max-w-3xl mx-auto px-5 py-6">
        <div class="flex items-center gap-3 border-b-2 border-ink pb-3">
          ${ICON.search}
          <input id="search-input" type="text" placeholder="Type any designer perfume — e.g. Le Male Elixir, Imagination, Layton, Sauvage" class="flex-1 text-lg sm:text-xl font-medium focus:outline-none placeholder:text-ink/35" oninput="runSearch(this.value)">
          <button onclick="closeDrawers()" aria-label="Close search">${ICON.close}</button>
        </div>
        <div id="search-results" class="py-5 max-h-[68vh] overflow-y-auto"></div>
      </div>
    </div>`;
  document.body.appendChild(shell);

  renderCart();
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawers(); });
}

function openDrawer(which) {
  closeDrawers(true);
  document.getElementById('overlay').classList.remove('opacity-0', 'pointer-events-none');
  const el = document.getElementById('drawer-' + which);
  el.classList.remove(which === 'menu' ? '-translate-x-full' : 'translate-x-full');
  document.body.style.overflow = 'hidden';
}
function closeDrawers(keepOverlay) {
  document.getElementById('drawer-menu').classList.add('-translate-x-full');
  document.getElementById('drawer-cart').classList.add('translate-x-full');
  document.getElementById('search-panel').classList.add('-translate-y-full');
  if (!keepOverlay) {
    document.getElementById('overlay').classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
  }
}
function openSearch() {
  closeDrawers(true);
  document.getElementById('overlay').classList.remove('opacity-0', 'pointer-events-none');
  document.getElementById('search-panel').classList.remove('-translate-y-full');
  runSearch('');
  setTimeout(() => document.getElementById('search-input').focus(), 200);
}
function runSearch(q) {
  const box = document.getElementById('search-results');
  const s = q.trim().toLowerCase();
  if (!s) {
    const quick = ['Le Male Elixir', 'Imagination', 'Althaïr', 'Angels Share', 'Sauvage', 'Baccarat 540', 'Delina', 'Ombre Nomade', 'Layton', 'Naxos', 'Black Opium', 'Lost Cherry'];
    box.innerHTML = `<p class="text-xs font-bold uppercase tracking-wider text-ink/50 mb-3">Search by designer inspiration</p>
      <div class="flex flex-wrap gap-2">${quick.map((t) => `<button onclick="document.getElementById('search-input').value='${t.replace(/'/g, '')}';runSearch('${t.replace(/'/g, '')}')" class="px-4 py-2 rounded-full bg-mist hover:bg-frosted text-sm font-semibold">${t}</button>`).join('')}</div>`;
    return;
  }
  const res = PRODUCTS.filter((p) => (p.name + ' ' + p.inspired + ' ' + (p.aliases || []).join(' ')).toLowerCase().includes(s));
  box.innerHTML = res.length
    ? `<p class="text-xs font-bold uppercase tracking-wider text-ink/50 mb-3">${res.length} match${res.length > 1 ? 'es' : ''}</p>
       <div class="divide-y divide-black/5">${res.map((p) => `
        <a href="product.html?id=${p.id}" class="flex items-center gap-4 py-3 hover:bg-mist rounded-lg px-2 -mx-2">
          <img src="${p.img}" class="w-16 h-16 rounded-lg object-cover bg-card" alt="">
          <div class="flex-1 min-w-0"><p class="text-xs text-ink/55 truncate">${p.type === 'perfume' ? 'Inspired by ' : ''}${p.inspired}</p><p class="font-bold">${p.name}</p></div>
          <span class="font-semibold">${fmt(p.price)}</span></a>`).join('')}</div>`
    : `<p class="text-ink/60">No matches for “${q}”. Try <b>Sauvage</b>, <b>Le Male</b>, <b>Imagination</b>, <b>Delina</b>, or <b>Baccarat</b>.</p>`;
}

/* ---------------- Cart drawer ---------------- */
function renderCart() {
  const badge = document.getElementById('cart-badge');
  if (badge) {
    const n = cartCount();
    badge.textContent = n;
    badge.classList.toggle('hidden', n === 0);
  }
  const d = document.getElementById('drawer-cart');
  if (!d) return;
  const total = cartTotal();

  if (checkoutStep === 'done') {
    d.innerHTML = `
      <div class="flex items-center justify-between h-16 px-6 border-b border-black/5"><span class="font-bold text-lg">Order confirmed</span><button onclick="closeDrawers()">${ICON.close}</button></div>
      <div class="flex-1 flex flex-col items-center justify-center text-center px-8 gap-4">
        <div class="w-16 h-16 rounded-full bg-proof/10 text-proof flex items-center justify-center text-3xl">✓</div>
        <h3 class="text-2xl">Thank you!</h3>
        <p class="text-ink/65">Order <b>#SC-${Math.floor(10000 + Math.random() * 89999)}</b> is confirmed. We’ll message you on WhatsApp to confirm delivery. Pay cash when it arrives.</p>
        <button onclick="checkoutStep='cart';closeDrawers();renderCart()" class="mt-4 h-12 px-8 rounded-full bg-ink text-white font-semibold">Continue shopping</button>
      </div>`;
    return;
  }

  if (checkoutStep === 'checkout') {
    d.innerHTML = `
      <div class="flex items-center justify-between h-16 px-6 border-b border-black/5">
        <button onclick="checkoutStep='cart';renderCart()" class="flex items-center gap-1 text-sm font-semibold">${ICON.chevL} Back to cart</button>
        <button onclick="closeDrawers()">${ICON.close}</button>
      </div>
      <form class="flex-1 overflow-y-auto px-6 py-5 space-y-4" onsubmit="event.preventDefault(); cart=[]; checkoutStep='done'; saveCart();">
        <h3 class="text-xl">Delivery details</h3>
        <input required placeholder="Full name" class="w-full h-12 px-4 rounded-lg border border-black/15 focus:outline-none focus:border-ink">
        <input required placeholder="Mobile number (WhatsApp)" class="w-full h-12 px-4 rounded-lg border border-black/15 focus:outline-none focus:border-ink">
        <select class="w-full py-3 pl-4 pr-9 rounded-lg border border-black/15 bg-white focus:outline-none focus:border-ink">
          ${['Cairo', 'Giza', 'Alexandria', 'Dakahlia', 'Sharqia', 'Red Sea', 'Other governorate'].map((c) => `<option>${c}</option>`).join('')}
        </select>
        <input required placeholder="Street address, building, apartment" class="w-full h-12 px-4 rounded-lg border border-black/15 focus:outline-none focus:border-ink">
        <h3 class="text-xl pt-2">Payment</h3>
        <div class="space-y-2">
          ${[['cod', 'Cash on delivery', 'Pay the courier when your order arrives'], ['card', 'Credit / debit card', 'Visa, Mastercard, Meeza'], ['instapay', 'InstaPay', 'Instant transfer'], ['valu', 'valU', 'Split into 4 payments']].map(([v, t, s], i) => `
            <label class="flex items-start gap-3 p-4 rounded-lg border border-black/15 cursor-pointer has-[:checked]:border-ink has-[:checked]:bg-mist">
              <input type="radio" name="pay" value="${v}" ${i === 0 ? 'checked' : ''} class="mt-1 accent-black">
              <span><span class="font-semibold block">${t}</span><span class="text-sm text-ink/55">${s}</span></span>
            </label>`).join('')}
        </div>
        <div class="pt-3 border-t border-black/10 space-y-1.5 text-sm">
          <div class="flex justify-between"><span>Subtotal</span><span>${fmt(total)}</span></div>
          <div class="flex justify-between"><span>Shipping</span><span>${total >= FREE_SHIP ? 'Free' : fmt(60)}</span></div>
          <div class="flex justify-between font-bold text-base pt-1"><span>Total</span><span>${fmt(total + (total >= FREE_SHIP ? 0 : 60))}</span></div>
        </div>
        <button class="w-full h-14 rounded-full bg-ink text-white font-semibold text-base hover:bg-black">Place order</button>
      </form>`;
    return;
  }

  const remaining = Math.max(0, FREE_SHIP - total);
  const pct = Math.min(100, Math.round((total / FREE_SHIP) * 100));
  const upsell = !cart.find((i) => i.id === 'tester-kit') ? getProduct('tester-kit') : null;

  d.innerHTML = `
    <div class="flex items-center justify-between h-16 px-6 border-b border-black/5">
      <span class="font-bold text-lg">Cart <span class="text-ink/45 font-medium">(${cartCount()})</span></span>
      <button onclick="closeDrawers()" aria-label="Close cart">${ICON.close}</button>
    </div>
    ${cart.length ? `
    <div class="px-6 py-4 bg-mist">
      <p class="text-sm font-medium">${remaining > 0 ? `You’re <b>${fmt(remaining)}</b> away from <b>free shipping</b>` : '🎉 You’ve unlocked <b>free shipping</b>'}</p>
      <div class="mt-2 h-1.5 rounded-full bg-black/10 overflow-hidden"><div class="h-full bg-ink rounded-full transition-all" style="width:${pct}%"></div></div>
    </div>
    <div class="flex-1 overflow-y-auto px-6 divide-y divide-black/5">
      ${cart.map((i) => `
        <div class="flex gap-4 py-5">
          <img src="${i.img}" class="w-20 h-20 rounded-lg object-cover bg-card" alt="">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between gap-2"><p class="font-bold leading-tight">${i.name}</p><p class="font-semibold whitespace-nowrap">${fmt(i.price * i.qty)}</p></div>
            <p class="text-sm text-ink/55 mt-0.5">${i.variant}</p>
            <div class="mt-3 inline-flex items-center h-9 rounded-full border border-black/15">
              <button class="w-9 h-9 text-lg" onclick="changeQty('${i.key}',-1)">−</button>
              <span class="w-6 text-center text-sm font-semibold">${i.qty}</span>
              <button class="w-9 h-9 text-lg" onclick="changeQty('${i.key}',1)">+</button>
            </div>
          </div>
        </div>`).join('')}
      ${upsell ? `
        <div class="py-5">
          <p class="text-xs font-bold uppercase tracking-wider text-ink/50 mb-3">Not sure yet? Add this</p>
          <div class="flex items-center gap-3 p-3 rounded-card bg-mist">
            <img src="${upsell.img}" class="w-14 h-14 rounded-lg object-cover" alt="">
            <div class="flex-1"><p class="font-bold text-sm">${upsell.name}</p><p class="text-xs text-ink/55">${upsell.inspired}</p></div>
            <button onclick="addToCart({id:'tester-kit',name:'Discovery Kit',variant:'6 × 5 ML + Voucher',price:450,img:'${upsell.img}'})" class="h-9 px-4 rounded-full bg-ink text-white text-sm font-semibold">+ ${fmt(upsell.price)}</button>
          </div>
        </div>` : ''}
    </div>
    <div class="px-6 py-5 border-t border-black/10 space-y-3">
      <div class="flex justify-between text-lg font-bold"><span>Subtotal</span><span>${fmt(total)}</span></div>
      <p class="text-sm text-ink/55">Taxes included. Cash on delivery available at checkout.</p>
      <button onclick="checkoutStep='checkout';renderCart()" class="w-full h-14 rounded-full bg-ink text-white font-semibold text-base hover:bg-black transition">Checkout</button>
    </div>` : `
    <div class="flex-1 flex flex-col items-center justify-center text-center gap-4 px-8">
      <div class="text-ink/30">${ICON.bag.replace('width="22" height="22"', 'width="56" height="56"')}</div>
      <p class="text-xl font-bold">Your cart is empty</p>
      <p class="text-ink/55">Browse all 18 custom-covered designer alternatives.</p>
      <a href="collection.html" class="mt-2 h-12 px-8 rounded-full bg-ink text-white font-semibold inline-flex items-center">Explore 18 scents</a>
    </div>`}`;
}
