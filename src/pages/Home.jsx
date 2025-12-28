import QuizStart from '../components/QuizStart';
import PropTypes from 'prop-types';

const Home = ({ onStart }) => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
                    QuizMaster
                </h1>
                <p className="text-gray-600 text-lg">
                    Challenge yourself with thousands of trivia questions!
                </p>
            </div>

            <QuizStart onStart={onStart} />

            <footer className="mt-16 text-center text-gray-400 text-sm">
                <p>Built for ALX Frontend Capstone</p>
            </footer>
        </div>
    );
};

Home.propTypes = {
    onStart: PropTypes.func.isRequired,
};

export default Home;
