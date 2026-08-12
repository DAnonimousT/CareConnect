import {
  Baby,
  GraduationCap,
  Home,
  PawPrint,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react"

export type CategoryId =
  | "babysitting"
  | "tutoring"
  | "housework"
  | "petsitting"
  | "seniorcare"

export type Category = {
  id: CategoryId
  label: string
  shortLabel: string
  description: string
  icon: LucideIcon
}

export const categories: Category[] = [
  {
    id: "babysitting",
    label: "Babysitting & Nanny",
    shortLabel: "Babysitting",
    description: "Loving, reliable childcare for any schedule.",
    icon: Baby,
  },
  {
    id: "tutoring",
    label: "Tutoring & Lessons",
    shortLabel: "Tutoring",
    description: "Help kids and adults learn and grow.",
    icon: GraduationCap,
  },
  {
    id: "housework",
    label: "Housework & Cleaning",
    shortLabel: "Housework",
    description: "Keep your home tidy and stress-free.",
    icon: Home,
  },
  {
    id: "petsitting",
    label: "Pet Sitting & Dog Walking",
    shortLabel: "Pet Sitting",
    description: "Trusted care for your furry family.",
    icon: PawPrint,
  },
  {
    id: "seniorcare",
    label: "Senior & Granny Care",
    shortLabel: "Senior Care",
    description: "Compassionate companionship and support.",
    icon: HeartHandshake,
  },
]

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)
}

export type ListingType = "caregiver" | "job"

export type Listing = {
  id: string
  type: ListingType
  category: CategoryId
  title: string
  name: string
  avatar?: string
  location: string
  rate: string
  rateUnit: string
  rating?: number
  reviews?: number
  experience: string
  availability: string
  verified: boolean
  bio: string
  highlights: string[]
  postedAt: string
}

export const listings: Listing[] = [
  {
    id: "c1",
    type: "caregiver",
    category: "babysitting",
    title: "Experienced nanny & newborn specialist",
    name: "Sofia Martinez",
    avatar: "/images/care-1.png",
    location: "Brooklyn, NY",
    rate: "$24",
    rateUnit: "/hr",
    rating: 4.9,
    reviews: 87,
    experience: "6 years experience",
    availability: "Weekdays & evenings",
    verified: true,
    bio: "Certified in pediatric CPR and first aid. I create fun, structured days full of play, learning and lots of care. I have cared for children from newborns to age 10.",
    highlights: ["CPR certified", "Non-smoker", "Own transport", "Comfortable with pets"],
    postedAt: "2 days ago",
  },
  {
    id: "c2",
    type: "caregiver",
    category: "tutoring",
    title: "Math & science tutor (K-12 and college)",
    name: "David Chen",
    avatar: "/images/care-2.png",
    location: "Austin, TX",
    rate: "$40",
    rateUnit: "/hr",
    rating: 5.0,
    reviews: 42,
    experience: "8 years experience",
    availability: "Afternoons & weekends",
    verified: true,
    bio: "Former high school teacher specializing in algebra, calculus, physics and SAT prep. Patient, encouraging, and focused on building real understanding and confidence.",
    highlights: ["MSc in Physics", "SAT/ACT prep", "Online or in-person"],
    postedAt: "5 days ago",
  },
  {
    id: "c3",
    type: "caregiver",
    category: "seniorcare",
    title: "Compassionate senior companion & caregiver",
    name: "Grace Okafor",
    avatar: "/images/care-3.png",
    location: "Chicago, IL",
    rate: "$28",
    rateUnit: "/hr",
    rating: 4.8,
    reviews: 61,
    experience: "10 years experience",
    availability: "Flexible, incl. overnight",
    verified: true,
    bio: "Certified nursing assistant offering companionship, medication reminders, light housekeeping and mobility support. Warm, patient and dependable.",
    highlights: ["CNA certified", "Dementia care", "Meal prep", "Overnight care"],
    postedAt: "1 day ago",
  },
  {
    id: "c4",
    type: "caregiver",
    category: "petsitting",
    title: "Dog walker & pet sitter — your pets are family",
    name: "Liam Walsh",
    avatar: "/images/care-4.png",
    location: "Denver, CO",
    rate: "$20",
    rateUnit: "/hr",
    rating: 4.9,
    reviews: 53,
    experience: "4 years experience",
    availability: "Mornings & weekends",
    verified: true,
    bio: "Animal-loving college student offering dog walking, drop-in visits and overnight pet sitting. Experienced with dogs, cats, and small animals of all ages.",
    highlights: ["Insured", "Daily photo updates", "Comfortable with meds"],
    postedAt: "3 days ago",
  },
  {
    id: "c5",
    type: "caregiver",
    category: "housework",
    title: "Detail-oriented home cleaning & organizing",
    name: "Maria Santos",
    avatar: "/images/care-5.png",
    location: "Seattle, WA",
    rate: "$30",
    rateUnit: "/hr",
    rating: 4.7,
    reviews: 38,
    experience: "12 years experience",
    availability: "Weekday mornings",
    verified: true,
    bio: "Thorough, reliable home cleaning, laundry and organizing. I bring my own eco-friendly supplies and treat every home with care and respect.",
    highlights: ["Eco-friendly supplies", "Deep cleaning", "Background checked"],
    postedAt: "6 days ago",
  },
  {
    id: "c6",
    type: "caregiver",
    category: "babysitting",
    title: "After-school sitter & homework helper",
    name: "Priya Sharma",
    avatar: "/images/care-6.png",
    location: "San Jose, CA",
    rate: "$22",
    rateUnit: "/hr",
    rating: 4.9,
    reviews: 29,
    experience: "3 years experience",
    availability: "Weekday afternoons",
    verified: true,
    bio: "Energetic and caring sitter who loves arts, crafts and outdoor play. I help with homework, prepare healthy snacks and keep little ones safe and happy.",
    highlights: ["First aid certified", "Bilingual", "Loves crafts"],
    postedAt: "4 days ago",
  },
  {
    id: "j1",
    type: "job",
    category: "babysitting",
    title: "Part-time nanny for 2 kids (ages 3 & 5)",
    name: "The Reynolds Family",
    location: "Portland, OR",
    rate: "$25",
    rateUnit: "/hr",
    experience: "2+ years preferred",
    availability: "Mon–Thu, 2pm–6pm",
    verified: true,
    bio: "We're looking for a warm, energetic nanny to care for our two children after preschool. Duties include school pickup, snacks, playtime and light tidying of play areas.",
    highlights: ["No pets", "Driving required", "Long-term role"],
    postedAt: "1 day ago",
  },
  {
    id: "j2",
    type: "job",
    category: "tutoring",
    title: "Spanish tutor needed for high schooler",
    name: "The Patel Family",
    location: "Remote / Boston, MA",
    rate: "$35",
    rateUnit: "/hr",
    experience: "Fluent / native speaker",
    availability: "Twice weekly, evenings",
    verified: true,
    bio: "Seeking a patient Spanish tutor for our 10th grader preparing for AP Spanish. Online sessions preferred, two times per week. Conversational practice a plus.",
    highlights: ["Online", "AP exam prep", "Flexible start"],
    postedAt: "2 days ago",
  },
  {
    id: "j3",
    type: "job",
    category: "seniorcare",
    title: "Daytime companion for my mother",
    name: "Robert Hayes",
    location: "Phoenix, AZ",
    rate: "$27",
    rateUnit: "/hr",
    experience: "Caregiving experience required",
    availability: "Weekdays, 9am–1pm",
    verified: true,
    bio: "Looking for a kind companion for my 82-year-old mother. Help with light meals, medication reminders, conversation and short walks. She is independent and lovely.",
    highlights: ["Non-smoker", "References required", "No heavy lifting"],
    postedAt: "3 days ago",
  },
  {
    id: "j4",
    type: "job",
    category: "petsitting",
    title: "Dog walker for energetic Labrador",
    name: "Emma Thompson",
    location: "Nashville, TN",
    rate: "$22",
    rateUnit: "/walk",
    experience: "Comfortable with large dogs",
    availability: "Weekday lunchtime walks",
    verified: false,
    bio: "Our 2-year-old Lab Cooper needs a midday walk while we're at work. He's friendly, well-trained and full of energy. Looking for a reliable, regular walker.",
    highlights: ["Large dog", "30-min walks", "Recurring"],
    postedAt: "5 days ago",
  },
  {
    id: "j5",
    type: "job",
    category: "housework",
    title: "Weekly house cleaning for 3-bedroom home",
    name: "The Nguyen Family",
    location: "Sacramento, CA",
    rate: "$120",
    rateUnit: "/visit",
    experience: "Experience preferred",
    availability: "Fridays, flexible time",
    verified: true,
    bio: "Need a reliable cleaner for our 3-bed, 2-bath home once a week. Tasks include bathrooms, kitchen, floors and dusting. Supplies provided. Friendly cat in the home.",
    highlights: ["Supplies provided", "Cat-friendly", "Weekly recurring"],
    postedAt: "1 week ago",
  },
  {
    id: "j6",
    type: "job",
    category: "tutoring",
    title: "Piano lessons for two children",
    name: "The Coleman Family",
    location: "Atlanta, GA",
    rate: "$45",
    rateUnit: "/hr",
    experience: "Teaching experience required",
    availability: "Saturday mornings",
    verified: true,
    bio: "Seeking a friendly piano teacher for our two kids (ages 7 and 9), beginner level. In-home lessons on Saturday mornings. We have a full-size keyboard available.",
    highlights: ["Beginner level", "In-home", "Two students"],
    postedAt: "4 days ago",
  },
]

export function getListing(id: string) {
  return listings.find((l) => l.id === id)
}

export const stats = [
  { value: "50k+", label: "Trusted caregivers" },
  { value: "120k+", label: "Families served" },
  { value: "4.9", label: "Average rating" },
  { value: "30+", label: "Cities covered" },
]
