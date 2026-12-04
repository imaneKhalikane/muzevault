'use client'

import { type Category } from '@/lib/types'
import clsx from 'clsx'

interface Props {
  categories: Category[]
  active: string
  onChange: (slug: string) => void
}

export default function CategoryFilter({ categories, active, onChange }: Props) {
  const all = [{ id: 'all', name: 'All', slug: 'all' }, ...categories]

  return (
    <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
      {all.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.slug)}
          className={clsx(
            'flex-shrink-0 px-4 py-2 rounded-[30px] text-sm font-medium transition-all',
            active === cat.slug
              ? 'bg-[#1A3A2E] text-[#F5EFE3]'
              : 'bg-transparent border border-[#D4C9B0] text-[#4A5E55] hover:border-[#B58563] hover:text-[#0E1A14]'
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
