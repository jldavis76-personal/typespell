import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function Summary() {
  const location = useLocation()
  const navigate = useNavigate()
  const { spellingListId, totalWords, avgWpm, avgAccuracy } = location.state || {}

  const saveSession = useMutation({
    mutationFn: async ({ spellingListId, totalWords, avgWpm, avgAccuracy }) => {
      const { data, error } = await supabase
        .from('practice_sessions')
        .insert([
          {
            spelling_list_id: spellingListId,
            total_words_typed: totalWords,
            avg_wpm: avgWpm,
            accuracy: avgAccuracy,
          },
        ])
        .select()
        .single()

      if (error) throw error
      return data
    },
  })

  // Save session on mount
  useEffect(() => {
    if (!spellingListId || totalWords === undefined) {
      navigate('/')
      return
    }

    if (!saveSession.isSuccess && !saveSession.isPending) {
      saveSession.mutate({ spellingListId, totalWords, avgWpm, avgAccuracy })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spellingListId, totalWords, avgWpm, avgAccuracy])

  const handleTryAgain = () => {
    navigate('/')
  }

  if (!spellingListId || totalWords === undefined) {
    return null
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4">Great Job!</h1>
          <p className="text-text-secondary text-lg">
            You completed your typing practice session
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Words Typed */}
          <div className="card text-center">
            <div className="text-text-secondary mb-2">Words Typed</div>
            <div className="text-5xl font-semibold text-accent mb-2">{totalWords}</div>
            <div className="text-sm text-text-secondary">across 10 sentences</div>
          </div>

          {/* Average WPM */}
          <div className="card text-center">
            <div className="text-text-secondary mb-2">Average Speed</div>
            <div className="text-5xl font-semibold text-accent mb-2">{avgWpm}</div>
            <div className="text-sm text-text-secondary">words per minute</div>
          </div>

          {/* Accuracy */}
          <div className="card text-center">
            <div className="text-text-secondary mb-2">Accuracy</div>
            <div className="text-5xl font-semibold text-accent mb-2">{avgAccuracy}%</div>
            <div className="text-sm text-text-secondary">correct characters</div>
          </div>
        </div>

        {/* Encouragement Message */}
        <div className="card bg-surface mb-8">
          <h3 className="mb-3">Keep it up!</h3>
          <p className="text-text-secondary leading-relaxed">
            {avgAccuracy >= 90 && avgWpm >= 20
              ? "You're doing amazing! Your typing is fast and accurate. Keep practicing to get even better!"
              : avgAccuracy >= 90
              ? "Great accuracy! As you practice more, your speed will naturally increase."
              : avgWpm >= 20
              ? "Nice speed! Focus on accuracy and you'll be typing like a pro in no time."
              : "Great start! Keep practicing and you'll see your speed and accuracy improve with each session."}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button onClick={handleTryAgain} className="btn-primary w-full text-lg py-4">
            Practice More Words
          </button>
        </div>

        {/* Saving Status */}
        {saveSession.isPending && (
          <p className="text-center text-text-secondary text-sm mt-4">
            Saving your progress...
          </p>
        )}
        {saveSession.isError && (
          <p className="text-center text-red-600 text-sm mt-4">
            Note: Could not save session data
          </p>
        )}
      </div>
    </div>
  )
}
