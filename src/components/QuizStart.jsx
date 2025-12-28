import { useState, useEffect } from 'react';
import { fetchCategories } from '../api/trivia';
import Loader from './Loader';
import PropTypes from 'prop-types';

const QuizStart = ({ onStart }) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [settings, setSettings] = useState({
        category: '',
        difficulty: 'easy',
        amount: 10,
    });

    useEffect(() => {
        const getCategories = async () => {
            try {
                const data = await fetchCategories();
                // Sort alphabetically
                setCategories(data.sort((a, b) => a.name.localeCompare(b.name)));
                // Default to first category if available or keep empty for "Any"
            } catch (err) {
                setError("Failed to load categories.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        getCategories();
    }, []);

    const handleChange = (e) => {
        setSettings({ ...settings, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onStart(settings);
    };

    if (loading) return <Loader />;
    if (error) return <div className="text-red-500 text-center">{error}</div>;

    return (
        <div className="w-full max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Start New Quiz</h2>
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                        name="category"
                        value={settings.category}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-colors"
                    >
                        <option value="">Any Category</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Difficulty */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
                    <select
                        name="difficulty"
                        value={settings.difficulty}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-colors"
                    >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>
                </div>

                {/* Amount */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Number of Questions (1-50)</label>
                    <input
                        type="number"
                        name="amount"
                        min="1"
                        max="50"
                        value={settings.amount}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-colors"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 mt-4 shadow-md"
                >
                    Start Quiz
                </button>
            </form>
        </div>
    );
};

QuizStart.propTypes = {
    onStart: PropTypes.func.isRequired,
};

export default QuizStart;
