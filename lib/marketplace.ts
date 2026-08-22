import { Baby, GraduationCap, Home, PawPrint, HeartHandshake, type LucideIcon } from "lucide-react"

export type CategoryId = "babysitting" | "tutoring" | "housework" | "pet_care" | "senior_care"
export type ListingType = "caregiver" | "job"

export type Category = { id: CategoryId; label: string; shortLabel: string; description: string }

export type Listing = {
  id: string; ownerId: string; type: ListingType; category: CategoryId; title: string; name: string; avatar?: string
  location: string; rate: string; rateUnit: string; rating?: number; reviews?: number
  experience: string; availability: string; verified: boolean; bio: string; highlights: string[]; postedAt: string
}

export const categoryIcons: Record<CategoryId, LucideIcon> = {
  babysitting: Baby, tutoring: GraduationCap, housework: Home, pet_care: PawPrint, senior_care: HeartHandshake,
}

export function getCategoryIcon(id: CategoryId) { return categoryIcons[id] }
