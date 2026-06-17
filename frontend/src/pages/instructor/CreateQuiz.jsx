// src/pages/instructor/CreateQuiz.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const CreateQuiz = () => {
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState({
    title: '',
    courseId: '',
    timeLimit: 30,
    passingScore: 70,
    totalQuestions: 5,
    questions: [
      { id: 1, question: '', type: 'multiple', options: ['', '', '', ''], correct: 0 },
      { id: 2, question: '', type: 'multiple', options: ['', '', '', ''], correct: 0 },
      { id: 3, question: '', type: 'multiple', options: ['', '', '', ''], correct: 0 }
    ]
  });

  const handleQuizChange = (field, value) => {
    setQuiz({ ...quiz, [field]: value });
  };

  const handleQuestionChange = (qIndex, field, value) => {
    const newQuestions = [...quiz.questions];
    newQuestions[qIndex] = { ...newQuestions[qIndex], [field]: value };
    setQuiz({ ...quiz, questions: newQuestions });
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const newQuestions = [...quiz.questions];
    newQuestions[qIndex].options[optIndex] = value;
    setQuiz({ ...quiz, questions: newQuestions });
  };

  const addQuestion = () => {
    const newQuestion = {
      id: quiz.questions.length + 1,
      question: '',
      type: 'multiple',
      options: ['', '', '', ''],
      correct: 0
    };
    setQuiz({ ...quiz, questions: [...quiz.questions, newQuestion] });
  };

  const removeQuestion = (index) => {
    const newQuestions = quiz.questions.filter((_, i) => i !== index);
    setQuiz({ ...quiz, questions: newQuestions });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Quiz created:', quiz);
    navigate('/instructor/courses');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">📝 Create Quiz</h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <Card>
            <h2 className="text-2xl font-bold mb-6">Quiz Details</h2>
            <div className="space-y-4">
              <Input
                type="text"
                label="Quiz Title"
                value={quiz.title}
                onChange={(e) => handleQuizChange('title', e.target.value)}
                placeholder="e.g., React Basics Quiz"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  type="number"
                  label="Time Limit (minutes)"
                  value={quiz.timeLimit}
                  onChange={(e) =>
                    handleQuizChange('timeLimit', parseInt(e.target.value))
                  }
                  min="5"
                  max="180"
                />
                <Input
                  type="number"
                  label="Passing Score (%)"
                  value={quiz.passingScore}
                  onChange={(e) =>
                    handleQuizChange('passingScore', parseInt(e.target.value))
                  }
                  min="0"
                  max="100"
                />
              </div>
            </div>
          </Card>

          {/* Questions */}
          <Card>
            <h2 className="text-2xl font-bold mb-6">Questions</h2>
            <div className="space-y-8">
              {quiz.questions.map((q, qIndex) => (
                <div
                  key={q.id}
                  className="p-6 border-2 border-gray-200 rounded-lg space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">Question {qIndex + 1}</h3>
                    {quiz.questions.length > 1 && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => removeQuestion(qIndex)}
                      >
                        Remove
                      </Button>
                    )}
                  </div>

                  <Input
                    type="text"
                    label="Question Text"
                    value={q.question}
                    onChange={(e) =>
                      handleQuestionChange(qIndex, 'question', e.target.value)
                    }
                    placeholder="Enter the question..."
                    required
                  />

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Question Type
                    </label>
                    <select
                      value={q.type}
                      onChange={(e) =>
                        handleQuestionChange(qIndex, 'type', e.target.value)
                      }
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg"
                    >
                      <option value="multiple">Multiple Choice</option>
                      <option value="true-false">True/False</option>
                    </select>
                  </div>

                  {q.type === 'multiple' && (
                    <div className="space-y-3">
                      <p className="font-semibold">Options:</p>
                      {q.options.map((option, optIndex) => (
                        <div key={optIndex} className="flex gap-2">
                          <input
                            type="radio"
                            name={`correct-${qIndex}`}
                            checked={q.correct === optIndex}
                            onChange={() =>
                              handleQuestionChange(qIndex, 'correct', optIndex)
                            }
                            className="mt-3 cursor-pointer"
                          />
                          <Input
                            type="text"
                            value={option}
                            onChange={(e) =>
                              handleOptionChange(qIndex, optIndex, e.target.value)
                            }
                            placeholder={`Option ${optIndex + 1}`}
                            required
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <Button onClick={addQuestion} variant="secondary" fullWidth className="mt-6">
              + Add Question
            </Button>
          </Card>

          {/* Submit */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>
            <Button type="submit" fullWidth>
              Create Quiz
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateQuiz;
