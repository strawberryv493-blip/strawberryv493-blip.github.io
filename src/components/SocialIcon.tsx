import { Dribbble, Github, Instagram, Linkedin, type LucideIcon } from 'lucide-react'
import type { SocialKey } from '../data/profile'

const icons: Record<SocialKey, LucideIcon> = {
  instagram: Instagram,
  linkedin: Linkedin,
  dribbble: Dribbble,
  github: Github,
}

export function SocialIcon({ name, size = 17 }: { name: SocialKey; size?: number }) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" size={size} strokeWidth={1.7} />
}
