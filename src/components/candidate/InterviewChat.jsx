import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Input, Progress, Tag, message, Radio } from 'antd';
import { Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { addQuestion, answerQuestion, scoreQuestion, nextQuestion, completeInterview } from '../../store/candidateSlice';
import geminiService from '../../services/geminiService';

const { TextArea } = Input;

const InterviewChat = ({ apiKey, onComplete }) => {
  const dispatch = useDispatch();
  const { profile, questions } = useSelector((state) => state.candidate);
  
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [timerStarted, setTimerStarted] = useState(false);
  const [questionSelected, setQuestionSelected] = useState(false);
  
  const timerRef = useRef(null);
  const chatEndRef = useRef(null);

  // Always show the last unanswered question (most recently generated)
  const currentQuestion = questions.find(q => q.answer === null) || questions[questions.length - 1];
  const currentQuestionIndex = questions.findIndex(q => q.answer === null);
  const totalQuestions = 6;
  const questionSequence = ['easy', 'easy', 'medium', 'medium', 'hard', 'hard'];

  // Generate first question on mount
  useEffect(() => {
    if (questions.length === 0) {
      generateNextQuestion();
    }
  }, []);

  // Initialize timer for current question
  useEffect(() => {
    if (currentQuestion && currentQuestion.answer === null) {
      setTimeLeft(currentQuestion.timeLimit);
      setTimerStarted(false);
      setQuestionSelected(false);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentQuestionIndex, questions.length]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [questions, currentQuestionIndex]);

  const startTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const generateNextQuestion = async () => {
    if (questions.length >= totalQuestions) {
      return;
    }

    setIsGenerating(true);
    try {
      geminiService.initialize(apiKey);
      const difficulty = questionSequence[questions.length];
      
      // Add retry logic for unique questions
      let attempts = 0;
      let question = null;
      
      while (attempts < 3) {
        question = await geminiService.generateQuestion(difficulty, questions);
        
        // Check if question is unique (more thorough check)
        const questionText = question.question.toLowerCase().trim();
        const isDuplicate = questions.some(q => {
          const existingText = q.question.toLowerCase().trim();
          // Check exact match or very similar (>80% similarity)
          if (existingText === questionText) return true;
          
          // Check if questions share too many words
          const words1 = existingText.split(/\s+/);
          const words2 = questionText.split(/\s+/);
          const commonWords = words1.filter(w => words2.includes(w) && w.length > 3);
          const similarity = (commonWords.length * 2) / (words1.length + words2.length);
          
          return similarity > 0.7; // 70% similarity threshold
        });
        
        if (!isDuplicate) {
          console.log(`✓ Generated unique ${difficulty} question on attempt ${attempts + 1}`);
          break;
        }
        
        console.log(`⚠ Duplicate detected, retrying... (attempt ${attempts + 1}/3)`);
        attempts++;
        if (attempts < 3) {
          await new Promise(resolve => setTimeout(resolve, 1500)); // Wait 1.5s before retry
        }
      }
      
      if (attempts === 3) {
        console.warn('⚠ Max retry attempts reached, using last generated question');
      }
      
      dispatch(addQuestion(question));
    } catch (error) {
      console.error('Error generating question:', error);
      message.error('Failed to generate question. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (isSubmitting) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    setIsSubmitting(true);
    try {
      // Save answer for the current question
      dispatch(answerQuestion({
        questionIndex: currentQuestionIndex,
        answer: currentAnswer,
        timeSpent
      }));

      // Score the answer
      geminiService.initialize(apiKey);
      const scoreData = await geminiService.scoreAnswer(
        currentQuestion,
        currentAnswer,
        timeSpent
      );

      dispatch(scoreQuestion({
        questionIndex: currentQuestionIndex,
        score: scoreData.score,
        feedback: scoreData.feedback
      }));

      // Clear current answer
      setCurrentAnswer('');
      setTimerStarted(false);
      setQuestionSelected(false);
      
      // Clear timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      // Check if all questions are answered
      if (questions.length >= totalQuestions) {
        // All 6 questions answered, complete interview
        await handleCompleteInterview();
      } else {
        // Generate next question
        await generateNextQuestion();
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
      message.error('Failed to submit answer. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAutoSubmit = async () => {
    if (!currentQuestion || currentQuestion.answer !== null || isSubmitting) return;
    
    message.warning('⏰ Time\'s up! Auto-submitting your answer...', 2);
    
    // Submit immediately
    await handleSubmitAnswer();
  };

  const handleCompleteInterview = async () => {
    try {
      geminiService.initialize(apiKey);
      const summary = await geminiService.generateFinalSummary(profile, questions);
      
      dispatch(completeInterview({
        totalScore: summary.totalScore,
        summary
      }));

      message.success('Interview completed!');
      setTimeout(() => {
        onComplete();
      }, 1000);
    } catch (error) {
      console.error('Error completing interview:', error);
      message.error('Failed to generate final summary.');
    }
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'green',
      medium: 'orange',
      hard: 'red'
    };
    return colors[difficulty] || 'blue';
  };

  const getTimerColor = () => {
    const percentage = (timeLeft / (currentQuestion?.timeLimit || 1)) * 100;
    if (percentage > 50) return '#52c41a';
    if (percentage > 20) return '#faad14';
    return '#ff4d4f';
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      {/* Progress Header */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Progress: {questions.filter(q => q.answer !== null).length} of {totalQuestions} answered
          </span>
          <Tag color="blue">
            {questions.length} / {totalQuestions} Generated
          </Tag>
        </div>
        <Progress
          percent={(questions.filter(q => q.answer !== null).length / totalQuestions) * 100}
          showInfo={false}
          strokeColor="#0ea5e9"
        />
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-white rounded-lg shadow-sm p-6 overflow-y-auto mb-4">
        <div className="space-y-6">
          {/* Show only current question */}
          {currentQuestion && (
            <div>
              {/* Question */}
              <div className="flex gap-3 mb-4">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-bold">Q{currentQuestionIndex + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="rounded-lg p-4 border-2 bg-primary-100 border-primary-500 shadow-md">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Tag color={getDifficultyColor(currentQuestion.difficulty)} className="text-xs font-semibold">
                          {currentQuestion.difficulty.toUpperCase()}
                        </Tag>
                        <span className="text-xs text-gray-600 font-medium">
                          ⏱️ {currentQuestion.timeLimit}s
                        </span>
                      </div>
                      {currentQuestion.answer === null && !questionSelected && (
                        <Button
                          type="primary"
                          size="small"
                          onClick={() => {
                            setQuestionSelected(true);
                            setTimerStarted(true);
                            setStartTime(Date.now());
                            startTimer();
                          }}
                          className="font-semibold"
                        >
                          Select to Answer
                        </Button>
                      )}
                      {currentQuestion.answer === null && questionSelected && (
                        <Tag color="green" className="font-semibold">
                          ✓ Answering Now
                        </Tag>
                      )}
                    </div>
                    <p className="text-gray-800 text-base leading-relaxed">{currentQuestion.question}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isGenerating && (
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">AI</span>
              </div>
              <div className="bg-primary-50 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                  <span className="text-gray-600">Generating next question...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Answer Input */}
      {currentQuestion && currentQuestion.answer === null && !isGenerating && questionSelected && (
        <div className="bg-gradient-to-br from-white to-blue-50 rounded-lg shadow-lg border-2 border-primary-300 p-6">
          {/* Timer Header */}
          <div className="flex items-center justify-between mb-4 pb-4 border-b-2 border-primary-200">
            <div className="flex items-center gap-3">
              <div className="bg-primary-500 rounded-full p-2">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xs text-gray-600 font-medium">
                  Time Remaining
                </div>
                <div className="text-2xl font-bold" style={{ color: getTimerColor() }}>
                  {`${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, '0')}`}
                </div>
              </div>
            </div>
            <Progress
              type="circle"
              percent={(timeLeft / currentQuestion.timeLimit) * 100}
              width={60}
              strokeWidth={8}
              strokeColor={getTimerColor()}
              format={() => (
                <span className="text-sm font-bold" style={{ color: getTimerColor() }}>
                  {timeLeft}s
                </span>
              )}
            />
          </div>

          {/* Answer Options */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              📝 Select Your Answer:
            </label>
            <Radio.Group
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              disabled={isSubmitting}
              className="w-full"
            >
              <div className="space-y-3">
                {currentQuestion.options && currentQuestion.options.map((option, index) => (
                  <Radio
                    key={index}
                    value={index.toString()}
                    className="w-full"
                    style={{ display: 'block' }}
                  >
                    <div className="p-3 rounded-lg border-2 border-gray-200 hover:border-primary-400 hover:bg-primary-50 transition-all cursor-pointer ml-2">
                      <span className="font-semibold text-primary-600 mr-2">
                        {String.fromCharCode(65 + index)}.
                      </span>
                      <span className="text-gray-800">{option}</span>
                    </div>
                  </Radio>
                ))}
              </div>
            </Radio.Group>
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-gray-500">
                {currentAnswer !== '' ? `Selected: Option ${String.fromCharCode(65 + parseInt(currentAnswer))}` : 'No option selected'}
              </span>
              <span className="text-xs text-gray-500">
                Question {currentQuestionIndex + 1} of {totalQuestions}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="primary"
            size="large"
            onClick={handleSubmitAnswer}
            disabled={isSubmitting || currentAnswer === ''}
            loading={isSubmitting}
            icon={<Send className="w-5 h-5" />}
            className="w-full h-12 text-base font-semibold"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
              borderColor: 'transparent'
            }}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Answer & Continue'}
          </Button>
        </div>
      )}
    </div>
  );
};

export default InterviewChat;
