import { useState } from 'react';
import Home from './pages/Home';
import Quiz from './pages/Quiz';

function App() {
  const [view, setView] = useState('home');
  const [quizSettings, setQuizSettings] = useState(null);

  const startQuiz = (settings) => {
    setQuizSettings(settings);
    setView('quiz');
  };

  const exitQuiz = () => {
    setQuizSettings(null);
    setView('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 font-sans text-gray-800">
      <main className="flex-grow flex flex-col justify-center">
        {view === 'home' ? (
          <Home onStart={startQuiz} />
        ) : (
          <Quiz settings={quizSettings} onExit={exitQuiz} />
        )}
      </main>
    </div>
  );
}

export default App;
