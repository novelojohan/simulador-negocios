import { createClient } from '@/lib/supabase/server'
import { SimulatorMain } from '@/components/simulator/simulator-main'

export default async function SimuladorPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  // Fetch economic variables
  const { data: economicVars } = await supabase
    .from('economic_variables')
    .select('*')
    .limit(1)
    .single()

  // Fetch user profile for points update
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <SimulatorMain 
      economicVars={economicVars} 
      userId={user.id}
      currentPoints={profile?.puntos || 0}
    />
  )
}
