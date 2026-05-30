import { createClient } from '@/lib/supabase/server'
import { AchievementsList } from '@/components/dashboard/achievements-list'

export default async function LogrosPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  // Fetch user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Fetch all achievements
  const { data: achievements } = await supabase
    .from('achievements')
    .select('*')

  // Fetch user achievements
  const { data: userAchievements } = await supabase
    .from('user_achievements')
    .select('*, achievement:achievements(*)')
    .eq('user_id', user.id)

  // Fetch simulation stats for achievement progress
  const { data: simulations } = await supabase
    .from('simulations')
    .select('*')
    .eq('user_id', user.id)

  return (
    <AchievementsList 
      profile={profile}
      achievements={achievements || []}
      userAchievements={userAchievements || []}
      simulations={simulations || []}
    />
  )
}
