import type { LucideIcon } from 'lucide-react'
import {
  Award, Baby, Bone, BookOpen, Building2, Cake, Camera, Check, Cloud, Compass, Disc3,
  Droplets, Ear, Eye, Feather, Fish, Footprints, Gift, Heart, House, KeyRound, Leaf,
  Link2, Moon, Mountain, Palette, PawPrint, ScrollText, Shield, Snowflake,
  Sparkles, Star, Sun, Syringe, Trees, UserRound, Volume2, Wind,
} from 'lucide-react'
import type { HomeKey } from '../../game/dog-story'

export type Tab = 'life' | 'journal' | 'collection' | 'profile'

export const NAV_ITEMS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: 'life', label: '生活', icon: PawPrint },
  { id: 'journal', label: '成长册', icon: ScrollText },
  { id: 'collection', label: '奇遇图鉴', icon: BookOpen },
  { id: 'profile', label: '狗狗档案', icon: UserRound },
]

export const ICONS: Record<string, LucideIcon> = {
  birth: Baby, vaccine: Syringe, home: House, slipper: Footprints,
  adventure: Compass, walk: Footprints, summer: Sun, sound: Volume2,
  training: Star, birthday: Cake, heart: Heart, sparkles: Sparkles,
  shield: Shield, cloud: Cloud, moon: Moon, key: KeyRound, bone: Bone,
  gift: Gift, wind: Wind, eye: Eye, leaf: Leaf, link: Link2, paw: PawPrint,
  water: Droplets, snow: Snowflake, fish: Fish, ear: Ear, star: Star,
  disc: Disc3, sun: Sun, check: Check, award: Award, camera: Camera,
  feather: Feather, palette: Palette,
}

export const HOME_ICONS: Record<HomeKey, LucideIcon> = {
  city: Building2,
  country: Trees,
  grassland: Mountain,
}

export const VITAL_ICONS: Record<string, LucideIcon> = {
  health: Heart,
  mood: Sun,
  bond: Link2,
}
