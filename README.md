# QuizMaster - Interactive Quiz App

## Project Description
QuizMaster is a frontend-only interactive quiz application built with React and Tailwind CSS. It connects to the Open Trivia Database API to provide users with thousands of trivia questions across various categories and difficulty levels. This project serves as a Frontend Capstone for ALX.

## Features
- **Dynamic Quiz Settings**: Choose your preferred category, difficulty (Easy, Medium, Hard), and number of questions.
- **Interactive Gameplay**: Answer multiple-choice questions with immediate feedback.
- **Score Tracking**: Real-time score updates and a comprehensive final summary.
- **Responsive Design**: Fully optimized for Mobile, Tablet, and Desktop devices using Tailwind CSS.
- **Clean UI**: A premium, polished user interface with smooth transitions and loading states.
- **Error Handling**: Robust API error handling and user-friendly messages.

## Tech Stack
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS, PostCSS
- **API**: [Open Trivia Database API](https://opentdb.com/api_config.php)
- **State Management**: React Hooks (useState, useEffect)
- **HTTP Client**: Axios
- **Utilities**: he (HTML Entity Encoder)

## Installation & Local Development

1.  **Clone the repository**
    ```bash
    git clone <repository_url>
    cd QuizMasterInteractiveQuizApp
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start Development Server**
    ```bash
    npm run dev
    ```
    Open `http://localhost:5173` in your browser.

## Deployment

### Deploy to Netlify
1.  Push your code to GitHub.
2.  Log in to [Netlify](https://www.netlify.com/).
3.  Click "New site from Git".
4.  Select your repository.
5.  Set Build Command: `npm run build`
6.  Set Publish Directory: `dist`
7.  Click "Deploy Site".

### Deploy to Vercel
1.  Push your code to GitHub.
2.  Log in to [Vercel](https://vercel.com/).
3.  Click "Add New..." -> "Project".
4.  Import your repository.
5.  Vercel automatically detects Vite. Ensure:
    - Framework Preset: Vite
    - Build Command: `npm run build`
    - Output Directory: `dist`
6.  Click "Deploy".

## Project Structure
```
src/
├── api/             # API utility functions
├── components/      # Reusable UI components
│   ├── Loader.jsx
│   ├── QuestionCard.jsx
│   ├── QuizStart.jsx
│   ├── ScoreSummary.jsx
├── pages/           # Main application pages
│   ├── Home.jsx
│   ├── Quiz.jsx
├── App.jsx          # Main App Component & Routing Logic
├── main.jsx         # Entry Point
└── index.css        # Global Styles & Tailwind Directives
```

## Author
Built for the ALX Frontend Capstone Project.
