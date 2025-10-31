import { supabase } from '../lib/supabase'

export const saveRoadmap = async (userId, goal, roadmapJson) => {
  const { data, error } = await supabase
    .from('roadmaps')
    .insert([
      {
        user_id: userId,
        goal: goal,
        roadmap_json: roadmapJson
      }
    ])
    .select()
    .single()

  if (error) {
    throw new Error('Failed to save roadmap')
  }

  return data
}
