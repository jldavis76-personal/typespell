import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import WordInput from '../components/WordInput'
import InterestCheckbox from '../components/InterestCheckbox'

export default function Home() {
  const navigate = useNavigate()
  const [words, setWords] = useState([])
  const [interests, setInterests] = useState([])
  const [error, setError] = useState('')

  const createSpellingList = useMutation({
    mutationFn: async ({ words, interests }) => {
      const { data, error } = await supabase
        .from('spelling_lists')
        .insert([{ words, interests }])
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: (data) => {
      // Navigate to practice page with spelling list ID
      navigate('/practice', { state: { spellingListId: data.id, words, interests } })
    },
    onError: (error) => {
      setError(error.message)
    },
  })

  const handleStartPractice = () => {
    setError('')

    if (words.length < 5) {
      setError('Please add at least 5 spelling words')
      return
    }

    if (interests.length === 0) {
      setError('Please select at least one interest')
      return
    }

    createSpellingList.mutate({ words, interests })
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4">TypeSpell</h1>
          <p className="text-text-secondary text-lg">
            Turn spelling words into fun typing practice
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-12">
          {/* Word Input Section */}
          <div className="card">
            <h2 className="mb-6">Step 1: Add Spelling Words</h2>
            <WordInput words={words} onWordsChange={setWords} />
            <p className="text-sm text-text-secondary mt-4">
              Add 5-10 spelling words for your child to practice
            </p>
          </div>

          {/* Interest Selection Section */}
          <div className="card">
            <h2 className="mb-6">Step 2: Choose Interests</h2>
            <InterestCheckbox
              selectedInterests={interests}
              onInterestsChange={setInterests}
            />
            <p className="text-sm text-text-secondary mt-4">
              We'll create sentences about topics your child loves
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-button p-4 text-red-800">
              {error}
            </div>
          )}

          {/* Start Button */}
          <button
            onClick={handleStartPractice}
            disabled={createSpellingList.isPending}
            className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createSpellingList.isPending ? 'Setting up...' : 'Start Practice'}
          </button>
        </div>
      </div>
    </div>
  )
}
