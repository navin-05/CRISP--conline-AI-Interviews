import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Input, Progress, Tag, message, Radio } from 'antd';
import { Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { addQuestion, answerQuestion, scoreQuestion, nextQuestion, completeInterview } from '../../store/candidateSlice';
import geminiService from '../../services/geminiService';

const { TextArea } = Input;

const InterviewChat = ({ apiKey, onComplete }) => {
  const dispatch = useDispatch();
  const { profile, questions, currentQuestionIndex } = useSelector((state) => state.candidate);
  
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(null);
  const [timerStarted, setTimerStarted] = useState(false);
  
  const timerRef = useRef(null);
  const chatEndRef = useRef(null);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = 6;
  const questionSequence = ['easy', 'easy', 'medium', 'medium', 'hard', 'hard'];

  useEffect(() => {
    if (questions.length === 0) {
      generateNextQuestion();
    }
  }, []);

  // Auto-generate next question when current batch is answered
  useEffect(() => {
    const unansweredCount = questions.filter(q => q.answer === null).length;
    const answeredCount = questions.filter(q => q.answer !== null).length;
    
    // If we have answered questions and no unanswered ones, but haven't reached 6 total
    if (answeredCount > 0 && unansweredCount === 0 && questions.length < totalQuestions && !isGenerating) {
      generateNextQuestion();
    }
  }, [questions, isGenerating]);

  // Initialize time when question is selected, but don't start timer
  useEffect(() => {
    if (selectedQuestionIndex !== null && questions[selectedQuestionIndex]) {
      const selectedQ = questions[selectedQuestionIndex];
      if (selectedQ.answer === null) {
        setTimeLeft(selectedQ.timeLimit);
        setTimerStarted(false); // Reset timer started flag
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [selectedQuestionIndex]);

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
      // Save answer for the selected question
      dispatch(answerQuestion({
        questionIndex: selectedQuestionIndex,
        answer: currentAnswer,
        timeSpent
      }));

      // Score the answer
      geminiService.initialize(apiKey);
      const selectedQuestion = questions[selectedQuestionIndex];
      const scoreData = await geminiService.scoreAnswer(
        selectedQuestion,
        currentAnswer,
        timeSpent
      );

      dispatch(scoreQuestion({
        questionIndex: selectedQuestionIndex,
        score: scoreData.score,
        feedback: scoreData.feedback
      }));

      // Clear current answer and selection IMMEDIATELY
      setCurrentAnswer('');
      setSelectedQuestionIndex(null);
      
      // Clear timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      // Check if all questions are answered
      const allAnswered = questions.every((q, idx) => {
        if (idx === selectedQuestionIndex) return true; // Current question just answered
        return q.answer !== null;
      });

      if (allAnswered && questions.length >= totalQuestions) {
        // All 6 questions answered, complete interview
        await handleCompleteInterview();
      } else if (questions.length < totalQuestions) {
        // Generate next question if needed
        const unansweredCount = questions.filter((q, idx) => 
          idx === selectedQuestionIndex ? false : q.answer === null
        ).length;
        
        // Generate if no unanswered questions remain
        if (unansweredCount === 0) {
          await generateNextQuestion();
        }
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
      message.error('Failed to submit answer. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAutoSubmit = async () => {
    const questionToSubmit = questions[selectedQuestionIndex];
    if (!questionToSubmit || questionToSubmit.answer !== null || isSubmitting) return;
    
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
          {questions.map((q, index) => (
            <div key={q.id}>
              {/* Question */}
              <div className="flex gap-3 mb-4">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm font-bold">Q{index + 1}</span>
                </div>
                <div className="flex-1">
                  <div className={`rounded-lg p-4 border-2 transition-all ${
                    selectedQuestionIndex === index 
                      ? 'bg-primary-100 border-primary-500 shadow-md' 
                      : 'bg-primary-50 border-transparent'
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Tag color={getDifficultyColor(q.difficulty)} className="text-xs font-semibold">
                          {q.difficulty.toUpperCase()}
                        </Tag>
                        <span className="text-xs text-gray-600 font-medium">
                          ⏱️ {q.timeLimit}s
                        </span>
                      </div>
                      {q.answer === null && (
                        <Button
                          type={selectedQuestionIndex === index ? "primary" : "default"}
                          size="small"
                          onClick={() => {
                            setSelectedQuestionIndex(index);
                            setTimeLeft(q.timeLimit);
                            setCurrentAnswer(''); // Clear previous answer
                            setTimerStarted(false); // Reset timer
                            if (timerRef.current) {
                              clearInterval(timerRef.current);
                            }
                          }}
                          className="font-semibold"
                        >
                          {selectedQuestionIndex === index ? '✓ Selected' : 'Select to Answer'}
                        </Button>
                      )}
                    </div>
                    <p className="text-gray-800 text-base leading-relaxed">{q.question}</p>
                  </div>
                </div>
              </div>

              {/* Answer bubble removed - candidate won't see their answers during interview */}
            </div>
          ))}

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
      {selectedQuestionIndex !== null && questions[selectedQuestionIndex] && questions[selectedQuestionIndex].answer === null && !isGenerating && (
        <div className="bg-gradient-to-br from-white to-blue-50 rounded-lg shadow-lg border-2 border-primary-300 p-6">
          {/* Timer Header */}
          <div className="flex items-center justify-between mb-4 pb-4 border-b-2 border-primary-200">
            <div className="flex items-center gap-3">
              <div className="bg-primary-500 rounded-full p-2">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xs text-gray-600 font-medium">
                  {timerStarted ? 'Time Remaining' : 'Ready to Start'}
                </div>
                <div className="text-2xl font-bold" style={{ color: timerStarted ? getTimerColor() : '#10B981' }}>
                  {timerStarted 
                    ? `${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, '0')}`
                    : 'Start typing...'
                  }
                </div>
              </div>
            </div>
            <Progress
              type="circle"
              percent={(timeLeft / questions[selectedQuestionIndex].timeLimit) * 100}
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

          {/* Answer Input */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📝 Your Answer:
            </label>
            <TextArea
              value={currentAnswer}
              onChange={(e) => {
                const newValue = e.target.value;
                setCurrentAnswer(newValue);
                
                // Start timer when first character is typed
                if (!timerStarted && newValue.length === 1) {
                  setTimerStarted(true);
                  setStartTime(Date.now());
                  startTimer();
                }
              }}
              placeholder="Type your detailed answer here... Be specific and thorough."
              rows={6}
              className="text-base"
              disabled={isSubmitting}
              style={{
                borderRadius: '8px',
                borderColor: '#0ea5e9',
                fontSize: '15px'
              }}
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-500">
                {currentAnswer.length} characters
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
            disabled={isSubmitting || !currentAnswer.trim()}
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
      
      {/* Instruction when no question selected */}
      {!isGenerating && selectedQuestionIndex === null && questions.some(q => q.answer === null) && (
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-300 rounded-lg p-6 text-center">
          <AlertCircle className="w-12 h-12 text-blue-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Select Any Question to Answer</h3>
          <p className="text-gray-600 mb-2">
            Click the <strong>"Select to Answer"</strong> button next to any unanswered question to start the timer.
          </p>
          <p className="text-sm text-gray-500">
            💡 You can answer questions in any order you prefer!
          </p>
        </div>
      )}
    </div>
  );
};

export default InterviewChat;
