import { SITE_IMAGES } from './ecologyData';

export type InsightCategory =
  | 'Bat Surveys'
  | 'Biodiversity Net Gain'
  | 'Protected Species'
  | 'Seasonal Guidance';

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  publishedDate: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  relatedService: string;
  keyTakeaways: string[];
  sections: InsightSection[];
}

export const INSIGHT_CATEGORIES: ('All' | InsightCategory)[] = [
  'All',
  'Bat Surveys',
  'Biodiversity Net Gain',
  'Protected Species',
  'Seasonal Guidance',
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'bat-roost-potential-suitability-categories',
    title: 'Bat Roost Potential Suitability Categories Explained',
    category: 'Bat Surveys',
    publishedDate: 'April 2026',
    readTime: '5 min read',
    author: 'Giles Manners',
    authorRole: 'Director · MCIEEM, CEnv',
    excerpt:
      'How Preliminary Roost Assessments categorise buildings and trees under Bat Conservation Trust 4th Edition guidelines—and what each rating means for your planning programme.',
    image: SITE_IMAGES.batSurvey,
    imageAlt: 'Traditional weathered Yorkshire sandstone barn gable and deciduous woodland at dusk',
    relatedService: 'Bat Surveys',
    keyTakeaways: [
      'Preliminary Roost Assessments (PRAs) can be undertaken at any time of year on buildings and trees.',
      'Suitability categories (Negligible, Low, Moderate, High) determine how many dusk/dawn emergence surveys are required between May and September.',
      'Commissioning a PRA over autumn or winter avoids losing a full calendar year if follow-up emergence visits are triggered.',
    ],
    sections: [
      {
        heading: 'Why Preliminary Roost Assessments come first',
        paragraphs: [
          'Before any demolition, re-roofing, barn conversion, loft conversion, or mature tree felling takes place, local planning authorities usually require a Preliminary Roost Assessment (PRA). Carried out during daylight hours by a licensed bat ecologist, a PRA inspects external fabric, roof voids, mortar gaps, and surrounding foraging habitat to assess whether bats could roost in the structure.',
          'Following the Bat Conservation Trust (BCT) Good Practice Guidelines (4th Edition), each structure or tree is assigned a suitability category that directly governs whether further nocturnal survey effort is legally required.',
        ],
      },
      {
        heading: 'Understanding the four suitability categories',
        paragraphs: [
          'Suitability is judged both on physical features (such as slipped slates, lifted lead flashing, hanging tiles, timber mortise joints, or cavities in stone walls) and on landscape connectivity to hedgerows, woodland, and watercourses.',
        ],
        bullets: [
          'Negligible Suitability: No obvious Potential Roost Features (PRFs) or completely sealed modern construction with poor commuting habitat. Typically no further emergence surveys required.',
          'Low Suitability: One or more minor features capable of supporting opportunistic or individual bats, but unlikely to host a maternity roost. Usually requires 1 dusk emergence survey between May and August.',
          'Moderate Suitability: Several accessible roosting features connected to good foraging habitat, capable of supporting smaller roosts or multiple species. Requires 2 dusk/dawn surveys between May and September (at least one in May–August).',
          'High Suitability: Extensive crevices, traditional open roof voids, or confirmed field signs (droppings, feeding remains, staining) adjacent to prime rural habitat. Requires 3 dusk/dawn surveys spaced at least 3 weeks apart between May and September.',
        ],
      },
      {
        heading: 'How to protect your project timeline',
        paragraphs: [
          'Because nocturnal emergence surveys can only take place during the active bat season (May to September), discovering Moderate or High suitability in October can delay planning determination until the following summer. Booking a PRA early in the design phase allows our team to schedule emergence visits immediately in May—and, where roosts are confirmed, prepare a Natural England European Protected Species or Bat Low Impact Class Licence in parallel with architectural detailing.',
        ],
      },
    ],
  },
  {
    slug: 'bng-exemptions-guide',
    title: 'BNG Exemptions: Does Your Planning Application Qualify?',
    category: 'Biodiversity Net Gain',
    publishedDate: 'March 2026',
    readTime: '4 min read',
    author: 'Jake Walker',
    authorRole: 'Principal Ecologist & Associate Director',
    excerpt:
      'Not every development is subject to mandatory 10% Biodiversity Net Gain. Here is how to check statutory exemptions early—and avoid validation hold-ups with local councils.',
    image: SITE_IMAGES.bngHabitat,
    imageAlt: 'Yorkshire wildflower meadow margin and newly established wildlife pond delivering Biodiversity Net Gain',
    relatedService: 'Biodiversity Net Gain',
    keyTakeaways: [
      'Statutory 10% BNG applies to most major and small-site permissions in England under the Environment Act 2021, but specific statutory exemptions exist.',
      'Even where an exemption applies, planning applications must submit a clear written justification to pass local authority validation.',
      'Protected species legislation and local wildlife policies still apply in full on BNG-exempt sites.',
    ],
    sections: [
      {
        heading: 'Checking exemptions before commissioning metric work',
        paragraphs: [
          'Since mandatory Biodiversity Net Gain took effect for both major and small sites across England, many landowners assume every rural or residential scheme requires a full DEFRA Statutory Biodiversity Metric and a 30-year Habitat Management and Monitoring Plan. In practice, several defined categories are exempt—provided the exemption is accurately evidenced at submission.',
        ],
      },
      {
        heading: 'Primary statutory BNG exemptions',
        paragraphs: [
          'Under current DEFRA guidance, the most common exemptions we encounter across North Yorkshire planning applications include:',
        ],
        bullets: [
          'De Minimis Exemption: Developments that do not impact any priority habitat and impact less than 25 square metres of on-site habitat (or less than 5 metres of linear habitat such as hedgerow). Sealed tarmac, concrete yards, and existing building footprints score zero distinctiveness.',
          'Householder Applications: Extensions, domestic outbuildings, and alterations submitted as householder planning applications.',
          'Self-Build and Custom Build: Developments comprising no more than 9 dwellings on a site of 0.5 hectares or less, where every dwelling is genuinely self-build or custom build secured by planning condition or legal agreement.',
          'Biodiversity Gain Sites & High-Speed Rail / Urgent Crown works: Projects undertaken specifically to fulfil off-site BNG obligations for another development.',
        ],
      },
      {
        heading: 'Why an early ecological check still pays off',
        paragraphs: [
          'The de minimis threshold is easily tripped by an overlooked grass verge, scrub patch, or short length of hedgerow opened for a new visibility splay. A rapid desk review or baseline walkover confirms whether your boundary red line genuinely qualifies for exemption—or, if BNG does apply, how modest layout tweaks can deliver the required +10% gain entirely on site without buying costly off-site units.',
        ],
      },
    ],
  },
  {
    slug: 'benefits-of-habitat-surveying-in-winter',
    title: 'The Benefits of Habitat Surveying in Winter',
    category: 'Seasonal Guidance',
    publishedDate: 'March 2026',
    readTime: '4 min read',
    author: 'Alice Brown',
    authorRole: 'Senior Ecologist',
    excerpt:
      'Many developers pause ecological work between November and March. In reality, winter is one of the smartest times of year to start site appraisals and protect your build programme.',
    image: SITE_IMAGES.hero,
    imageAlt: 'North Yorkshire rural landscape with dry-stone wall, hedgerow and open pasture in soft morning light',
    relatedService: 'PEA & EcIA',
    keyTakeaways: [
      'Preliminary Ecological Appraisals (PEAs), building & tree PRAs, and badger sett surveys can all be carried out effectively through winter.',
      'Reduced vegetation cover in winter makes badger setts, stone crevices, tree cavities, and boundary features far easier to inspect.',
      'Early winter scoping ensures spring eDNA, breeding bird, and May bat emergence surveys are booked before peak seasonal demand.',
    ],
    sections: [
      {
        heading: 'Why waiting until spring creates unnecessary bottlenecks',
        paragraphs: [
          'Ecological consultancies across the UK face their heaviest demand between April and August, when statutory windows for Great Crested Newt eDNA, breeding birds, reptiles, and nocturnal bat emergence all overlap. Commissioning a Preliminary Ecological Appraisal in late spring often means missing the 30 June eDNA cut-off or struggling to fit three spaced bat surveys into a single summer.',
        ],
      },
      {
        heading: 'What can be surveyed better in winter?',
        paragraphs: [
          'Far from being a dead period, November through February offers clear technical advantages on many rural and edge-of-settlement sites:',
        ],
        bullets: [
          'Tree & Building Bat Scoping: With deciduous leaves fallen, woodpecker holes, hazard beams, lifted bark, and roof-edge crevices are fully visible from ground level.',
          'Badger Sett Mapping: Dormant bracken, nettles, and bramble expose sett entrances, spoil heaps, and mammal runs that are easily concealed in July.',
          'Preliminary Ecological Appraisals & BNG Feasibility: Early UKHab scoping flags high-distinctiveness habitats and potential off-site unit exposure while masterplans are still flexible.',
          'Hedgerow & Scrub Clearance: Where site clearance is already consented, winter falls safely outside the main bird nesting season (March to August).',
        ],
      },
      {
        heading: 'Planning a winter-to-spring roadmap',
        paragraphs: [
          'If a site does contain species-rich grassland requiring summer botanical verification for a Statutory BNG Metric, a winter scoping visit still establishes the constraints map and locks in a swift May/June botanical follow-up—keeping your architects and planning consultants moving without guesswork.',
        ],
      },
    ],
  },
  {
    slug: 'developing-with-nature-hedgehogs',
    title: 'Developing with Nature: Practical Measures for Hedgehogs',
    category: 'Protected Species',
    publishedDate: 'March 2026',
    readTime: '4 min read',
    author: 'Rachel Boulton',
    authorRole: 'Consultant Ecologist',
    excerpt:
      'Hedgehogs are a Priority Species under Section 41 of the NERC Act. Simple, low-cost design details can satisfy local planning biodiversity conditions and help populations recover.',
    image: SITE_IMAGES.barnProject,
    imageAlt: 'Restored North Yorkshire stone barn surrounded by native wildflower borders and dry-stone boundary wall',
    relatedService: 'Protected Species',
    keyTakeaways: [
      'Hedgehogs roam up to 2 km per night—solid close-boarded fences sever crucial foraging corridors across new estates.',
      'Adding 13cm × 13cm hedgehog highways at the base of garden fences is inexpensive and widely favoured by local planning ecologists.',
      'Sympathetic construction housekeeping (covering open trenches, checking brash piles before burning or chipping) prevents avoidable harm.',
    ],
    sections: [
      {
        heading: 'Why local authorities increasingly ask for hedgehog measures',
        paragraphs: [
          'The West European hedgehog (Erinaceus europaeus) has suffered significant declines across rural and suburban Britain due to habitat fragmentation, road mortality, and loss of hedgerow connectivity. Listed as a Species of Principal Importance under Section 41 of the Natural Environment and Rural Communities (NERC) Act 2006, hedgehogs are a routine material consideration in local planning biodiversity checklists.',
        ],
      },
      {
        heading: 'Low-cost measures that fit seamlessly into site layouts',
        paragraphs: [
          'Whether you are converting a single rural barn or delivering a 50-home residential estate, proportionate hedgehog enhancements add negligible build cost while demonstrating genuine biodiversity compliance:',
        ],
        bullets: [
          'Install 13cm × 13cm “hedgehog highways” cut into the base of gravel boards and boundary fencing, marked with small durable plates so future residents keep them clear.',
          'Retain native boundary hedgerows and specify native shrub understorey planting rather than sterile ornamental borders.',
          'Incorporate gentle sloping exit ramps or mammal ladders inside SuDS attenuation ponds and wildlife water features.',
          'Adopt a Construction Environmental Management Plan (CEMP) covering open excavations overnight and hand-checking log or leaf piles before clearance.',
        ],
      },
    ],
  },
  {
    slug: 'species-spotlight-blackthorn',
    title: 'Species Spotlight: Blackthorn (Prunus spinosa)',
    category: 'Seasonal Guidance',
    publishedDate: 'February 2026',
    readTime: '3 min read',
    author: 'Heather Castle',
    authorRole: 'Consultant Ecologist',
    excerpt:
      'One of the earliest white blossoms to brighten North Yorkshire hedgerows, blackthorn plays an outsized role in UKHab hedgerow condition scores and spring pollinator survival.',
    image: SITE_IMAGES.blackthornHedgerow,
    imageAlt: 'Wild British blackthorn Prunus spinosa hedgerow in early white spring blossom in North Yorkshire',
    relatedService: 'Botanical & UKHab',
    keyTakeaways: [
      'Blackthorn flowers on bare dark wood in March and April—before its leaves emerge—providing vital early nectar for emerging bumblebees and solitary bees.',
      'Dense, spiny thickets offer prime nesting cover for farmland birds including bullfinch, yellowhammer, and dunnock.',
      'Including blackthorn in native mixed hedgerow planting directly boosts species-richness scores in Statutory BNG assessments.',
    ],
    sections: [
      {
        heading: 'Field identification in early spring',
        paragraphs: [
          'Frequently confused with hawthorn later in the year, blackthorn (Prunus spinosa) is unmistakable in late March and April: clouds of five-petalled snow-white flowers burst directly along dark, blackish-brown spiny twigs before the small oval leaves unfurl. By autumn, those blossoms develop into dusty blue-black sloes prized by thrushes and winter-foraging mammals.',
        ],
      },
      {
        heading: 'Ecological value in Yorkshire landscapes and BNG designs',
        paragraphs: [
          'Across the Vale of York, Hambleton, and Ryedale, blackthorn is a cornerstone component of native species-rich hedgerows. Its dense, thorny structure shields nesting songbirds from predators, supports over 100 insect species—including the brown and black hairstreak butterflies further south—and anchors wildlife commuting routes used by pipistrelle and brown long-eared bats.',
          'When specifying new hedgerows for a Biodiversity Gain Plan or 30-year HMMP, pairing hawthorn with blackthorn, hazel, dog rose, field maple, and holly creates a resilient multi-species hedge capable of reaching Good condition under the DEFRA Statutory Metric.',
        ],
      },
    ],
  },
  {
    slug: 'a-winter-of-barn-owl-study',
    title: 'A Winter of Barn Owl Study: Strengthening Our BOESS Practice',
    category: 'Protected Species',
    publishedDate: 'January 2026',
    readTime: '4 min read',
    author: 'MAB Ecology Team',
    authorRole: 'Thirsk Office · North Yorkshire',
    excerpt:
      'Reflections from our team completing Barn Owl Ecology, Survey and Conservation (BOESS) training with The Barn Owl Trust—and how it sharpens our rural building assessments.',
    image: SITE_IMAGES.barnOwlRural,
    imageAlt: 'Wild British barn owl perched on a weathered oak timber beam inside a Yorkshire stone barn',
    relatedService: 'Protected Species',
    keyTakeaways: [
      'Barn owls enjoy the highest level of bird protection in the UK under Schedule 1 of the Wildlife and Countryside Act 1981.',
      'Early detection of pellets, down feathers, and whitewash splashing enables proportionate mitigation before barn conversion designs are fixed.',
      'Purpose-built integral barn owl lofts or pole-mounted nest boxes installed at least 30 days before works begin maintain breeding continuity.',
    ],
    sections: [
      {
        heading: 'Why specialist Barn Owl training matters in North Yorkshire',
        paragraphs: [
          'Traditional stone barns, field-edge granaries, and timber-framed outbuildings across North Yorkshire are classic roosting and nesting sites for barn owls (Tyto alba). Because the species is protected under Schedule 1 of the Wildlife and Countryside Act 1981, it is an offence not only to damage an active nest, but also to intentionally or recklessly disturb nesting birds or dependent young.',
          'Over winter, our ecological consultants completed specialist Barn Owl Ecology, Survey and Conservation (BOESS) training with The Barn Owl Trust to ensure our field protocols, evidence interpretation, and architectural mitigation designs reflect the latest national guidance.',
        ],
      },
      {
        heading: 'Integrating Barn Owl provision into barn conversions',
        paragraphs: [
          'Finding barn owl signs does not prevent a sympathetic agricultural conversion. When assessed early alongside bat scoping, our team works with architects to integrate quiet, dark gable owl boxes or nearby tree/pole boxes facing open rough-grassland hunting corridors—installed well ahead of renovation works so birds transition smoothly without halting construction.',
        ],
      },
    ],
  },
];
