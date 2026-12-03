import { Laptop, Leaf, MessageSquare, Smartphone, Store, Wallet, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CategoryIcon as CategoryIconName } from '../../types'

const icons: Record<CategoryIconName, LucideIcon> = {
  smartphone: Smartphone,
  laptop: Laptop,
  messages: MessageSquare,
  wallet: Wallet,
  leaf: Leaf,
  store: Store,
  wrench: Wrench,
}

export function CategoryIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: CategoryIconName
  className?: string
}) {
  const Icon = icons[icon]
  return <Icon className={className} aria-hidden="true" />
}
