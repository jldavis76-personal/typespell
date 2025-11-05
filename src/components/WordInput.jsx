import { useState } from 'react'

export default function WordInput({ words, onWordsChange }) {
  const [currentWord, setCurrentWord] = useState('')

  const handleAddWord = (e) => {
    e.preventDefault()
    if (currentWord.trim() && words.length < 10) {
      onWordsChange([...words, currentWord.trim()])
      setCurrentWord('')
    }
  }

  const handleRemoveWord = (index) => {
    onWordsChange(words.filter((_, i) => i !== index))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddWord(e)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="word-input" className="block text-text-secondary mb-2">
          Spelling Words ({words.length}/10)
        </label>
        <form onSubmit={handleAddWord} className="flex gap-2">
          <input
            id="word-input"
            type="text"
            value={currentWord}
            onChange={(e) => setCurrentWord(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter a spelling word"
            className="input-field flex-1"
            disabled={words.length >= 10}
          />
          <button
            type="submit"
            disabled={!currentWord.trim() || words.length >= 10}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add
          </button>
        </form>
      </div>

      {words.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {words.map((word, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-surface px-4 py-2 rounded-button"
            >
              <span className="text-text-primary">{word}</span>
              <button
                onClick={() => handleRemoveWord(index)}
                className="text-text-secondary hover:text-text-primary transition-colors"
                aria-label={`Remove ${word}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
