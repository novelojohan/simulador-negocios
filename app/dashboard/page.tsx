import { createClient } from '@/lib/supabase/server'
import { DashboardOverview } from '@/components/dashboard/dashboard-overview'

export default async function DashboardPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Fetch recent simulations
  const { data: simulations } = await supabase
    .from('simulations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5)

  // Fetch user achievements
  const { data: userAchievements } = await supabase
    .from('user_achievements')
    .select('*, achievement:achievements(*)')
    .eq('user_id', user.id)

  // Fetch all achievements for progress
  const { data: allAchievements } = await supabase
    .from('achievements')
    .select('*')

  // Fetch economic variables
  const { data: economicVars } = await supabase
    .from('economic_variables')
    .select('*')
    .limit(1)
    .single()

  return (
    <DashboardOverview
      profile={profile}
      simulations={simulations || []}
      userAchievements={userAchievements || []}
      allAchievements={allAchievements || []}
      economicVars={economicVars}
    />
  )
}
