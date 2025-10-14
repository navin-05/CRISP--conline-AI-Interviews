import { Card, Button, Tag, Divider, Progress, Timeline } from 'antd';
import { ArrowLeft, User, Mail, Phone, Trophy, CheckCircle, XCircle, TrendingUp, Clock } from 'lucide-react';

const CandidateDetails = ({ candidate, onBack }) => {
  if (!candidate) return null;

  const { profile, questions, totalScore, summary, interviewStatus, startTime } = candidate;
  const maxScore = (questions?.length || 6) * 10;
  const percentage = maxScore > 0 ? ((totalScore / maxScore) * 100).toFixed(1) : 0;

  const getRecommendationColor = (recommendation) => {
    if (recommendation?.includes('HIRE')) return 'success';
    if (recommendation?.includes('MAYBE')) return 'warning';
    return 'error';
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'green',
      medium: 'orange',
      hard: 'red'
    };
    return colors[difficulty] || 'blue';
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button
        icon={<ArrowLeft className="w-4 h-4" />}
        onClick={onBack}
      >
        Back to List
      </Button>

      {/* Profile Card */}
      <Card className="shadow-lg">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{profile?.name || 'N/A'}</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{profile?.email || 'N/A'}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{profile?.phone || 'N/A'}</span>
              </div>
              {startTime && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{new Date(startTime).toLocaleString()}</span>
                </div>
              )}
            </div>

            <Tag color={interviewStatus === 'completed' ? 'success' : 'processing'}>
              {interviewStatus?.toUpperCase().replace('_', ' ')}
            </Tag>
          </div>

          <div className="text-center">
            <Progress
              type="circle"
              percent={parseFloat(percentage)}
              width={120}
              strokeColor={{
                '0%': '#0ea5e9',
                '100%': '#06b6d4',
              }}
              format={() => (
                <div>
                  <div className="text-3xl font-bold text-gray-800">{totalScore || 0}</div>
                  <div className="text-xs text-gray-500">out of {maxScore}</div>
                </div>
              )}
            />
          </div>
        </div>
      </Card>

      {/* Summary Card */}
      {summary && (
        <Card title="AI Evaluation Summary" className="shadow-lg">
          <div className="mb-4">
            <Tag color={getRecommendationColor(summary.recommendation)} className="text-base px-3 py-1">
              {summary.recommendation}
            </Tag>
          </div>

          <p className="text-gray-700 mb-4">{summary.overallPerformance}</p>

          <Divider />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            {/* Strengths */}
            <div>
              <h4 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Strengths
              </h4>
              <ul className="space-y-2">
                {summary.strengths?.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span className="text-gray-700">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div>
              <h4 className="font-semibold text-orange-600 mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Areas for Improvement
              </h4>
              <ul className="space-y-2">
                {summary.weaknesses?.map((weakness, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-orange-500 mt-1">•</span>
                    <span className="text-gray-700">{weakness}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-2">Detailed Feedback</h4>
            <p className="text-gray-700">{summary.detailedFeedback}</p>
          </div>
        </Card>
      )}

      {/* Interview Chat History */}
      <Card title="Interview Chat History" className="shadow-lg">
        {questions && questions.length > 0 ? (
          <Timeline
            items={questions.map((q, index) => ({
              color: getDifficultyColor(q.difficulty),
              children: (
                <div key={q.id} className="pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-gray-800">Question {index + 1}</span>
                    <Tag color={getDifficultyColor(q.difficulty)}>{q.difficulty}</Tag>
                    <span className="text-sm text-gray-500">
                      {q.timeSpent}s / {q.timeLimit}s
                    </span>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-3 mb-2">
                    <p className="text-gray-800">{q.question}</p>
                  </div>

                  {/* MCQ Options */}
                  {q.options && q.options.length > 0 && (
                    <div className="mb-2 space-y-2">
                      {q.options.map((option, optIndex) => {
                        const isSelected = parseInt(q.answer) === optIndex;
                        const isCorrect = q.correctAnswer === optIndex;
                        return (
                          <div
                            key={optIndex}
                            className={`rounded-lg p-3 border-2 ${
                              isSelected && isCorrect
                                ? 'bg-green-50 border-green-500'
                                : isSelected && !isCorrect
                                ? 'bg-red-50 border-red-500'
                                : isCorrect
                                ? 'bg-green-50 border-green-300'
                                : 'bg-gray-50 border-gray-200'
                            }`}
                          >
                            <span className="font-semibold mr-2">
                              {String.fromCharCode(65 + optIndex)}.
                            </span>
                            <span>{option}</span>
                            {isSelected && (
                              <Tag color={isCorrect ? 'success' : 'error'} className="ml-2">
                                {isCorrect ? 'Selected ✓' : 'Selected ✗'}
                              </Tag>
                            )}
                            {!isSelected && isCorrect && (
                              <Tag color="success" className="ml-2">
                                Correct Answer
                              </Tag>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Fallback for non-MCQ */}
                  {(!q.options || q.options.length === 0) && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-2">
                      <p className="text-sm text-gray-700">
                        <strong>Answer:</strong> {q.answer || '(No answer provided)'}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg p-3">
                    <div>
                      <p className="text-sm text-gray-700">
                        <strong>Feedback:</strong> {q.feedback || 'N/A'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-primary-600">{q.score || 0}/10</div>
                    </div>
                  </div>
                </div>
              ),
            }))}
          />
        ) : (
          <p className="text-gray-500 text-center py-8">No interview data available</p>
        )}
      </Card>
    </div>
  );
};

export default CandidateDetails;
