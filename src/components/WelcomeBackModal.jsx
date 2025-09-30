import { Modal, Button, Typography, Tag } from 'antd';
import { Clock, User, FileText } from 'lucide-react';

const { Title, Text } = Typography;

const WelcomeBackModal = ({ visible, candidateData, onResume, onStartNew }) => {
  const { profile, currentQuestionIndex, questions, interviewStatus } = candidateData;

  const getProgressText = () => {
    if (interviewStatus === 'completed') {
      return 'Interview Completed';
    }
    return `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  };

  const getStatusColor = () => {
    if (interviewStatus === 'completed') return 'success';
    if (interviewStatus === 'paused') return 'warning';
    return 'processing';
  };

  return (
    <Modal
      open={visible}
      footer={null}
      closable={false}
      width={500}
      centered
    >
      <div className="text-center py-4">
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Clock className="w-8 h-8 text-primary-600" />
        </div>
        
        <Title level={3} className="!mb-2">Welcome Back!</Title>
        <Text className="text-gray-600 block mb-6">
          We found an unfinished interview session
        </Text>

        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-600" />
              <Text className="text-sm">
                <strong>Candidate:</strong> {profile.name || 'Not set'}
              </Text>
            </div>
            
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-gray-600" />
              <Text className="text-sm">
                <strong>Progress:</strong> {getProgressText()}
              </Text>
            </div>

            <div className="flex items-center gap-2">
              <Tag color={getStatusColor()}>
                {interviewStatus.toUpperCase().replace('_', ' ')}
              </Tag>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {interviewStatus !== 'completed' && (
            <Button
              type="primary"
              size="large"
              onClick={onResume}
              className="w-full"
            >
              Resume Interview
            </Button>
          )}
          
          <Button
            size="large"
            onClick={onStartNew}
            className="w-full"
            danger={interviewStatus !== 'completed'}
          >
            Start New Interview
          </Button>
        </div>

        {interviewStatus !== 'completed' && (
          <Text className="text-xs text-gray-500 mt-4 block">
            Starting a new interview will discard your current progress
          </Text>
        )}
      </div>
    </Modal>
  );
};

export default WelcomeBackModal;
