import axios from 'axios';
import he from 'he';

const BASE_URL = 'https://opentdb.com';

/**
 * Fetch quiz categories
 * @returns {Promise<Array>} List of categories
 */
export const fetchCategories = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/api_category.php`);
        return response.data.trivia_categories;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
};

/**
 * Fetch quiz questions
 * @param {Object} params
 * @param {number} params.amount
 * @param {string} params.category
 * @param {string} params.difficulty
 * @returns {Promise<Array>} List of formatted questions
 */
export const fetchQuestions = async ({ amount, category, difficulty }) => {
    try {
        const url = `${BASE_URL}/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=multiple`;
        const response = await axios.get(url);

        if (response.data.response_code !== 0) {
            // 0 = Success, 1 = No Results, 2 = Invalid Parameter, etc.
            if (response.data.response_code === 1) {
                throw new Error("No questions found for these settings. Try different ones!");
            }
            throw new Error("Failed to fetch questions from API.");
        }

        return response.data.results.map((question) => ({
            ...question,
            question: he.decode(question.question),
            correct_answer: he.decode(question.correct_answer),
            incorrect_answers: question.incorrect_answers.map(a => he.decode(a)),
            // Shuffle answers here so components act dumb
            answers: shuffleArray([
                ...question.incorrect_answers.map(a => he.decode(a)),
                he.decode(question.correct_answer)
            ])
        }));
    } catch (error) {
        console.error("Error fetching questions:", error);
        throw error;
    }
};

const shuffleArray = (array) => {
    return array.sort(() => Math.random() - 0.5);
};
