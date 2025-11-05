import { useState, useEffect, useRef } from 'react'

export default function TypingArea({ targetSentence, onComplete }) {
  const [typedText, setTypedText] = useState('')
  const [startTime, setStartTime] = useState(null)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const inputRef = useRef(null)

  useEffect(() => {
    // Focus input when component mounts or sentence changes
    inputRef.current?.focus()
    setTypedText('')
    setStartTime(null)
    setWpm(0)
    setAccuracy(100)
  }, [targetSentence])

  useEffect(() => {
    // Calculate WPM and accuracy in real-time
    if (!startTime || typedText.length === 0) return

    const timeElapsedMinutes = (Date.now() - startTime) / 1000 / 60
    const wordsTyped = typedText.trim().split(/\s+/).length
    const calculatedWpm = Math.round(wordsTyped / timeElapsedMinutes) || 0

    // Calculate accuracy
    let correctChars = 0
    for (let i = 0; i < typedText.length; i++) {
      if (typedText[i] === targetSentence[i]) {
        correctChars++
      }
    }
    const calculatedAccuracy = typedText.length > 0
      ? Math.round((correctChars / typedText.length) * 100)
      : 100

    setWpm(calculatedWpm)
    setAccuracy(calculatedAccuracy)
  }, [typedText, startTime, targetSentence])

  const handleInputChange = (e) => {
    const newText = e.target.value

    // Start timer on first keystroke
    if (!startTime && newText.length > 0) {
      setStartTime(Date.now())
    }

    setTypedText(newText)
  }

  const handleNext = () => {
    if (typedText.trim().length === 0) return

    const timeElapsedMinutes = (Date.now() - startTime) / 1000 / 60
    const wordsTyped = typedText.trim().split(/\s+/).length
    const finalWpm = Math.round(wordsTyped / timeElapsedMinutes) || 0

    // Calculate final accuracy
    let correctChars = 0
    for (let i = 0; i < typedText.length; i++) {
      if (typedText[i] === targetSentence[i]) {
        correctChars++
      }
    }
    const finalAccuracy = Math.round((correctChars / typedText.length) * 100)

    onComplete({
      wpm: finalWpm,
      accuracy: finalAccuracy,
      wordsTyped: wordsTyped,
    })
  }

  const getCharacterColor = (index) => {
    if (index >= typedText.length) return 'text-text-secondary'
    return typedText[index] === targetSentence[index]
      ? 'text-green-600'
      : 'text-red-600'
  }

  return (
    <div className="space-y-8">
      {/* Target Sentence Display */}
      <div className="card bg-surface">
        <h3 className="text-text-secondary mb-4">Type this sentence:</h3>
        <p className="text-2xl leading-relaxed font-mono">
          {targetSentence.split('').map((char, index) => (
            <span key={index} className={getCharacterColor(index)}>
              {char}
            </span>
          ))}
        </p>
      </div>

      {/* Typing Input */}
      <div>
        <textarea
          ref={inputRef}
          value={typedText}
          onChange={handleInputChange}
          className="input-field w-full min-h-[120px] font-mono text-xl resize-none"
          placeholder="Start typing..."
          autoFocus
        />
      </div>

      {/* Real-time Stats */}
      <div className="flex justify-around gap-4">
        <div className="card flex-1 text-center">
          <div className="text-text-secondary mb-1">WPM</div>
          <div className="text-3xl font-semibold text-accent">{wpm}</div>
        </div>
        <div className="card flex-1 text-center">
          <div className="text-text-secondary mb-1">Accuracy</div>
          <div className="text-3xl font-semibold text-accent">{accuracy}%</div>
        </div>
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={typedText.trim().length === 0}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next Sentence
      </button>
    </div>
  )
}
