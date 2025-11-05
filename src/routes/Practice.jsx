import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useGenerateSentence } from '../hooks/useGenerateSentence'
import TypingArea from '../components/TypingArea'

const TOTAL_SENTENCES = 10

export default function Practice() {
  const location = useLocation()
  const navigate = useNavigate()
  const { spellingListId, words, interests } = location.state || {}

  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0)
  const [currentSentence, setCurrentSentence] = useState('')
  const [sessionStats, setSessionStats] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)

  const generateSentence = useGenerateSentence()

  // Redirect if no data
  useEffect(() => {
    if (!spellingListId || !words || !interests) {
      navigate('/')
    }
  }, [spellingListId, words, interests, navigate])

  // Generate first sentence on mount
  useEffect(() => {
    if (words && interests && !currentSentence) {
      loadNextSentence()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, interests])

  const loadNextSentence = async () => {
    if (!words || !interests) return

    setIsGenerating(true)

    // Pick a random word and interest
    const randomWord = words[Math.floor(Math.random() * words.length)]
    const randomInterest = interests[Math.floor(Math.random() * interests.length)]

    try {
      const sentence = await generateSentence.mutateAsync({
        spellingWord: randomWord,
        interest: randomInterest,
      })
      setCurrentSentence(sentence)
    } catch (error) {
      console.error('Error generating sentence:', error)
      // Fallback sentence if generation fails
      setCurrentSentence(`The ${randomWord} is interesting.`)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSentenceComplete = async (stats) => {
    const newSessionStats = [...sessionStats, stats]
    setSessionStats(newSessionStats)

    // Check if we've completed all sentences
    if (currentSentenceIndex + 1 >= TOTAL_SENTENCES) {
      // Calculate overall stats
      const totalWords = newSessionStats.reduce((sum, s) => sum + s.wordsTyped, 0)
      const avgWpm = Math.round(
        newSessionStats.reduce((sum, s) => sum + s.wpm, 0) / newSessionStats.length
      )
      const avgAccuracy = Math.round(
        newSessionStats.reduce((sum, s) => sum + s.accuracy, 0) / newSessionStats.length
      )

      // Navigate to summary
      navigate('/summary', {
        state: {
          spellingListId,
          totalWords,
          avgWpm,
          avgAccuracy,
        },
      })
    } else {
      // Load next sentence
      setCurrentSentenceIndex(currentSentenceIndex + 1)
      loadNextSentence()
    }
  }

  if (!words || !interests) {
    return null
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-2xl">Practice Session</h1>
          <div className="text-text-secondary">
            Sentence {currentSentenceIndex + 1} of {TOTAL_SENTENCES}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="h-2 bg-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${((currentSentenceIndex + 1) / TOTAL_SENTENCES) * 100}%` }}
            />
          </div>
        </div>

        {/* Typing Area */}
        {isGenerating ? (
          <div className="card text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-accent border-t-transparent mb-4" />
            <p className="text-text-secondary">Generating your sentence...</p>
          </div>
        ) : currentSentence ? (
          <TypingArea
            targetSentence={currentSentence}
            onComplete={handleSentenceComplete}
          />
        ) : null}
      </div>
    </div>
  )
}
