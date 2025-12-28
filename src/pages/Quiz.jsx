import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { fetchQuestions } from '../api/trivia';
import QuestionCard from '../components/QuestionCard';
import Loader from '../components/Loader';
import ScoreSummary from '../components/ScoreSummary';

const Quiz = ({ settings, onExit }) => {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]); // { question, userAnswer, correctAnswer }
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isGameOver, setIsGameOver] = useState(false);

    useEffect(() => {
        const loadQuestions = async () => {
            try {
                const data = await fetchQuestions(settings);
                setQuestions(data);
            } catch (err) {
                setError(err.message || "Failed to load questions");
            } finally {
                setLoading(false);
            }
        };
        loadQuestions();
    }, [settings]);

    const handleAnswer = (answer) => {
        const currentQuestion = questions[currentIndex];
        const isCorrect = answer === currentQuestion.correct_answer;

        if (isCorrect) {
            setScore((prev) => prev + 1);
        }

        const answerRecord = {
            question: currentQuestion.question,
            userAnswer: answer,
            correctAnswer: currentQuestion.correct_answer,
        };

        setUserAnswers((prev) => [...prev, answerRecord]);

        const nextIndex = currentIndex + 1;
        if (nextIndex < questions.length) {
            setCurrentIndex(nextIndex);
        } else {
            setIsGameOver(true);
        }
    };

    const handleRestart = () => {
        onExit();
    };

    if (loading) return <Loader />;

    if (error) {
        return (
            <div className="text-center mt-20">
                <p className="text-red-500 text-xl mb-4">{error}</p>
                <button
                    onClick={onExit}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                >
                    Go Back
                </button>
            </div>
        );
    }

    if (isGameOver) {
        return (
            <ScoreSummary
                score={score}
                totalQuestions={questions.length}
                userAnswers={userAnswers}
                onRestart={handleRestart}
            />
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
                <button
                    onClick={onExit}
                    className="text-gray-500 hover:text-indigo-600 font-medium transition-colors"
                >
                    &larr; Quit Quiz
                </button>
                <div className="text-lg font-bold text-indigo-900">
                    Score: <span className="text-indigo-600">{score}</span>
                </div>
            </div>

            {questions.length > 0 && (
                <QuestionCard
                    questionData={questions[currentIndex]}
                    questionIndex={currentIndex}
                    totalQuestions={questions.length}
                    onAnswer={handleAnswer}
                />
            )}
        </div>
    );
};

Quiz.propTypes = {
    settings: PropTypes.object.isRequired,
    onExit: PropTypes.func.isRequired,
};

export default Quiz;
