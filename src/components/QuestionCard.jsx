import PropTypes from 'prop-types';

const QuestionCard = ({
    questionData,
    questionIndex,
    totalQuestions,
    onAnswer,
}) => {
    const { category, difficulty, question, answers } = questionData;

    const handleAnswerClick = (answer) => {
        onAnswer(answer);
    };

    // Determine difficulty color
    const difficultyColor = {
        easy: 'text-green-500',
        medium: 'text-yellow-500',
        hard: 'text-red-500',
    };

    return (
        <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="flex justify-between items-center mb-4 text-sm font-semibold text-gray-500 uppercase tracking-wide">
                <span>{category}</span>
                <span className={difficultyColor[difficulty] || 'text-gray-500'}>
                    {difficulty}
                </span>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
                <span className="text-indigo-600 mr-2">{questionIndex + 1}.</span>
                <span dangerouslySetInnerHTML={{ __html: question }} />
            </h2>

            <div className="grid gap-3">
                {answers.map((answer, index) => (
                    <button
                        key={index}
                        onClick={() => handleAnswerClick(answer)}
                        className="w-full text-left p-4 rounded-lg border-2 border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200 group flex items-center"
                    >
                        <span className="w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-600 rounded-full mr-4 group-hover:bg-indigo-600 group-hover:text-white font-bold text-sm transition-colors">
                            {String.fromCharCode(65 + index)}
                        </span>
                        <span
                            className="text-gray-700 font-medium group-hover:text-indigo-900"
                            dangerouslySetInnerHTML={{ __html: answer }}
                        />
                    </button>
                ))}
            </div>

            <div className="mt-6 text-right text-sm text-gray-400">
                Question {questionIndex + 1} of {totalQuestions}
            </div>
        </div>
    );
};

QuestionCard.propTypes = {
    questionData: PropTypes.shape({
        category: PropTypes.string,
        difficulty: PropTypes.string,
        question: PropTypes.string.isRequired,
        answers: PropTypes.arrayOf(PropTypes.string).isRequired,
    }).isRequired,
    questionIndex: PropTypes.number.isRequired,
    totalQuestions: PropTypes.number.isRequired,
    onAnswer: PropTypes.func.isRequired,
};

export default QuestionCard;
