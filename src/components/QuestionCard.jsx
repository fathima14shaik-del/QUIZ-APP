function QuestionCard({
  question,
  selectedAnswer,
  onAnswerSelect,
}) {
  return (
    <div className="question-card">
      <h2>{question.question}</h2>

      <div className="options">
        {question.options.map((option) => (
          <label key={option} className="option">
            <input
              type="radio"
              name={`question-${question.id}`}
              checked={selectedAnswer === option}
              onChange={() => onAnswerSelect(option)}
            />

            {option}
          </label>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;