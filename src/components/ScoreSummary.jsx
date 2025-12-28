import PropTypes from 'prop-types';

const ScoreSummary = ({ score, totalQuestions, userAnswers, onRestart }) => {
    const percentage = Math.round((score / totalQuestions) * 100);

    let message = "";
    let colorClass = "";

    if (percentage >= 80) {
        message = "Outstanding! You're a Trivia Master!";
        colorClass = "text-green-600";
    } else if (percentage >= 50) {
        message = "Good Job! Keep practicing!";
        colorClass = "text-indigo-600";
    } else {
        message = "Better luck next time!";
        colorClass = "text-red-500";
    }

    return (
        <div className="w-full max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Quiz Completed!</h2>
                <p className={`text-xl font-bold ${colorClass} mb-4`}>{message}</p>
                <div className="text-6xl font-black text-gray-900 mb-2">
                    {score} <span className="text-2xl text-gray-400 font-normal">/ {totalQuestions}</span>
                </div>
                <p className="text-gray-500">Your Score</p>
            </div>

            <div className="space-y-6 mb-8">
                <h3 className="text-xl font-bold text-gray-800 border-b pb-2">Review Answers</h3>
                {userAnswers.map((item, index) => {
                    const isCorrect = item.userAnswer === item.correctAnswer;
                    return (
                        <div key={index} className={`p-4 rounded-lg border-l-4 ${isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                            <div className="flex items-start">
                                <span className="font-bold text-gray-400 mr-4 mt-1">{index + 1}.</span>
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-800 mb-2" dangerouslySetInnerHTML={{ __html: item.question }} />

                                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Your Answer</span>
                                            <span className={`font-bold ${isCorrect ? 'text-green-700' : 'text-red-700'}`} dangerouslySetInnerHTML={{ __html: item.userAnswer }} />
                                        </div>
                                        {!isCorrect && (
                                            <div>
                                                <span className="block text-xs uppercase tracking-wide text-gray-500 mb-1">Correct Answer</span>
                                                <span className="font-bold text-green-700" dangerouslySetInnerHTML={{ __html: item.correctAnswer }} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="text-center">
                <button
                    onClick={onRestart}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transform hover:-translate-y-1 transition-all duration-200 text-lg"
                >
                    Play Again
                </button>
            </div>
        </div>
    );
};

ScoreSummary.propTypes = {
    score: PropTypes.number.isRequired,
    totalQuestions: PropTypes.number.isRequired,
    userAnswers: PropTypes.arrayOf(PropTypes.shape({
        question: PropTypes.string,
        userAnswer: PropTypes.string,
        correctAnswer: PropTypes.string,
    })).isRequired,
    onRestart: PropTypes.func.isRequired,
};

export default ScoreSummary;
