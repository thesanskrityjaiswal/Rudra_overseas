export interface BranchOffice {
  city: string;
  country: string;
  type: 'Head Office & Factory' | 'Branch Office';
}

export interface FabricMaterial {
  id: string;
  name: string;
  originType: string;
  weaveStyle: string;
  idealFor: string;
  finishNote: string;
  character: string;
  swatchColor: string;
}

export interface CraftTechnique {
  id: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface MembershipBody {
  id: string;
  acronym: string;
  fullName: string;
  established: string;
  headquarters: string;
  affiliation: string;
  websiteLabel: string;
  websiteUrl: string;
  scope: string;
  relevanceToRudra: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  focus: string;
}

export const IMAGES = {
  heroAtelier: '/src/assets/images/hero_textile_atelier_1795627042126.jpg',
  kolkataHeritage: '/src/assets/images/kolkata_heritage_craft_1795627043079.jpg',
  feelDifference: '/src/assets/images/feel_difference_fabrics_1795627043066.jpg',
  botanicalFibers: '/src/assets/images/fabric_botanical_fibers_1795627042805.jpg',
  blockBatikPrint: '/src/assets/images/technique_block_batik_print_1795627045409.jpg',
  embroideryLoom: '/src/assets/images/technique_embroidery_loom_1795627045666.jpg',
  scarvesApparel: '/src/assets/images/product_scarves_apparel_1795627044955.jpg',
  juteCanvasBags: '/src/assets/images/product_jute_canvas_bags_1795627045865.jpg',
  accessoriesMenswear: '/src/assets/images/product_accessories_menswear_1795627047014.jpg',
  manufacturingFloor: '/src/assets/images/manufacturing_quality_floor_1795627047422.jpg',
  motherTeresa: '/src/assets/images/mother_teresa_kolkata.jpg',
  rudraSymbol: '/src/assets/images/rudra_overseas_symbol.png',
} as const;

export const COMPANY_INFO = {
  name: 'Rudra Overseas',
  presentedBy: 'Bhagwati International',
  parentCompany: 'Bhagwati Group of Companies',
  parentEstablished: '1997',
  tagline: 'From Artisan Hands to Global Hearts — Threads of Tomorrow',
  secondaryTagline: 'Threads of Tomorrow, Sustainably Made',
  overview: [
    'We have been working since 1997, manufacturing all kinds of printed branded fabrics, sustainable fabrics, and high-end products exclusively.',
    'Our main portfolio includes pure silk, linen, and all kinds of branded fabrics tailored to customer requirements.',
  ],
  branches: [
    { city: 'Kolkata', country: 'India', type: 'Head Office & Factory' },
    { city: 'Delhi', country: 'India', type: 'Branch Office' },
    { city: 'Noida', country: 'India', type: 'Branch Office' },
    { city: 'Mumbai', country: 'India', type: 'Branch Office' },
    { city: 'Denmark', country: 'Europe', type: 'Branch Office' },
  ] as BranchOffice[],
  kolkataStory: {
    heading: 'City of Mother Teresa',
    subheading: 'Rooted in Compassion. Inspired by Legacy.',
    narrative:
      "Kolkata, the vibrant cultural capital of India, is not just our home — it's a city that breathes heritage, humanity, and heart. Known as the \"City of Mother Teresa\", Kolkata has long stood as a beacon of compassion, service, and soulful living. At Rudra Overseas, we draw inspiration from this spirit of kindness and community. Just as Mother Teresa's legacy lives on in the values of empathy and service, we aim to carry that legacy forward — through ethical sourcing, sustainable practices, and a heartfelt commitment to quality.",
    pillars: [
      'Culturally Rich & Artisan-Driven',
      'A City That Values Humanity & Heritage',
      'Home to Traditional Textile Craftsmanship',
      'A Ground for Ethical & Sustainable Movements',
    ],
    closing:
      'From the heart of Kolkata to the world — we create with care, conscience, and purpose.',
  },
  feelTheDifference: {
    title: 'Feel The Difference',
    label: 'Our Promise',
    body: 'We do all kinds of printing work, including digital printing, screen printing, tie-dye, and block printing, as well as all kinds of weaving.',
  },
  mission:
    'To create value-driven global trade partnerships by delivering Indian products with uncompromised quality and professionalism.',
  vision:
    'We are a leading export house from India, known for trust and innovation. Our main customers are from Europe and the USA—for example, in Denmark we work with Brandtex, and in Germany we work with Zara and other renowned companies.',
  coreValues: [
    'Quality Commitment',
    'Transparent Dealings',
    'Timely Delivery',
    'Global Perspective with Local Roots',
    'Sustainable & Ethical Practices',
  ],
  sustainability: {
    sectionTitle: 'The Green Thread',
    statement:
      'Producing items that encapsulate the essence of natural living by using only 100% organic fabrics that improve everyday experiences while protecting the environment. To become a worldwide recognised name in sustainable textiles by providing ethically produced items that allow customers to actually feel the difference – in texture, quality, and impact.',
    chemicalStatement: 'Our products are 100% free from AZO & PCP.',
    pillars: [
      '100% Organic & Certified Fabrics',
      'Eco-Conscious Production Practices',
      'Crafted with Precision by Skilled Artisans',
      'Skin-Friendly, Chemical-Free Textiles',
      'Sustainable Choices for a Better Tomorrow',
    ],
  },
  facilities: [
    'Our products are 100% free from AZO & PCP',
    'We are associated with our own forwarding agents',
    'We can provide door to door services',
  ],
  uspPillars: [
    {
      title: 'Sourcing & Manufacturing',
      description:
        'Direct procurement of certified organic fibers and natural botanical yarns woven under strict quality supervision.',
    },
    {
      title: 'Bespoke Design',
      description:
        'Custom pattern development, hand-printed motifs, and tailored private-label collections crafted to buyer briefs.',
    },
    {
      title: 'Indian & Global Network',
      description:
        'Headquartered in Kolkata with operational reach across Delhi, Noida, Mumbai, and our European desk in Denmark.',
    },
    {
      title: 'Ethical Compliance',
      description:
        'People-first workshop culture grounded in transparency, dignified artisan livelihoods, and chemical-free safety.',
    },
    {
      title: 'Quality Assurance',
      description:
        'Multi-stage garment inspection ensuring 100% AZO-free and PCP-free compliance across every export shipment.',
    },
    {
      title: 'Labour & Technology',
      description:
        'Skilled artisan hands paired with precision hand-operated machines that preserve comfort and authentic finish.',
    },
    {
      title: 'Production Process',
      description:
        'Integrated workflow from yarn selection and surface ornamentation to finishing, forwarding, and door-to-door delivery.',
    },
    {
      title: 'Sustainability',
      description:
        'Mindful use of plant-derived, biodegradable, and responsibly processed materials designed for lower impact.',
    },
  ],
  contact: {
    addressLine1: '22 Strand Road, 2nd Floor,',
    addressLine2: 'Near B.B.D. Bagh,',
    cityStatePin: 'Kolkata - 700001,',
    country: 'West Bengal, India',
    fullAddress:
      '22 Strand Road, 2nd Floor, Near B.B.D. Bagh, Kolkata - 700001, West Bengal, India',
    phones: [
      { display: '+91 9831073833', href: 'tel:+919831073833', label: 'Primary Export Desk (India)' },
      { display: '+91 7439579116', href: 'tel:+917439579116', label: 'Trade & Factory Desk (India)' },
    ],
    whatsappNumber: '919831073833',
    emails: [
      { display: 'Jay@rudraaoverseas.com', href: 'mailto:Jay@rudraaoverseas.com' },
      { display: 'Sales@rudraaoverseas.com', href: 'mailto:Sales@rudraaoverseas.com' },
    ],
    website: 'www.rudraaoverseas.net',
    platforms: [
      'Pinterest',
      'Facebook',
      'Instagram',
      'Etsy',
      'Amazon',
      'Nykaa Fashion',
      'LinkedIn',
    ],
  },
} as const;

export const FABRIC_MATERIALS: FabricMaterial[] = [
  {
    id: 'linen',
    name: 'Linen',
    originType: 'Flax Bast Fiber',
    weaveStyle: 'Plain & Slub Handloom Weave',
    idealFor: 'Scarves, Bandanas & Resort Beach Wear',
    finishNote: 'Digital, Screen & Block Print Ready · AZO & PCP Free',
    character: 'Crisp breathability, natural lustre, and enduring drape suited for warm-climate apparel and scarves.',
    swatchColor: '#6E0D0D',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    originType: '100% Organic Cotton',
    weaveStyle: 'Voile, Cambric & Canvas Weaves',
    idealFor: 'Bandanas, Jute-Cotton Bags, Scarves & Beach Wear',
    finishNote: 'Block, Screen, Tie-Dye & Digital Print · AZO & PCP Free',
    character: 'Pure, unbleached, chemical-free staple offering daily comfort across garments, bags, and woven accessories.',
    swatchColor: '#988F82',
  },
  {
    id: 'silk',
    name: 'Silk',
    originType: 'Natural Protein Fiber',
    weaveStyle: 'Habotai, Crepe & Twill Weave',
    idealFor: 'Square Scarves, Bandanas (70/70, 100/100) & Luxury Resort Wear',
    finishNote: 'High-Definition Digital & Screen Print · AZO & PCP Free',
    character: 'Refined natural sheen and featherlight elegance tailored for square scarves, bandanas, and occasionwear.',
    swatchColor: '#B89B5E',
  },
  {
    id: 'bamboo',
    name: 'Bamboo',
    originType: 'Regenerated Bamboo Fiber',
    weaveStyle: 'Soft Twill & Gauze Weave',
    idealFor: 'Beach Wear, Lightweight Scarves & Hair Scrunchies',
    finishNote: 'Tie-Dye & Botanical Print Ready · AZO & PCP Free',
    character: 'Cool-touch, breathable, naturally soft fabric ideal for resortwear, beachwear, and everyday essentials.',
    swatchColor: '#7E6548',
  },
  {
    id: 'eucalyptus',
    name: 'Eucalyptus',
    originType: 'Botanical Pulp Fiber',
    weaveStyle: 'Fluid Lyocell Twill',
    idealFor: 'Draped Scarves, Kaflans & Summer Apparel',
    finishNote: 'Water-Conscious Digital Print · AZO & PCP Free',
    character: 'Smooth, cool-draping lyocell-grade natural fiber produced with mindful closed-loop water stewardship.',
    swatchColor: '#6F7F75',
  },
  {
    id: 'rose-petals',
    name: 'Rose Petals',
    originType: 'Botanical Petal Fiber',
    weaveStyle: 'Fine Satin-Touch Botanical Weave',
    idealFor: 'Signature Scarves, Stoles & Scrunchies',
    finishNote: 'Ultra-Soft Skin-Safe Dyeing · AZO & PCP Free',
    character: 'Ultra-soft botanical weave crafted from natural rose cellulose, prized for delicate skin comfort.',
    swatchColor: '#8C4A52',
  },
  {
    id: 'milk-fabric',
    name: 'Milk Fabric',
    originType: 'Casein Bio-Fiber',
    weaveStyle: 'Brushed Cashmere-Touch Weave',
    idealFor: 'All-Season Scarves & Heritage Bandanas',
    finishNote: 'Gentle Pigment & Screen Print · AZO & PCP Free',
    character: 'Supremely smooth, skin-friendly texture with gentle warmth and natural drape for soft apparel.',
    swatchColor: '#A9AA9E',
  },
  {
    id: 'banana',
    name: 'Banana',
    originType: 'Agricultural Bast Fiber',
    weaveStyle: 'Textured Rustic Plain Weave',
    idealFor: 'Beach Mats, Carryalls & Artisanal Scarves',
    finishNote: 'Hand-Loomed & Block Print Ready · AZO & PCP Free',
    character: 'Textured, eco-conscious fiber reclaimed from banana stems with natural strength and organic character.',
    swatchColor: '#8B7155',
  },
  {
    id: 'soybean',
    name: 'Soybean',
    originType: 'Plant Protein Fiber',
    weaveStyle: 'Silky Fluid Jersey & Plain Weave',
    idealFor: 'Resort Beach Wear, Scrunchies & Light Scarves',
    finishNote: 'Soft Botanical Dyeing · AZO & PCP Free',
    character: 'Cashmere-like botanical softness with natural breathability and refined fluid movement.',
    swatchColor: '#816B66',
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    originType: 'Botanical Leaf Fiber',
    weaveStyle: 'Breathable Fine Cambric Weave',
    idealFor: 'Beach Wear, Resort Scarves & Skin-Sensitive Apparel',
    finishNote: 'Soothing Botanical Finish · AZO & PCP Free',
    character: 'Soothing, skin-friendly natural textile finishing crafted for sensitive wear and serene comfort.',
    swatchColor: '#5D7066',
  },
  {
    id: 'corn',
    name: 'Corn',
    originType: 'Plant-Derived Bio-Fiber',
    weaveStyle: 'Crisp Lightweight Plain Weave',
    idealFor: 'Scarves, Resort Cover-Ups & Reusable Bags',
    finishNote: 'Low-Impact Ink Printing · AZO & PCP Free',
    character: 'Soft, lightweight plant-based fiber offering gentle moisture management and biodegradable comfort.',
    swatchColor: '#B5A678',
  },
  {
    id: 'orange',
    name: 'Orange',
    originType: 'Citrus Cellulose Fiber',
    weaveStyle: 'Luminous Silk-Alternative Twill',
    idealFor: 'Boutique Scarves, Scrunchies & Bandanas',
    finishNote: 'Vibrant Digital Print Ready · AZO & PCP Free',
    character: 'Silky, breathable textile spun from citrus byproducts with a cool, fluid handfeel against the skin.',
    swatchColor: '#B86E42',
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    originType: 'Renewable Bagasse Fiber',
    weaveStyle: 'Structured Basket & Canvas Weave',
    idealFor: 'Beach Mats, Woven Carryalls & Resort Accessories',
    finishNote: 'Screen & Block Print Ready · AZO & PCP Free',
    character: 'Innovative plant-derived textile blending low-impact agricultural renewal with crisp, durable structure.',
    swatchColor: '#7A8876',
  },
];

export const CRAFT_TECHNIQUES: CraftTechnique[] = [
  {
    id: 'tie-dye',
    name: 'Tie & Dye',
    summary:
      'Artisan resist-dyeing creating organic tonal gradients and rhythmic heritage patterns without harsh AZO or PCP chemicals.',
    image: IMAGES.heroAtelier,
    imageAlt: 'Artisanal dyed organic textiles draped inside the sunlit Rudra Overseas studio',
  },
  {
    id: 'batik-printing',
    name: 'Batik Printing',
    summary:
      'Traditional wax-resist handwork producing intricate crackled veining and timeless botanical repeats across natural cloth.',
    image: IMAGES.blockBatikPrint,
    imageAlt: 'Traditional hand-printed batik and natural dye craft on organic cotton cloth',
  },
  {
    id: 'block-printing',
    name: 'Block Printing',
    summary:
      'Hand-carved wooden blocks pressed with precision by master printers using deep earth and madder-toned pigments.',
    image: IMAGES.blockBatikPrint,
    imageAlt: 'Artisan hands pressing a carved wooden block onto unbleached cotton fabric',
  },
  {
    id: 'screen-printing',
    name: 'Screen Printing',
    summary:
      'Fine manual screen impressions delivering crisp motif registration and consistent colour depth for export collections.',
    image: IMAGES.feelDifference,
    imageAlt: 'Folded organic printed and woven textiles prepared in warm studio light',
  },
  {
    id: 'embroidery',
    name: 'Embroidery',
    summary:
      'Delicate hand and hand-operated needlework adding dimensional botanical texture, bird motifs, and heirloom detailing.',
    image: IMAGES.embroideryLoom,
    imageAlt: 'Intricate artisan embroidery in maroon, olive, and gold threads on raw linen hoop',
  },
  {
    id: 'digital-printing',
    name: 'Digital Printing',
    summary:
      'High-definition water-conscious printing enabling bespoke multi-tonal artwork on silk, linen, and botanical weaves.',
    image: IMAGES.scarvesApparel,
    imageAlt: 'Botanical printed square silk scarves and resort apparel on travertine stone',
  },
];

export const MEMBERSHIPS: MembershipBody[] = [
  {
    id: 'texprocil',
    acronym: 'TEXPROCIL',
    fullName: 'The Cotton Textiles Export Promotion Council',
    established: 'Est. 1954',
    headquarters: 'Mumbai, Maharashtra (Office in New Delhi)',
    affiliation: 'Sponsored by the Ministry of Textiles, Government of India',
    websiteLabel: 'www.texprocil.org',
    websiteUrl: 'https://www.texprocil.org',
    scope:
      'India’s first Export Promotion Council established after independence, serving as the international representative body for Indian cotton yarns, woven and knitted fabrics, and cotton made-up textiles across global markets.',
    relevanceToRudra:
      'Supports Rudra Overseas in organic cotton sourcing standards, export documentation, and verified international trade outreach.',
  },
  {
    id: 'srtepc',
    acronym: 'SRTEPC',
    fullName: 'The Synthetic & Rayon Textiles Export Promotion Council (now MATEXIL)',
    established: 'Est. 1954',
    headquarters: 'Mumbai, Maharashtra (Regional offices in New Delhi & Surat)',
    affiliation: 'Set up under the Ministry of Textiles, Government of India',
    websiteLabel: 'www.matexil.org',
    websiteUrl: 'https://www.matexil.org',
    scope:
      'Apex council dedicated to promoting Indian synthetic, rayon, regenerated cellulose, and technical textile exports worldwide—now operating as the Manmade and Technical Textiles Export Promotion Council (MATEXIL).',
    relevanceToRudra:
      'Connects our blended, eucalyptus, bamboo, and specialty regenerated botanical weaves with regulated international apparel and scarf buyers.',
  },
  {
    id: 'epch',
    acronym: 'EPCH',
    fullName: 'Export Promotion Council for Handicrafts',
    established: 'Est. 1986',
    headquarters: 'New Delhi, India (EPCH House, Vasant Kunj)',
    affiliation: 'Aegis of the Ministry of Textiles, Government of India',
    websiteLabel: 'epch.in',
    websiteUrl: 'https://epch.in',
    scope:
      'India’s premier non-profit export promotion organisation dedicated to artisan handicrafts, hand-printed bags, woven accessories, home textiles, and traditional Indian craft clusters.',
    relevanceToRudra:
      'Aligns with our artisan hand-block printing, batik, embroidery, jute bags, canvas bags, and coastal accessory exports from Kolkata.',
  },
  {
    id: 'igcc',
    acronym: 'IGCC',
    fullName: 'Indo-German Chamber of Commerce',
    established: 'Est. 1956',
    headquarters: 'Mumbai, Maharashtra (Offices across India including Kolkata & Germany)',
    affiliation: 'Indo-German Bilateral Chamber of Commerce',
    websiteLabel: 'indien.ahk.de',
    websiteUrl: 'https://indien.ahk.de/',
    scope:
      'One of India’s largest bilateral chambers of commerce, fostering transparent trade, business matchmaking, and regulatory dialogue between Indian enterprises and German/European partners.',
    relevanceToRudra:
      'Strengthens Rudra Overseas’ European trade corridor alongside our branch presence in Denmark and compliance with European AZO & PCP free textile norms.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'dinki-kumari',
    name: 'Dinki Kumari',
    initials: 'DK',
    role: 'Co-Founder',
    focus: 'Strategic leadership, international buyer partnerships, and ethical export stewardship from Kolkata.',
  },
  {
    id: 'akshita-lathi',
    name: 'Akshita Lathi',
    initials: 'AL',
    role: 'Merchandiser',
    focus: 'Sampling coordination, buyer specifications, and timely global shipment execution.',
  },
  {
    id: 'pranitha',
    name: 'Pranitha',
    initials: 'PR',
    role: 'Merchandiser',
    focus: 'Vendor sourcing, organic fabric compliance, and end-to-end order lifecycle management.',
  },
  {
    id: 'mandeepa',
    name: 'Mandeepa',
    initials: 'MA',
    role: 'Designer',
    focus: 'Surface ornamentation, print direction, and bespoke seasonal collection curation.',
  },
  {
    id: 'ishika',
    name: 'Ishika',
    initials: 'IS',
    role: 'Designer / Merchandiser',
    focus: 'Bridging textile design concepts with production sampling and international client briefs.',
  },
];
