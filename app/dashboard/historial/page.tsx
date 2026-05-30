import { createClient } from '@/lib/supabase/server'
import { HistoryList } from '@/components/dashboard/history-list'

export default async function HistorialPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  const { data: simulations } = await supabase
    .from('simulations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return <HistoryList simulations={simulations || []} />
}
