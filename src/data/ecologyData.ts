export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  planningContext: string;
  deliverables: string[];
  seasonalNote: string;
  turnaround: string;
  standards: string;
}

export type SurveyAvailability = 'optimal' | 'suboptimal' | 'unsuitable';

export interface SurveyScheduleItem {
  id: string;
  species: string;
  category: 'bats-birds' | 'mammals-amphibians' | 'habitats';
  categoryLabel: string;
  summary: string;
  legalFramework: string;
  planningTip: string;
  months: SurveyAvailability[]; // 12 entries: Jan (0) to Dec (11)
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  sector: string;
  headlineMetric: string;
  metricContext: string;
  challenge: string;
  approach: string;
  outcome: string;
  servicesUsed: string[];
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organisation: string;
  projectType: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  focus: string;
  initials: string;
}

export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_yorkshire_meadow_1796718011925.jpg',
  batSurvey: '/src/assets/images/service_bat_survey_1796718013719.jpg',
  bngHabitat: '/src/assets/images/service_bng_habitat_1796718014420.jpg',
  barnProject: '/src/assets/images/project_barn_conversion_1796718013540.jpg',
  wetlandProject: '/src/assets/images/project_woodland_wetland_1796718015793.jpg',
  blackthornHedgerow: '/src/assets/images/insights_blackthorn_hedgerow_1796718971440.jpg',
  barnOwlRural: '/src/assets/images/insights_barn_owl_rural_1796718973725.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'MAB Environment & Ecology Ltd',
  shortName: 'MAB Ecology',
  established: '2000',
  phone: '01845 574125',
  phoneHref: 'tel:+441845574125',
  email: 'info@mab-ecology.co.uk',
  emailHref: 'mailto:info@mab-ecology.co.uk',
  addressLine1: '11a Kirkgate, Thirsk',
  addressLine2: 'North Yorkshire, YO7 1PQ',
  regionSummary: 'Thirsk, North Yorkshire · Serving Yorkshire & the UK',
  accreditationSummary: 'CIEEM Registered Practice',
} as const;

export const HERO_METRICS = [
  {
    value: '25+ Years',
    label: 'Independent practice',
    detail: 'Advising planners & developers since 2000',
  },
  {
    value: '10% BNG',
    label: 'Statutory metric delivery',
    detail: 'UKHab baselines & 30-year HMMPs',
  },
  {
    value: 'CIEEM',
    label: 'Registered practice',
    detail: 'Bat Mitigation Class & Earned Recognition',
  },
  {
    value: '48 Hours',
    label: 'Fee proposal turnaround',
    detail: 'Clear scope, timing & fixed fees',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'bat-surveys',
    number: '01',
    title: 'Bat Surveys & Licensing',
    shortTitle: 'Bat Surveys',
    summary:
      'From Preliminary Roost Assessments on barns and trees through dusk/dawn emergence surveys to Natural England European Protected Species (EPS) and Low Impact Class Licences.',
    featured: true,
    image: SITE_IMAGES.batSurvey,
    imageAlt: 'Traditional weathered Yorkshire stone barn and woodland edge at twilight for bat survey assessment',
    planningContext:
      'Required whenever demolition, re-roofing, barn conversion, loft works, or tree felling affects structures with bat roosting potential.',
    deliverables: [
      'Preliminary Roost Assessment (PRA) of buildings & mature trees',
      'Dusk emergence & dawn re-entry activity surveys using thermal & acoustic kit',
      'Automated static detector transect & foraging studies',
      'Natural England EPS mitigation licences, BLICL & Earned Recognition registrations',
      'Pragmatic mitigation design & Ecological Clerk of Works (ECoW) supervision',
    ],
    seasonalNote:
      'PRAs run year-round. Active dusk/dawn emergence surveys take place May to September (peak May–August).',
    turnaround: 'PRA reports issued within 5–10 working days of site inspection',
    standards: 'Bat Conservation Trust (BCT) Good Practice Guidelines (4th Edition)',
  },
  {
    id: 'biodiversity-net-gain',
    number: '02',
    title: 'Biodiversity Net Gain (BNG)',
    shortTitle: 'Biodiversity Net Gain',
    summary:
      'End-to-end statutory 10% Biodiversity Net Gain compliance—covering baseline UKHab mapping, DEFRA Statutory Metric calculations, Biodiversity Gain Plans, and 30-year management plans.',
    featured: true,
    image: SITE_IMAGES.bngHabitat,
    imageAlt: 'Restored British wildflower meadow, wildlife pond and native hedgerow delivering Biodiversity Net Gain',
    planningContext:
      'Mandatory under the Environment Act 2021 for major and small-site planning applications in England unless formally exempt.',
    deliverables: [
      'Baseline UK Habitat Classification (UKHab) & condition assessment',
      'Statutory Biodiversity Metric & Small Sites Metric calculations',
      'Design-stage feasibility advice to retain high-distinctiveness habitats on site',
      'Biodiversity Gain Plan (BGP) for pre-commencement condition discharge',
      '30-year Habitat Management and Monitoring Plans (HMMP)',
    ],
    seasonalNote:
      'Initial feasibility & baseline mapping possible year-round; optimal botanical condition scoring runs April to September.',
    turnaround: 'Baseline metric & feasibility options delivered within 10 working days',
    standards: 'Environment Act 2021 · DEFRA Statutory Biodiversity Metric · UKHab v2',
  },
  {
    id: 'ecological-appraisals',
    number: '03',
    title: 'Ecological Appraisals (PEA & EcIA)',
    shortTitle: 'PEA & EcIA',
    summary:
      'Early-stage Preliminary Ecological Appraisals to de-risk land purchases and planning validation, scaling up to full Ecological Impact Assessments and Habitat Regulations Assessments.',
    planningContext:
      'Essential first step for residential allocations, rural commercial schemes, solar/energy projects, and local authority validation checklists.',
    deliverables: [
      'Desk study & biological records search (NEYEDC and regional record centres)',
      'Extended walkover habitat survey & protected species scoping',
      'Preliminary Ecological Appraisal (PEA) with clear constraints mapping',
      'Full Ecological Impact Assessment (EcIA) chapters for planning submission',
      'Habitat Regulations Assessment (HRA) screening for European designated sites',
    ],
    seasonalNote:
      'Walkover PEAs can be commissioned year-round; early winter scoping ensures spring survey windows are never missed.',
    turnaround: '7–10 working days following receipt of biological records',
    standards: 'CIEEM Guidelines for Preliminary Ecological Appraisal & EcIA',
  },
  {
    id: 'protected-species',
    number: '04',
    title: 'Protected Species Surveys',
    shortTitle: 'Protected Species',
    summary:
      'Targeted presence/absence surveys, eDNA sampling, impact assessments, and licensing strategies for Great Crested Newts, Barn Owls, Badgers, Breeding Birds, Reptiles, Otters, and Water Voles.',
    planningContext:
      'Triggered where habitats on or adjacent to a site—such as ponds, watercourses, agricultural buildings, or rough grassland—could support legally protected wildlife.',
    deliverables: [
      'Great Crested Newt Habitat Suitability Index (HSI) & pond eDNA testing',
      'Barn Owl building & tree nesting assessments (BOESS trained surveyors)',
      'Badger sett mapping, bait-marking & Natural England closure licensing',
      'Breeding bird territory mapping & nesting bird pre-clearance checks',
      'Water vole, otter & reptile presence surveys with proportionate mitigation',
    ],
    seasonalNote:
      'Strictly governed by biological seasons—e.g. GCN eDNA runs mid-April to June; breeding birds March to July.',
    turnaround: 'Survey reports aligned to planning determination deadlines',
    standards: 'Natural England Standing Advice · Wildlife & Countryside Act 1981',
  },
  {
    id: 'botanical-habitat',
    number: '05',
    title: 'Botanical & UKHab Surveys',
    shortTitle: 'Botanical & UKHab',
    summary:
      'Detailed vegetation classification, National Vegetation Classification (NVC) surveys, hedgerow assessments, and long-term estate habitat restoration specifications.',
    planningContext:
      'Supports Biodiversity Net Gain condition verification, hedgerow removal notices, rural estate stewardship, and sensitive grassland or woodland sites.',
    deliverables: [
      'UKHab habitat mapping & GIS-ready spatial datasets',
      'National Vegetation Classification (NVC) botanical surveys',
      'Important Hedgerow assessments under the Hedgerow Regulations 1997',
      'Invasive non-native species (INNS) mapping and eradication method statements',
      'Practical native seed mix & woodland planting specifications',
    ],
    seasonalNote:
      'Optimal botanical identification window runs May to August when diagnostic flora are in flower.',
    turnaround: '10 working days with GIS shapefiles and habitat condition tables',
    standards: 'UKHab Classification v2.0 · JNCC NVC Methodology',
  },
  {
    id: 'management-monitoring-plans',
    number: '06',
    title: 'Management & Monitoring Plans (HMMP & BEMP)',
    shortTitle: 'HMMP & BEMP',
    summary:
      'Practical 30-year Habitat Management and Monitoring Plans (HMMP) and Biodiversity Enhancement Management Plans (BEMP) that satisfy statutory BNG conditions and guide long-term stewardship.',
    planningContext:
      'Required for discharging Biodiversity Net Gain pre-commencement conditions, Section 106 agreements, and long-term landscape management commitments.',
    deliverables: [
      '30-year Habitat Management and Monitoring Plans (HMMP) aligned to Natural England templates',
      'Biodiversity Enhancement Management Plans (BEMP) & Landscape Ecological Management Plans (LEMP)',
      'Year-by-year maintenance schedules for grassland, hedgerows, ponds, and woodland',
      'Clear ecological monitoring milestones, remedial triggers, and landowner handover guides',
      'Ongoing post-development ecological monitoring visits and compliance reporting',
    ],
    seasonalNote:
      'Plans can be drafted year-round once the landscape masterplan and BNG metric are agreed; monitoring visits occur in summer.',
    turnaround: '10–15 working days from receipt of final landscape drawings',
    standards: 'Natural England HMMP Guidance · BS 42020 Biodiversity Code of Practice',
  },
];

export const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const SURVEY_CALENDAR: SurveyScheduleItem[] = [
  {
    id: 'bat-pra',
    species: 'Bats — Preliminary Roost Assessment',
    category: 'bats-birds',
    categoryLabel: 'Bats & Birds',
    summary: 'Internal and external inspection of buildings and trees for roosting potential and field signs.',
    legalFramework: 'Conservation of Habitats and Species Regulations 2017',
    planningTip: 'Book over autumn or winter so any follow-up emergence surveys can be scheduled immediately for May.',
    months: [
      'optimal', 'optimal', 'optimal', 'optimal', 'optimal', 'optimal',
      'optimal', 'optimal', 'optimal', 'optimal', 'optimal', 'optimal',
    ],
  },
  {
    id: 'bat-emergence',
    species: 'Bats — Dusk & Dawn Emergence Surveys',
    category: 'bats-birds',
    categoryLabel: 'Bats & Birds',
    summary: 'Nocturnal presence/absence surveys using thermal imaging cameras and full-spectrum acoustic detectors.',
    legalFramework: 'BCT Good Practice Guidelines (4th Ed.) · EPS Licensing',
    planningTip: 'Survey effort ranges from 1 to 3 visits spaced at least 2–3 weeks apart during warm, dry evenings.',
    months: [
      'unsuitable', 'unsuitable', 'unsuitable', 'suboptimal', 'optimal', 'optimal',
      'optimal', 'optimal', 'suboptimal', 'unsuitable', 'unsuitable', 'unsuitable',
    ],
  },
  {
    id: 'barn-owl',
    species: 'Barn Owls — Roost & Nest Assessment',
    category: 'bats-birds',
    categoryLabel: 'Bats & Birds',
    summary: 'Inspection of rural barns, outbuildings, and hollow trees for pellets, feathers, and active nests.',
    legalFramework: 'Schedule 1 — Wildlife and Countryside Act 1981',
    planningTip: 'Assessments run year-round, but renovation works must avoid active nesting periods (typically March–August).',
    months: [
      'optimal', 'optimal', 'suboptimal', 'suboptimal', 'suboptimal', 'suboptimal',
      'suboptimal', 'suboptimal', 'optimal', 'optimal', 'optimal', 'optimal',
    ],
  },
  {
    id: 'breeding-birds',
    species: 'Breeding Birds — Territory & Nest Checks',
    category: 'bats-birds',
    categoryLabel: 'Bats & Birds',
    summary: 'Early-morning transect surveys to map nesting species and advise on site clearance timings.',
    legalFramework: 'Wildlife and Countryside Act 1981 (Part 1)',
    planningTip: 'Plan hedgerow and scrub clearance between September and February to avoid nesting season delays.',
    months: [
      'unsuitable', 'unsuitable', 'suboptimal', 'optimal', 'optimal', 'optimal',
      'suboptimal', 'unsuitable', 'unsuitable', 'unsuitable', 'unsuitable', 'unsuitable',
    ],
  },
  {
    id: 'gcn-edna',
    species: 'Great Crested Newts — Pond eDNA & HSI',
    category: 'mammals-amphibians',
    categoryLabel: 'Mammals & Amphibians',
    summary: 'Water sampling for laboratory eDNA analysis alongside Habitat Suitability Index scoring of ponds within 500m.',
    legalFramework: 'Habitats Regulations 2017 · Natural England District Licensing',
    planningTip: 'Strict statutory eDNA window closes 30 June. Missing it can defer pond clearance decisions by 10 months.',
    months: [
      'unsuitable', 'unsuitable', 'suboptimal', 'optimal', 'optimal', 'optimal',
      'unsuitable', 'unsuitable', 'unsuitable', 'unsuitable', 'unsuitable', 'unsuitable',
    ],
  },
  {
    id: 'badgers',
    species: 'Badgers — Sett & Activity Surveys',
    category: 'mammals-amphibians',
    categoryLabel: 'Mammals & Amphibians',
    summary: 'Mapping of main, annex, and outlier setts with trail camera monitoring and mitigation licensing.',
    legalFramework: 'Protection of Badgers Act 1992',
    planningTip: 'Low winter vegetation gives the clearest visibility; licensed sett closures are restricted to July–November.',
    months: [
      'optimal', 'optimal', 'optimal', 'optimal', 'suboptimal', 'suboptimal',
      'suboptimal', 'suboptimal', 'suboptimal', 'optimal', 'optimal', 'optimal',
    ],
  },
  {
    id: 'otter-water-vole',
    species: 'Otters & Water Voles — Watercourse Survey',
    category: 'mammals-amphibians',
    categoryLabel: 'Mammals & Amphibians',
    summary: 'Riparian bank inspections for burrows, latrines, feeding stations, spraints, and holt sites.',
    legalFramework: 'Wildlife & Countryside Act 1981 · Habitats Regulations 2017',
    planningTip: 'Two visits (spring and late summer) are normally required for water voles along ditches, becks, and rivers.',
    months: [
      'unsuitable', 'unsuitable', 'suboptimal', 'optimal', 'optimal', 'optimal',
      'optimal', 'optimal', 'optimal', 'suboptimal', 'unsuitable', 'unsuitable',
    ],
  },
  {
    id: 'reptiles',
    species: 'Reptiles — Presence & Translocation',
    category: 'mammals-amphibians',
    categoryLabel: 'Mammals & Amphibians',
    summary: 'Deployment of artificial refugia mats across rough grassland, brownfield, and heath edges.',
    legalFramework: 'Wildlife and Countryside Act 1981 (Section 9)',
    planningTip: 'Requires 7 checks in mild weather (10–18°C); peak detectability is April–May and September.',
    months: [
      'unsuitable', 'unsuitable', 'suboptimal', 'optimal', 'optimal', 'suboptimal',
      'suboptimal', 'suboptimal', 'optimal', 'suboptimal', 'unsuitable', 'unsuitable',
    ],
  },
  {
    id: 'ukhab-bng',
    species: 'UKHab, Botanical & BNG Condition Assessment',
    category: 'habitats',
    categoryLabel: 'Habitats & BNG',
    summary: 'Mapping of habitat parcels, botanical indicator species, and condition scoring for the Statutory BNG Metric.',
    legalFramework: 'Environment Act 2021 · DEFRA Statutory Biodiversity Metric',
    planningTip: 'Scoping and preliminary metric estimates run all year; summer verification confirms grassland distinctiveness.',
    months: [
      'suboptimal', 'suboptimal', 'suboptimal', 'optimal', 'optimal', 'optimal',
      'optimal', 'optimal', 'optimal', 'suboptimal', 'suboptimal', 'suboptimal',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'hambleton-barn-conversion',
    title: 'Listed Agricultural Barn Conversion',
    location: 'Hambleton, North Yorkshire',
    sector: 'Rural Residential & Heritage',
    headlineMetric: '6-Week Licence Turnaround',
    metricContext: 'Natural England Bat Low Impact Class Licence registered without delaying the autumn build start',
    challenge:
      'Preliminary roost inspection of a 19th-century sandstone range identified brown long-eared and common pipistrelle bat roosts alongside historic barn owl use.',
    approach:
      'Completed three dusk/dawn emergence surveys using thermal imaging, designed integrated ridge-tile and gable roost cavities with the project architect, and submitted under MAB’s Earned Recognition / BLICL framework.',
    outcome:
      'Full planning permission and Natural England mitigation registration secured ahead of contractor mobilisation, with zero unbudgeted redesigns to the structural timber roof.',
    servicesUsed: ['Bat Surveys & Licensing', 'Barn Owl Assessment', 'ECoW Supervision'],
    image: SITE_IMAGES.barnProject,
    imageAlt: 'Restored North Yorkshire stone barn conversion framed by native wildflowers and dry-stone walling',
  },
  {
    id: 'vale-of-york-residential',
    title: '38-Unit Residential Scheme & Statutory BNG',
    location: 'Vale of York',
    sector: 'Residential Development',
    headlineMetric: '+14.2% Net Habitat Gain',
    metricContext: 'Delivered 100% on-site via SuDS wetland basins and species-rich grassland margins—avoiding off-site unit costs',
    challenge:
      'A 2.4-hectare semi-improved pasture allocation required statutory 10% Biodiversity Net Gain alongside pond eDNA screening for Great Crested Newts within 250m.',
    approach:
      'Worked directly with the masterplanners during RIBA Stage 2 to retain perimeter mature hedgerows, convert attenuation basins into wildlife ponds, and produce a 30-year HMMP.',
    outcome:
      'Cleared North Yorkshire Council ecology validation on first submission, saving the developer an estimated £68,000 in off-site biodiversity unit purchases.',
    servicesUsed: ['Biodiversity Net Gain', 'UKHab Survey', 'Great Crested Newt eDNA'],
    image: SITE_IMAGES.bngHabitat,
    imageAlt: 'Yorkshire Biodiversity Net Gain wildflower meadow margin and newly established attenuation pond',
  },
  {
    id: 'north-york-moors-estate',
    title: 'Rural Estate Wetland & Infrastructure Upgrade',
    location: 'North York Moors Fringes',
    sector: 'Land Management & Infrastructure',
    headlineMetric: 'Zero Condition Delays',
    metricContext: 'All ecological pre-commencement conditions discharged in a single package across 14 hectares',
    challenge:
      'Proposed estate track upgrades, bridge repair, and farm reservoir works intersected riparian corridors with potential otter, water vole, and breeding bird constraints.',
    approach:
      'Scheduled an integrated spring/summer survey calendar covering watercourse mammals, botanical NVC plots, and badgers, producing a single unified EcIA and construction method statement.',
    outcome:
      'Approved smoothly by the National Park planning authority with proportionate seasonal working windows and enhanced marginal wetland planting.',
    servicesUsed: ['Ecological Impact Assessment', 'Watercourse Mammal Surveys', 'Botanical NVC'],
    image: SITE_IMAGES.wetlandProject,
    imageAlt: 'Clear North Yorkshire rural pond and deciduous oak woodland margin surveyed for wetland species',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Before appointing MAB, a previous scheme had stalled over late bat survey triggers. Giles and Jake mapped out our exact seasonal milestones in week one, coordinated directly with our architect, and secured our class licence cleanly before groundworks.',
    author: 'Richard Bramwell',
    role: 'Associate Director',
    organisation: 'Bramwell & Reid Architects, York',
    projectType: 'Rural barn conversions & listed refurbishments',
  },
  {
    id: 't2',
    quote:
      'Their early BNG feasibility work paid for itself several times over. By tweaking our boundary landscaping and SuDS pond specification prior to submission, we hit +14% habitat gain on site and discharged our planning conditions without friction.',
    author: 'Claire Thornton',
    role: 'Senior Land & Planning Manager',
    organisation: 'Woldsview Homes, North Yorkshire',
    projectType: 'Medium-scale residential allocations',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'giles-manners',
    name: 'Giles Manners',
    role: 'Director',
    credentials: 'MCIEEM · CEnv · Zoologist · Bat Trainer & Earned Recognition',
    focus:
      'Professional ecologist since 2004 and Chartered Environmentalist. Holds multiple Natural England bat class licences, trainer status, Bat Low Impact Class Licence (BLICL) registration, Bat Earned Recognition Accreditation Assessment, plus River Condition Assessment and Great Crested Newt survey licences.',
    initials: 'GM',
  },
  {
    id: 'jake-walker',
    name: 'Jake Walker',
    role: 'Principal Ecologist & Associate Director',
    credentials: 'Ecology & Operations · Natural England Licensed',
    focus:
      'Oversees technical delivery, EcIA sign-off, Biodiversity Net Gain strategies, and multi-disciplinary survey programmes across North Yorkshire and the wider UK.',
    initials: 'JW',
  },
  {
    id: 'alice-brown',
    name: 'Alice Brown',
    role: 'Senior Ecologist',
    credentials: 'Protected Species & UKHab Specialist',
    focus:
      'Leads bat roost assessments, protected mammal licensing, and baseline BNG habitat condition assessments for rural and residential schemes.',
    initials: 'AB',
  },
  {
    id: 'rachel-boulton',
    name: 'Rachel Boulton',
    role: 'Consultant Ecologist',
    credentials: 'Field Surveys & Ecological Appraisals',
    focus:
      'Delivers Preliminary Ecological Appraisals, nocturnal bat activity surveys, and Great Crested Newt pond assessments.',
    initials: 'RB',
  },
  {
    id: 'heather-castle',
    name: 'Heather Castle',
    role: 'Consultant Ecologist',
    credentials: 'Habitat Mapping & Protected Species',
    focus:
      'Specialises in botanical recording, GIS constraints mapping, breeding bird surveys, and ecological clerk of works.',
    initials: 'HC',
  },
];

export const ACCREDITATIONS = [
  {
    title: 'CIEEM Registered Practice & CEnv',
    detail:
      'Full Chartered Institute of Ecology and Environmental Management memberships and Chartered Environmentalist (CEnv) leadership.',
  },
  {
    title: 'Natural England Bat Licensing',
    detail:
      'Holders of Class Survey Licences, Trainer Licences, Bat Low Impact Class Licences (BLICL), and Bat Earned Recognition accreditation.',
  },
  {
    title: 'Barn Owl Trust (BOESS) Trained',
    detail:
      'Certified surveyors for agricultural building assessments, Schedule 1 nesting protection, and bespoke mitigation boxes.',
  },
  {
    title: 'UKHab, BNG & River Condition',
    detail:
      'Accredited UKHab habitat mapping, DEFRA Statutory Biodiversity Metric reporting, and River Condition Assessments.',
  },
] as const;

export const PRACTICE_VALUES = [
  {
    number: '01',
    title: 'Practical & Proportionate Solutions',
    description:
      'We focus on balancing ecological value with commercial project objectives—identifying constraints early so schemes stay viable and on programme.',
  },
  {
    number: '02',
    title: 'Uncompromising Technical Rigor',
    description:
      'Every survey and report is grounded in current legislation, Natural England standing advice, and BCT / CIEEM best-practice guidelines.',
  },
  {
    number: '03',
    title: 'Direct Senior Involvement',
    description:
      'Senior ecologists remain hands-on from the first site walkover through architect coordination, licensing, and planning condition discharge.',
  },
  {
    number: '04',
    title: 'Long-Term Environmental Stewardship',
    description:
      'Mitigation and Biodiversity Net Gain work best when designed to thrive over 30 years—not just pass a desk-based validation check.',
  },
] as const;

export const DELIVERY_PROCESS = [
  {
    step: '01',
    title: 'Site Review & Fixed-Fee Proposal',
    detail:
      'Send your postcode and outline plans. We review aerial mapping, statutory designations, and seasonal triggers to issue a clear fixed-fee scope within 48 hours.',
  },
  {
    step: '02',
    title: 'Targeted Fieldwork & Data Capture',
    detail:
      'Licensed ecologists inspect buildings, habitats, and ponds using thermal imaging, acoustic bat detectors, UKHab GIS mapping, and accredited eDNA sampling.',
  },
  {
    step: '03',
    title: 'Planning-Ready Reporting & Metrics',
    detail:
      'We deliver concise, validation-ready PEAs, EcIAs, BNG reports, and Statutory Metric workbooks written clearly for planning officers and design teams.',
  },
  {
    step: '04',
    title: 'Licensing, Mitigation & Discharge',
    detail:
      'Where protected species or BNG conditions apply, we manage Natural England EPS/BLICL licences, 30-year HMMPs, and Ecological Clerk of Works visits.',
  },
] as const;
