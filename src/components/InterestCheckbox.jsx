const AVAILABLE_INTERESTS = [
  { id: 'minecraft', label: 'Minecraft' },
  { id: 'soccer', label: 'Soccer' },
  { id: 'football', label: 'Football' },
  { id: 'science', label: 'Science' },
]

export default function InterestCheckbox({ selectedInterests, onInterestsChange }) {
  const handleToggle = (interestId) => {
    if (selectedInterests.includes(interestId)) {
      onInterestsChange(selectedInterests.filter((id) => id !== interestId))
    } else {
      onInterestsChange([...selectedInterests, interestId])
    }
  }

  return (
    <div className="space-y-4">
      <label className="block text-text-secondary">
        What are your child's interests?
      </label>
      <div className="grid grid-cols-2 gap-3">
        {AVAILABLE_INTERESTS.map((interest) => (
          <label
            key={interest.id}
            className={`
              flex items-center gap-3 p-4 rounded-button border-2 cursor-pointer transition-all
              ${
                selectedInterests.includes(interest.id)
                  ? 'border-accent bg-accent/5'
                  : 'border-border bg-white hover:border-accent/30'
              }
            `}
          >
            <input
              type="checkbox"
              checked={selectedInterests.includes(interest.id)}
              onChange={() => handleToggle(interest.id)}
              className="w-5 h-5 text-accent rounded focus:ring-2 focus:ring-accent/20"
            />
            <span className="text-text-primary font-medium">{interest.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
