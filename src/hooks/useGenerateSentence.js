import { useMutation } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export function useGenerateSentence() {
  return useMutation({
    mutationFn: async ({ spellingWord, interest }) => {
      const { data, error } = await supabase.functions.invoke('generate-sentence', {
        body: { spellingWord, interest },
      })

      if (error) throw error
      if (!data?.sentence) throw new Error('No sentence generated')

      return data.sentence
    },
  })
}
