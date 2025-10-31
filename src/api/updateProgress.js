import { supabase } from '../lib/supabase'

export const updateProgress = async (roadmapId, stepId, completed) => {
  const { data: existing } = await supabase
    .from('progress')
    .select('*')
    .eq('roadmap_id', roadmapId)
    .eq('step_id', stepId)
    .single()

  if (existing) {
    const { error } = await supabase
      .from('progress')
      .update({ completed, updated_at: new Date().toISOString() })
      .eq('roadmap_id', roadmapId)
      .eq('step_id', stepId)

    if (error) throw error
  } else {
    const { error } = await supabase
      .from('progress')
      .insert([
        {
          roadmap_id: roadmapId,
          step_id: stepId,
          completed
        }
      ])

    if (error) throw error
  }
}
