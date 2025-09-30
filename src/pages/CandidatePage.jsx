import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Layout, Steps, Typography } from 'antd';
import { FileText, MessageSquare, Trophy } from 'lucide-react';
import ResumeUpload from '../components/candidate/ResumeUpload';
import InterviewChat from '../components/candidate/InterviewChat';
import InterviewResult from '../components/candidate/InterviewResult';
import WelcomeBackModal from '../components/WelcomeBackModal';
import Logo from '../components/Logo';
import { resetCandidate, startInterview } from '../store/candidateSlice';
import { addCandidateToRoom } from '../store/roomSlice';

const { Content } = Layout;
const { Title } = Typography;

const CandidatePage = ({ apiKey }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const candidateState = useSelector((state) => state.candidate);
  const { interviewStatus, profile } = candidateState;
  const currentRoom = useSelector((state) => state.room.currentRoom);

  const [currentStep, setCurrentStep] = useState(0);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);

  useEffect(() => {
    // Check if there's an existing session
    if (interviewStatus !== 'not_started' && profile.id) {
      setShowWelcomeBack(true);
    }
  }, []);

  useEffect(() => {
    // Update step based on interview status
    if (interviewStatus === 'not_started') {
      setCurrentStep(0);
    } else if (interviewStatus === 'in_progress' || interviewStatus === 'paused') {
      setCurrentStep(1);
    } else if (interviewStatus === 'completed') {
      setCurrentStep(2);
      // Sync candidate data to room when interview completes
      if (currentRoom && profile.id) {
        dispatch(addCandidateToRoom({
          roomId: currentRoom,
          candidate: candidateState
        }));
      }
    }
  }, [interviewStatus, currentRoom, profile.id, candidateState, dispatch]);

  const handleResumeSession = () => {
    setShowWelcomeBack(false);
    if (interviewStatus === 'completed') {
      setCurrentStep(2);
    } else {
      setCurrentStep(1);
    }
  };

  const handleStartNew = () => {
    dispatch(resetCandidate());
    setShowWelcomeBack(false);
    setCurrentStep(0);
  };

  const handleResumeComplete = () => {
    dispatch(startInterview());
    setCurrentStep(1);
  };

  const handleInterviewComplete = () => {
    setCurrentStep(2);
  };

  const handleBackToHome = () => {
    dispatch(resetCandidate());
    navigate('/');
  };

  const steps = [
    {
      title: 'Upload Resume',
      icon: <FileText className="w-5 h-5" />,
    },
    {
      title: 'Interview',
      icon: <MessageSquare className="w-5 h-5" />,
    },
    {
      title: 'Results',
      icon: <Trophy className="w-5 h-5" />,
    },
  ];

  return (
    <Layout className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <Content className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Logo size="md" showText={true} />
            </div>
            <Title level={2} className="!mb-2">Candidate Interview</Title>
            <p className="text-gray-600">Complete your technical assessment</p>
          </div>

          {/* Steps */}
          <div className="mb-8 bg-white rounded-lg shadow-sm p-6">
            <Steps
              current={currentStep}
              items={steps.map((step) => ({
                title: step.title,
                icon: step.icon,
              }))}
            />
          </div>

          {/* Content */}
          <div className="min-h-[500px]">
            {currentStep === 0 && (
              <ResumeUpload onComplete={handleResumeComplete} apiKey={apiKey} />
            )}
            {currentStep === 1 && (
              <InterviewChat apiKey={apiKey} onComplete={handleInterviewComplete} />
            )}
            {currentStep === 2 && (
              <InterviewResult onBackToHome={handleBackToHome} />
            )}
          </div>
        </div>
      </Content>

      {/* Welcome Back Modal */}
      <WelcomeBackModal
        visible={showWelcomeBack}
        candidateData={candidateState}
        onResume={handleResumeSession}
        onStartNew={handleStartNew}
      />
    </Layout>
  );
};

export default CandidatePage;
