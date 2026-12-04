import { createClient } from '@/lib/supabase/server'
import PromptForm from '@/components/admin/PromptForm'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default async function NewPromptPage() {
  const supabase = createClient()
  const { data: categories } = await supabase.from('categories').select('*').order('name')

  return (
    <div className="p-8">
      <Link href="/admin/prompts" className="inline-flex items-center gap-1.5 text-sm text-[#4A5E55] hover:text-[#0E1A14] transition-colors mb-6">
        <ChevronLeft className="h-4 w-4" />Back to Prompts
      </Link>
      <h1 className="font-heading text-3xl font-black text-[#0E1A14] mb-8">Add New Prompt</h1>
      <PromptForm categories={categories ?? []} />
    </div>
  )
}
