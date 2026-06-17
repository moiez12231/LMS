// src/pages/student/Quiz.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StudentLayout from '../../components/layouts/StudentLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const Quiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

  const quiz = {
    id: 1,
    title: 'React Basics Quiz',
    course: 'React Mastery 2024',
    description: 'Test your understanding of React fundamentals',
    totalQuestions: 10,
    timeLimit: 30,
    passingScore: 70,
    questions: [
      {
        id: 1,
        question: 'What is the virtual DOM in React?',
        type: 'multiple',
        options: [
          'A copy of the real DOM kept in memory',
          'A JavaScript object representation of the real DOM',
          'A server-side rendering technique',
          'A CSS framework'
        ],
        correct: 1
      },
      {
        id: 2,
        question: 'Which hook is used to manage component state in functional components?',
        type: 'multiple',
        options: ['useEffect', 'useState', 'useContext', 'useReducer'],
        correct: 1
      },
      {
        id: 3,
        question: 'What does JSX stand for?',
        type: 'multiple',
        options: [
          'JavaScript Syntax',
          'JavaScript XML',
          'JavaScript Extension',
          'Java XML'
        ],
        correct: 1
      },
      {
        id: 4,
        question: 'Props are read-only in React.',
        type: 'true-false',
        correct: 0
      },
      {
        id: 5,
        question: 'Which of the following is NOT a hook?',
        type: 'multiple',
        options: ['useState', 'useClass', 'useEffect', 'useContext'],
        correct: 1
      }
    ]
  };

  const handleAnswerSelect = (optionIndex) => {
    setAnswers({
      ...answers,
      [currentQuestion]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.correct) {
        correct++;
      }
    });
    return Math.round((correct / quiz.questions.length) * 100);
  };

  const score = calculateScore();
  const passed = score >= quiz.passingScore;

  if (showResults) {
    return (
      <StudentLayout>
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <div className="text-8xl mb-4">
              {passed ? '🎉' : '📚'}
            </div>
            <h1 className="text-4xl font-bold mb-4">
              {passed ? 'Congratulations!' : 'Quiz Completed'}
            </h1>
            <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-2xl p-8 mb-8">
              <p className="text-gray-600 mb-2">Your Score</p>
              <p className={`text-6xl font-bold ${passed ? 'text-green-600' : 'text-orange-600'}`}>
                {score}%
              </p>
              <p className="text-gray-600 mt-2">
                {Math.round((Object.keys(answers).length / quiz.questions.length) * (score / 100))}{' '}
                out of {quiz.questions.length} correct
              </p>
            </div>

            <div className="space-y-2 mb-8 text-left">
              <p className="text-lg">
                <span className="font-bold">Required Score:</span> {quiz.passingScore}%
              </p>
              <p className={`text-lg ${passed ? 'text-green-600' : 'text-red-600'}`}>
                <span className="font-bold">Status:</span> {passed ? '✓ Passed' : '✗ Failed'}
              </p>
            </div>

            <div className="flex gap-4">
              <Button fullWidth variant="primary" onClick={() => navigate(-1)}>
                Back to Course
              </Button>
              <Button fullWidth variant="outline" onClick={() => window.location.reload()}>
                Retake Quiz
              </Button>
            </div>
          </Card>
        </div>
      </StudentLayout>
    );
  }

  const question = quiz.questions[currentQuestion];
  const isAnswered = answers[currentQuestion] !== undefined;

  return (
    <StudentLayout>
      <div className="max-w-4xl mx-auto">
        <Card>
          {/* Header */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b">
            <div>
              <h1 className="text-3xl font-bold mb-2">{quiz.title}</h1>
              <p className="text-gray-600">{quiz.course}</p>
            </div>
            <div className="text-right">
              <Badge variant="primary">
                Question {currentQuestion + 1}/{quiz.questions.length}
              </Badge>
              <div className="text-2xl font-bold text-orange-600 mt-2">
                {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
              </div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-6">{question.question}</h2>

            {question.type === 'multiple' ? (
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      answers[currentQuestion] === index
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          answers[currentQuestion] === index
                            ? 'border-blue-600 bg-blue-600'
                            : 'border-gray-300'
                        }`}
                      >
                        {answers[currentQuestion] === index && (
                          <span className="text-white">✓</span>
                        )}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {[
                  { label: 'True', value: 0 },
                  { label: 'False', value: 1 }
                ].map(({ label, value }) => (
                  <button
                    key={value}
                    onClick={() => handleAnswerSelect(value)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      answers[currentQuestion] === value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="font-medium text-lg">{label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{
                  width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%`
                }}
              />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              fullWidth
            >
              ← Previous
            </Button>
            <Button
              variant={isAnswered ? 'primary' : 'secondary'}
              onClick={handleNext}
              fullWidth
            >
              {currentQuestion === quiz.questions.length - 1 ? 'Submit Quiz' : 'Next →'}
            </Button>
          </div>
        </Card>
      </div>
    </StudentLayout>
  );
};

export default Quiz;
