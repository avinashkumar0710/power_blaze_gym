import powerBlazeLogo from '../assets/images/power_blaze_logo_hd.png';
import pbgHeroMainHd from '../assets/images/pbg_hero_main_hd_1798007453992.jpg';
import pbgHeroMachinesHd from '../assets/images/pbg_hero_machines_hd_1798007447079.jpg';
import pbgHeroRackHd from '../assets/images/pbg_hero_rack_hd_1798007447295.jpg';
import pbgHeroBenchesHd from '../assets/images/pbg_hero_benches_hd_1798007482212.jpg';
import pbgHeroCardioHd from '../assets/images/pbg_hero_cardio_hd_1798007486447.jpg';
import pbgHeroFloorHd from '../assets/images/pbg_hero_floor_hd_1798007490088.jpg';

export type SessionWindow = 'morning' | 'evening';

export type PageId =
  | 'home'
  | 'programs'
  | 'plans'
  | 'trainers'
  | 'progress'
  | 'challenges'
  | 'timings'
  | 'reviews'
  | 'gallery'
  | 'bmi'
  | 'faq'
  | 'location'
  | 'privacy'
  | 'terms'
  | 'not-found';

export interface PageMeta {
  id: PageId;
  label: string;
  title: string;
  description: string;
  hash: string;
}

export const SITE_PAGES: readonly PageMeta[] = [
  {
    id: 'home',
    label: 'Home',
    title: 'Power Blaze Gym — AR Tower, Sunder Nagar',
    description:
      'Train at Power Blaze Gym on the 2nd floor of AR Tower, Sunder Nagar. Machines, free weights, floor trainers, and clean AC sessions Mon–Sat.',
    hash: '#home',
  },
  {
    id: 'programs',
    label: 'Programs',
    title: 'Training Programs & Daily Blocks — Power Blaze Gym',
    description:
      'Explore structured morning and evening strength, hypertrophy, and machine circuit blocks at Power Blaze Gym, AR Tower, Sunder Nagar.',
    hash: '#programs',
  },
  {
    id: 'plans',
    label: 'Plans',
    title: 'Membership Plans & Trial Visits — Power Blaze Gym',
    description:
      'Compare walk-in floor tours, standard floor memberships, and trainer-guided workout tracks at Power Blaze Gym in Sunder Nagar.',
    hash: '#plans',
  },
  {
    id: 'trainers',
    label: 'Trainers',
    title: 'Floor Trainers & Coaching Support — Power Blaze Gym',
    description:
      'Meet on-floor trainers supporting barbell technique, machine setup, beginner orientation, and strength progression Monday through Saturday.',
    hash: '#trainers',
  },
  {
    id: 'progress',
    label: 'Progress',
    title: 'Workout Progress & Lift Tracker — Power Blaze Gym',
    description:
      'Log body weight, compound lifts, sets, and weekly consistency right in your browser with Power Blaze Gym’s personal progress tracker.',
    hash: '#progress',
  },
  {
    id: 'challenges',
    label: 'Challenges',
    title: 'Monthly Gym Streaks & Challenges — Power Blaze Gym',
    description:
      'Join 5:00 AM early-riser streaks, 6-day Mon–Sat workout splits, and progressive strength challenges at Power Blaze Gym, Sunder Nagar.',
    hash: '#challenges',
  },
  {
    id: 'timings',
    label: 'Timings',
    title: 'Opening Hours & Daily Sessions — Power Blaze Gym',
    description:
      'Check live IST status and daily Mon–Sat timings: Morning 5:00–11:30 AM and Evening 4:00–10:00 PM at AR Tower, Sunder Nagar. Closed Sunday.',
    hash: '#timings',
  },
  {
    id: 'reviews',
    label: 'Reviews',
    title: 'Member Reviews & Floor Feedback — Power Blaze Gym',
    description:
      'Read what Sunder Nagar members highlight about Power Blaze Gym’s machines, trainers, and clean air-conditioned floor, or share feedback.',
    hash: '#reviews',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    title: 'Gym Floor & Equipment Gallery — Power Blaze Gym',
    description:
      'Browse photos of Power Blaze Gym’s strength floor, squat racks, bench press lanes, cardio deck, and LED-lit AC interior at AR Tower.',
    hash: '#gallery',
  },
  {
    id: 'bmi',
    label: 'BMI',
    title: 'BMI & Daily Calorie Calculator — Power Blaze Gym',
    description:
      'Calculate your Body Mass Index, healthy weight range, and estimated daily maintenance, fat-loss, or muscle-gain calories instantly.',
    hash: '#bmi',
  },
  {
    id: 'faq',
    label: 'FAQ',
    title: 'Frequently Asked Questions — Power Blaze Gym',
    description:
      'Get quick answers on AR Tower location, Mon–Sat opening hours, Sunday closure, equipment, air conditioning, and trainer support.',
    hash: '#faq',
  },
  {
    id: 'location',
    label: 'Location',
    title: 'Location, Map & Trial Visit Booking — Power Blaze Gym',
    description:
      'Find Power Blaze Gym at 2nd Floor, AR Tower, A Chowk, Shikshak Colony, Sunder Nagar. View Google Maps directions or book a floor trial.',
    hash: '#location',
  },
];

export const LEGAL_PAGES: readonly PageMeta[] = [
  {
    id: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy — Power Blaze Gym',
    description:
      'Learn how Power Blaze Gym handles browser storage, trial visit details, cookie consent preferences, and third-party map or WhatsApp links.',
    hash: '#privacy',
  },
  {
    id: 'terms',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions — Power Blaze Gym',
    description:
      'Review gym floor access rules, trial pass booking terms, fitness calculator disclaimers, and facility policies for Power Blaze Gym.',
    hash: '#terms',
  },
];

export const NOT_FOUND_PAGE_META: PageMeta = {
  id: 'not-found',
  label: 'Page Not Found',
  title: '404 Page Not Found — Power Blaze Gym',
  description:
    'The page you requested could not be found. Return to Power Blaze Gym home, view timings, or book a floor trial at AR Tower, Sunder Nagar.',
  hash: '#404',
};

export const ALL_PAGE_META: readonly PageMeta[] = [
  ...SITE_PAGES,
  ...LEGAL_PAGES,
  NOT_FOUND_PAGE_META,
];

export interface GymProfile {
  slug: string;
  name: string;
  area: string;
  landmark: string;
  addressLine: string;
  fullAddress: string;
  about: string;
  highlights: readonly string[];
  hours: readonly [string, string][];
  hoursSummary: string;
  phone: string;
  phoneHref: string;
  googlePlaceId: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
}

export const GYM_PROFILE: GymProfile = {
  slug: 'power-blaze-gym',
  name: 'Power Blaze Gym',
  area: 'Sunder Nagar',
  landmark: 'AR Tower, 2nd Floor',
  addressLine: '2nd Floor, AR Tower · A Chowk, Shikshak Colony',
  fullAddress: 'Second Floor, AR Tower, A Chowk, Shikshak Colony, Sunder Nagar',
  about:
    'Power Blaze Gym sits on the second floor of AR Tower at A Chowk in Shikshak Colony, Sunder Nagar. Members mention machines, trainers and a clean, air-conditioned floor in Google reviews.',
  highlights: [
    'Machines and free weights',
    'Trainers on the floor',
    'Air conditioning (mentioned in reviews)',
    'Second-floor gym in AR Tower',
  ],
  hours: [
    ['Mon–Sat', '5:00–11:30 AM, 4:00–10:00 PM'],
    ['Sun', 'Closed'],
  ],
  hoursSummary: 'Mon–Sat: 5:00–11:30 AM, 4:00–10:00 PM · Sun: Closed',
  phone: '+91 86026 74282',
  phoneHref: 'tel:+918602674282',
  googlePlaceId: 'ChIJX9JMDpLdKDoRmxxlf3-re_A',
  googleMapsUrl:
    'https://www.google.com/maps/place?q=place_id:ChIJX9JMDpLdKDoRmxxlf3-re_A',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Power+Blaze+Gym,+AR+Tower,+A+Chowk,+Shikshak+Colony,+Sunder+Nagar&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export const MARQUEE_HIGHLIGHTS: readonly string[] = [
  'Machines & Free Weights',
  'Trainers on the Floor',
  'Clean Air-Conditioned Floor',
  'Second Floor · AR Tower',
  'A Chowk, Shikshak Colony · Sunder Nagar',
  'Mon–Sat · 5:00–11:30 AM & 4:00–10:00 PM',
  'Call +91 86026 74282',
];

export const GYM_IMAGES = {
  logo: powerBlazeLogo,
  hero: pbgHeroMainHd,
  machines: pbgHeroMachinesHd,
  trainers: pbgHeroRackHd,
  trainerPortrait:
    '/assets/aistudio/imgi_18_ALf8eb4bc-b5UyBahnjHuSCQ9sxJoz3tqbc65p4jcpdhYndClc7mBpIYSqV7kXH26_bLUoCcnYGvdV_uNQUyLRevtwAySwivupv99Y85NEcHGqP2wt0jHxE8jkrTULZDmPZ3ciDSp5VhqAwQiZ3Y_w203-h265-k-no_250ce477.png',
  interior: pbgHeroFloorHd,
  benches: pbgHeroBenchesHd,
  cardio: pbgHeroCardioHd,
} as const;

export interface HeroSlideItem {
  id: string;
  src: string;
  alt: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaLabel: string;
  ctaTarget: PageId;
}

export const REAL_HERO_SLIDES: readonly HeroSlideItem[] = [
  {
    id: 'real-slide-1',
    src: GYM_IMAGES.hero,
    alt: 'Power Blaze Gym modern LED-lit training floor at AR Tower, Sunder Nagar',
    eyebrow: 'Power Blaze Gym · AR Tower, 2nd Floor · Sunder Nagar',
    titlePrefix: 'Strength & Conditioning in ',
    titleHighlight: 'Sunder Nagar',
    description: GYM_PROFILE.about,
    ctaLabel: 'Book Floor Trial Visit',
    ctaTarget: 'location',
  },
  {
    id: 'real-slide-2',
    src: GYM_IMAGES.machines,
    alt: 'Power Blaze Gym leg machines, Smith station, and cardio zone',
    eyebrow: 'Equipment · Second-Floor Training Deck',
    titlePrefix: 'Machines & ',
    titleHighlight: 'Free Weights',
    description:
      'Selectorized strength machines, Smith stations, cable stacks, and ellipticals laid out cleanly for smooth Mon–Sat sessions.',
    ctaLabel: 'Explore Daily Programs',
    ctaTarget: 'programs',
  },
  {
    id: 'real-slide-3',
    src: GYM_IMAGES.trainers,
    alt: 'Power Blaze Gym squat rack and barbell strength corner',
    eyebrow: 'Compound Strength · Power Racks & Barbells',
    titlePrefix: 'Heavy Racks & ',
    titleHighlight: 'Floor Coaching',
    description:
      'Dedicated power racks, Olympic barbells, and on-floor trainers supporting morning (5:00–11:30 AM) and evening (4:00–10:00 PM) lifts.',
    ctaLabel: 'Meet Floor Trainers',
    ctaTarget: 'trainers',
  },
  {
    id: 'real-slide-4',
    src: GYM_IMAGES.benches,
    alt: 'Power Blaze Gym flat and incline bench press stations with discipline wall mural',
    eyebrow: 'Free-Weight Zone · Discipline · Toughness · Effort',
    titlePrefix: 'Built for Daily ',
    titleHighlight: 'Consistency',
    description:
      'Dedicated bench press row, free-weight lanes, and focused training energy on the second floor of AR Tower, A Chowk.',
    ctaLabel: 'Compare Membership Plans',
    ctaTarget: 'plans',
  },
  {
    id: 'real-slide-5',
    src: GYM_IMAGES.cardio,
    alt: 'Power Blaze Gym stair climber, spin bikes, and treadmill cardio bay',
    eyebrow: 'Cardio & Conditioning · AR Tower, 2nd Floor',
    titlePrefix: 'Stair Climber, Bikes & ',
    titleHighlight: 'Treadmills',
    description:
      'Commercial stair mill, indoor spin bikes, and motorized treadmills inside a clean, air-conditioned floor.',
    ctaLabel: 'Check Daily Timings',
    ctaTarget: 'timings',
  },
  {
    id: 'real-slide-6',
    src: GYM_IMAGES.interior,
    alt: 'Power Blaze Gym spacious air-conditioned main floor with geometric ceiling lighting',
    eyebrow: 'Environment · Clean Air-Conditioned Floor',
    titlePrefix: 'Spacious Floor in ',
    titleHighlight: 'AR Tower',
    description:
      'Bright, clean, climate-controlled indoor gym space at A Chowk, Shikshak Colony—open Monday through Saturday.',
    ctaLabel: 'Open Full Gallery',
    ctaTarget: 'gallery',
  },
];

export interface EditorialPhotoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: string;
}

export const EDITORIAL_GALLERY_FALLBACKS: readonly EditorialPhotoItem[] = [
  {
    id: 'real-photo-interior',
    src: GYM_IMAGES.hero,
    title: 'Main Training Floor & LED Lighting',
    caption: 'Second-floor indoor layout featuring cardio stations, weight machines, and mirrored walls.',
    category: 'Strength Floor',
  },
  {
    id: 'real-photo-machines',
    src: GYM_IMAGES.machines,
    title: 'Strength Machines & Ellipticals',
    caption: 'Smith station, lower-body equipment, and cardio ellipticals inside Power Blaze Gym.',
    category: 'Equipment',
  },
  {
    id: 'real-photo-rack',
    src: GYM_IMAGES.trainers,
    title: 'Squat Rack & Barbell Station',
    caption: 'Heavy-duty power rack and Olympic barbell area for compound lifting sessions.',
    category: 'Free Weights',
  },
  {
    id: 'real-photo-benches',
    src: GYM_IMAGES.benches,
    title: 'Bench Press Row & Mural Wall',
    caption: 'Flat and incline barbell benches lined up along the Discipline & Effort strength wall.',
    category: 'Free Weights',
  },
  {
    id: 'real-photo-cardio',
    src: GYM_IMAGES.cardio,
    title: 'Cardio Deck & Stair Climber',
    caption: 'Commercial stair climber, spin cycles, and treadmills for conditioning and warm-ups.',
    category: 'Cardio',
  },
  {
    id: 'real-photo-floor',
    src: GYM_IMAGES.interior,
    title: 'Air-Conditioned Full Floor View',
    caption: 'Clean, air-conditioned second-floor training space inside AR Tower, Sunder Nagar.',
    category: 'AC Interior',
  },
];

export interface TrainingProgramItem {
  id: string;
  time: string;
  window: SessionWindow;
  title: string;
  focus: string;
  duration: string;
  intensity: string;
  equipment: string;
  description: string;
}

export const TRAINING_PROGRAMS: readonly TrainingProgramItem[] = [
  {
    id: 'prog-morning-strength',
    time: '5:30 AM',
    window: 'morning',
    title: 'Early Compound Strength',
    focus: 'Free Weights & Barbells',
    duration: '60 min',
    intensity: 'Moderate–High',
    equipment: 'Barbells, benches, dumbbell racks',
    description:
      'Structured push, pull, and lower-body strength work taking advantage of crisp early-morning floor availability.',
  },
  {
    id: 'prog-morning-machines',
    time: '7:30 AM',
    window: 'morning',
    title: 'Guided Machine Circuit',
    focus: 'Selectorized Machines',
    duration: '45 min',
    intensity: 'Moderate',
    equipment: 'Pin-loaded machines & cable stations',
    description:
      'Controlled full-body resistance circuit ideal for steady muscle conditioning and joint-friendly progression.',
  },
  {
    id: 'prog-morning-orientation',
    time: '9:30 AM',
    window: 'morning',
    title: 'Beginner Floor Orientation',
    focus: 'Floor Trainer Guided',
    duration: '45 min',
    intensity: 'Beginner Friendly',
    equipment: 'Machines, light dumbbells, benches',
    description:
      'Walkthrough of seat adjustments, breathing, posture cues, and a practical Monday–Saturday starter split.',
  },
  {
    id: 'prog-evening-hypertrophy',
    time: '4:30 PM',
    window: 'evening',
    title: 'Upper / Lower Hypertrophy',
    focus: 'Machines & Free Weights',
    duration: '60 min',
    intensity: 'High',
    equipment: 'Dumbbells, cables, plate stations',
    description:
      'Balanced volume training pairing free-weight compounds with targeted machine isolation inside the AC floor.',
  },
  {
    id: 'prog-evening-conditioning',
    time: '6:30 PM',
    window: 'evening',
    title: 'After-Work Strength & Conditioning',
    focus: 'Full-Body Conditioning',
    duration: '50 min',
    intensity: 'Moderate–High',
    equipment: 'Full floor mix',
    description:
      'Efficient post-work routine combining strength stations and structured rest intervals before the evening peak.',
  },
  {
    id: 'prog-evening-form',
    time: '8:15 PM',
    window: 'evening',
    title: 'Late-Evening Technique & Core',
    focus: 'Form & Stability',
    duration: '45 min',
    intensity: 'Moderate',
    equipment: 'Benches, cables, free weights',
    description:
      'Focused accessory work, controlled tempo lifts, and core conditioning before the 10:00 PM closing bell.',
  },
];

export interface MembershipTrack {
  id: string;
  name: string;
  cadence: string;
  rateLabel: string;
  highlight?: boolean;
  summary: string;
  features: readonly string[];
}

export const MEMBERSHIP_TRACKS: readonly MembershipTrack[] = [
  {
    id: 'track-walkin',
    name: 'Floor Tour & Trial Visit',
    cadence: 'First Visit · Mon–Sat',
    rateLabel: 'Inquire at Desk',
    summary:
      'Walk up to the second floor of AR Tower to inspect the machines, free weights, and AC environment in person.',
    features: [
      'Guided tour of AR Tower 2nd-floor setup',
      'Inspect selectorized machines & dumbbell racks',
      'Meet floor trainers to discuss your routine',
      'Morning (5:00–11:30 AM) or Evening (4:00–10:00 PM)',
    ],
  },
  {
    id: 'track-floor-access',
    name: 'Standard Floor Membership',
    cadence: 'Monthly / Quarterly · Desk Rates',
    rateLabel: 'Confirm at Desk',
    highlight: true,
    summary:
      'Full Monday–Saturday access to all machines, free weights, general floor trainer support, and the air-conditioned training floor.',
    features: [
      'Access to both Morning & Evening sessions (Mon–Sat)',
      'Full machines and free-weights floor access',
      'On-floor trainer guidance for form & setup',
      'Clean, air-conditioned second-floor workout space',
    ],
  },
  {
    id: 'track-guided',
    name: 'Trainer-Guided Routine Plan',
    cadence: 'Structured Support · Desk Rates',
    rateLabel: 'Confirm at Desk',
    summary:
      'Ideal for beginners or returning lifters who want closer exercise programming and hands-on technique checks with trainers on the floor.',
    features: [
      'Everything included in Standard Floor Membership',
      'Structured Monday–Saturday split planning',
      'Focused posture, spotting & machine calibration cues',
      'Direct schedule coordination at +91 86026 74282',
    ],
  },
];

export interface TrainerFocusArea {
  id: string;
  roleTitle: string;
  specialty: string;
  availability: string;
  summary: string;
  pillars: readonly string[];
}

export const FLOOR_TRAINER_SPECIALTIES: readonly TrainerFocusArea[] = [
  {
    id: 'coach-strength',
    roleTitle: 'Free-Weight & Strength Support',
    specialty: 'Barbell & Dumbbell Mechanics',
    availability: 'Morning & Evening Sessions',
    summary:
      'On-floor guidance for safe benching, squatting, rowing, and progressive overload across the free-weight lanes.',
    pillars: ['Form & bracing checks', 'Safe spotting on heavier sets', 'Progressive load tracking'],
  },
  {
    id: 'coach-machines',
    roleTitle: 'Machine Setup & Conditioning',
    specialty: 'Selectorized & Cable Training',
    availability: 'Morning & Evening Sessions',
    summary:
      'Helps members dial in pin-loaded seat heights, cable angles, and smooth range-of-motion across full-body machine splits.',
    pillars: ['Machine seat & grip calibration', 'Joint-friendly movement paths', 'Balanced push/pull circuits'],
  },
  {
    id: 'coach-beginner',
    roleTitle: 'First-Timer Floor Orientation',
    specialty: 'Beginner Onboarding',
    availability: 'Mon–Sat Open Hours',
    summary:
      'Practical day-one onboarding on the AR Tower second floor so new members feel confident navigating every station.',
    pillars: ['Starter 6-day routine setup', 'Warm-up & recovery basics', 'Steady habit building'],
  },
  {
    id: 'coach-consistency',
    roleTitle: 'Body Recomposition & Routine',
    specialty: 'Fat Loss & Muscle Tone',
    availability: 'Mon–Sat Open Hours',
    summary:
      'Pairs consistent Monday–Saturday resistance training with practical daily movement targets suited to Sunder Nagar work schedules.',
    pillars: ['Sustainable weekly splits', 'Workout tempo & rest pacing', 'Progress check-ins'],
  },
];

export interface ChallengeItem {
  id: string;
  title: string;
  duration: string;
  targetCheckIns: number;
  category: string;
  description: string;
}

export const GYM_CHALLENGES: readonly ChallengeItem[] = [
  {
    id: 'chal-morning-club',
    title: '5:00 AM Early Riser Streak',
    duration: '18 Morning Sessions',
    targetCheckIns: 18,
    category: 'Consistency',
    description:
      'Complete 18 morning workouts between 5:00 AM and 11:30 AM across three consecutive Monday–Saturday weeks.',
  },
  {
    id: 'chal-six-day-split',
    title: 'Full Mon–Sat Week',
    duration: '6 Days · Rest Sunday',
    targetCheckIns: 6,
    category: 'Routine',
    description:
      'Hit every open day Monday through Saturday using a balanced machine and free-weight split, then recover Sunday.',
  },
  {
    id: 'chal-strength-block',
    title: '12-Session Progressive Strength',
    duration: '12 Strength Logs',
    targetCheckIns: 12,
    category: 'Strength',
    description:
      'Log 12 focused strength sessions on the free weights and selectorized machines with clean form progression.',
  },
  {
    id: 'chal-evening-consistency',
    title: 'After-Work Evening Reset',
    duration: '15 Evening Sessions',
    targetCheckIns: 15,
    category: 'Conditioning',
    description:
      'Check in for 15 climate-controlled evening workouts between 4:00 PM and 10:00 PM to build an unbreakable weekday habit.',
  },
];

export interface WeeklyDayRow {
  dayIndex: number;
  shortDay: string;
  dayName: string;
  isClosed: boolean;
  morning: string;
  evening: string;
}

export const WEEKLY_SCHEDULE: readonly WeeklyDayRow[] = [
  { dayIndex: 1, shortDay: 'Mon', dayName: 'Monday', isClosed: false, morning: '5:00–11:30 AM', evening: '4:00–10:00 PM' },
  { dayIndex: 2, shortDay: 'Tue', dayName: 'Tuesday', isClosed: false, morning: '5:00–11:30 AM', evening: '4:00–10:00 PM' },
  { dayIndex: 3, shortDay: 'Wed', dayName: 'Wednesday', isClosed: false, morning: '5:00–11:30 AM', evening: '4:00–10:00 PM' },
  { dayIndex: 4, shortDay: 'Thu', dayName: 'Thursday', isClosed: false, morning: '5:00–11:30 AM', evening: '4:00–10:00 PM' },
  { dayIndex: 5, shortDay: 'Fri', dayName: 'Friday', isClosed: false, morning: '5:00–11:30 AM', evening: '4:00–10:00 PM' },
  { dayIndex: 6, shortDay: 'Sat', dayName: 'Saturday', isClosed: false, morning: '5:00–11:30 AM', evening: '4:00–10:00 PM' },
  { dayIndex: 0, shortDay: 'Sun', dayName: 'Sunday', isClosed: true, morning: 'Closed', evening: 'Closed' },
];

export interface FloorZoneInfo {
  id: 'weights' | 'machines' | 'trainers' | 'climate';
  label: string;
  title: string;
  summary: string;
  detail: string;
}

export const FLOOR_ZONES: readonly FloorZoneInfo[] = [
  {
    id: 'weights',
    label: 'Free Weights',
    title: 'Dumbbells, Barbells & Benches',
    summary:
      'Dedicated free-weight lanes for compound lifts, progressive overload, and daily strength programming.',
    detail: 'Structured rack spacing keeps aisles clear during morning and evening rush.',
  },
  {
    id: 'machines',
    label: 'Machines',
    title: 'Selectorized & Cable Stations',
    summary:
      'Guided weight machines for controlled movement paths, targeted isolation, and balanced full-body training.',
    detail: 'Accessible setup for both first-time gym-goers and experienced lifters.',
  },
  {
    id: 'trainers',
    label: 'Trainers',
    title: 'On-Floor Coaching Presence',
    summary:
      'Trainers are available on the floor to assist with equipment orientation, posture checks, and daily routines.',
    detail: 'Practical guidance directly on the training floor across open hours.',
  },
  {
    id: 'climate',
    label: 'AC Floor',
    title: 'Clean, Air-Conditioned Second Floor',
    summary:
      'Elevated second-floor layout inside AR Tower with air conditioning and kept-up surfaces highlighted by reviewers.',
    detail: 'Comfortable indoor temperature from 5:00 AM openings through 10:00 PM closings.',
  },
];

export interface ReviewThemeItem {
  index: string;
  theme: string;
  context: string;
  sourceNote: string;
}

export const REVIEW_THEMES: readonly ReviewThemeItem[] = [
  {
    index: '01',
    theme: 'Machines and free weights',
    context:
      'Members note the combination of guided machines and free weights needed to run complete strength and conditioning splits under one roof.',
    sourceNote: 'Mentioned in Google reviews',
  },
  {
    index: '02',
    theme: 'Trainers on the floor',
    context:
      'Reviewers highlight having trainers present on the training floor for exercise guidance, form checks, and practical support.',
    sourceNote: 'Mentioned in Google reviews',
  },
  {
    index: '03',
    theme: 'Air-conditioned floor',
    context:
      'An air-conditioned indoor environment keeps workouts consistent through early mornings and warm Sunder Nagar afternoons and evenings.',
    sourceNote: 'Mentioned in Google reviews',
  },
  {
    index: '04',
    theme: 'Clean second-floor setting in AR Tower',
    context:
      'Located on the second floor of AR Tower at A Chowk in Shikshak Colony, noted by members for maintaining a clean training floor.',
    sourceNote: 'Google Maps listing',
  },
];

export interface FaqItem {
  id: string;
  category: 'Location & Access' | 'Hours & Sessions' | 'Equipment & Trainers';
  question: string;
  answer: string;
}

export const GYM_FAQS: readonly FaqItem[] = [
  {
    id: 'location',
    category: 'Location & Access',
    question: 'Where exactly is Power Blaze Gym located?',
    answer:
      'Power Blaze Gym sits on the second floor of AR Tower at A Chowk in Shikshak Colony, Sunder Nagar. Use the embedded Google Map on the Location page or in the footer for turn-by-turn directions.',
  },
  {
    id: 'floor-level',
    category: 'Location & Access',
    question: 'Which floor of AR Tower is the gym on?',
    answer:
      'The gym occupies the second floor of AR Tower, elevated above street noise at A Chowk.',
  },
  {
    id: 'hours',
    category: 'Hours & Sessions',
    question: 'What are the daily opening and closing hours?',
    answer:
      'Power Blaze Gym is open Monday through Saturday in two sessions: Morning from 5:00 AM to 11:30 AM, and Evening from 4:00 PM to 10:00 PM. It is closed on Sundays.',
  },
  {
    id: 'sunday',
    category: 'Hours & Sessions',
    question: 'Is the gym open on Sundays?',
    answer:
      'No, Power Blaze Gym is closed on Sundays for rest and maintenance. Regular sessions resume Monday at 5:00 AM.',
  },
  {
    id: 'equipment',
    category: 'Equipment & Trainers',
    question: 'What equipment is available on the training floor?',
    answer:
      'Members mention both weight machines and free weights on the floor, covering compound strength training and guided resistance workouts.',
  },
  {
    id: 'trainers',
    category: 'Equipment & Trainers',
    question: 'Are trainers available on the gym floor?',
    answer:
      'Yes. Trainers are present on the floor to assist with exercise orientation, form cues, and day-to-day training questions.',
  },
  {
    id: 'ac',
    category: 'Equipment & Trainers',
    question: 'Is the gym floor air-conditioned and clean?',
    answer:
      'Yes. Google reviews highlight both air conditioning and a clean indoor floor at AR Tower.',
  },
  {
    id: 'contact',
    category: 'Location & Access',
    question: 'How do I check membership fees or visit for a tour?',
    answer:
      'Walk in during open Monday–Saturday hours (5:00–11:30 AM or 4:00–10:00 PM) or call the desk directly at +91 86026 74282.',
  },
];

export interface IstGymStatus {
  isOpen: boolean;
  statusLabel: string;
  detailLabel: string;
  istDayIndex: number;
  istTimeFormatted: string;
  activeWindow: SessionWindow | null;
}

export function getIstGymStatus(now: Date = new Date()): IstGymStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const hour = hourRaw === 24 ? 0 : hourRaw;

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const dayIndex = weekdayMap[weekdayPart] ?? 1;
  const minutesSinceMidnight = hour * 60 + minute;

  const displayTime = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const morningStart = 5 * 60;
  const morningEnd = 11 * 60 + 30;
  const eveningStart = 16 * 60;
  const eveningEnd = 22 * 60;

  if (dayIndex === 0) {
    return {
      isOpen: false,
      statusLabel: 'Closed on Sunday',
      detailLabel: 'Opens Monday at 5:00 AM IST',
      istDayIndex: dayIndex,
      istTimeFormatted: `${displayTime} IST`,
      activeWindow: null,
    };
  }

  if (minutesSinceMidnight >= morningStart && minutesSinceMidnight < morningEnd) {
    return {
      isOpen: true,
      statusLabel: 'Open now · Morning session',
      detailLabel: 'Open until 11:30 AM IST',
      istDayIndex: dayIndex,
      istTimeFormatted: `${displayTime} IST`,
      activeWindow: 'morning',
    };
  }

  if (minutesSinceMidnight >= eveningStart && minutesSinceMidnight < eveningEnd) {
    return {
      isOpen: true,
      statusLabel: 'Open now · Evening session',
      detailLabel: 'Open until 10:00 PM IST',
      istDayIndex: dayIndex,
      istTimeFormatted: `${displayTime} IST`,
      activeWindow: 'evening',
    };
  }

  if (minutesSinceMidnight < morningStart) {
    return {
      isOpen: false,
      statusLabel: 'Currently closed',
      detailLabel: 'Morning session opens at 5:00 AM IST',
      istDayIndex: dayIndex,
      istTimeFormatted: `${displayTime} IST`,
      activeWindow: null,
    };
  }

  if (minutesSinceMidnight >= morningEnd && minutesSinceMidnight < eveningStart) {
    return {
      isOpen: false,
      statusLabel: 'Between sessions',
      detailLabel: 'Evening session opens at 4:00 PM IST',
      istDayIndex: dayIndex,
      istTimeFormatted: `${displayTime} IST`,
      activeWindow: null,
    };
  }

  const nextDayText =
    dayIndex === 6
      ? 'Opens Monday at 5:00 AM IST'
      : 'Opens tomorrow at 5:00 AM IST';
  return {
    isOpen: false,
    statusLabel: 'Closed for the evening',
    detailLabel: nextDayText,
    istDayIndex: dayIndex,
    istTimeFormatted: `${displayTime} IST`,
    activeWindow: null,
  };
}
