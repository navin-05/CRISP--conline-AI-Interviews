import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Layout, Card, Typography, Button, Tag, Statistic, Row, Col, message } from 'antd';
import { Users, Home, Copy, CheckCircle } from 'lucide-react';
import CandidateList from '../components/interviewer/CandidateList';
import CandidateDetails from '../components/interviewer/CandidateDetails';
import Logo from '../components/Logo';
import { addCandidate } from '../store/interviewerSlice';

const { Content } = Layout;
const { Title, Text } = Typography;

const InterviewerPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const currentRoom = useSelector((state) => state.room.currentRoom);
  const roomCode = useSelector((state) => state.room.roomCode);
  const room = useSelector((state) => state.room.rooms[currentRoom]);
  
  // Get candidates from the current room
  const candidates = room?.candidates || [];

  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!roomCode || !currentRoom) {
      navigate('/');
    }
  }, [roomCode, currentRoom, navigate]);

  const handleCopyCode = () => {
    const candidateCode = room?.candidateCode || roomCode;
    navigator.clipboard.writeText(candidateCode);
    message.success('Candidate code copied to clipboard!');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleViewDetails = (candidate) => {
    setSelectedCandidate(candidate);
  };

  const handleBackToList = () => {
    setSelectedCandidate(null);
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const completedCandidates = candidates.filter(c => c.interviewStatus === 'completed').length;
  const avgScore = candidates.length > 0
    ? (candidates.reduce((sum, c) => sum + (c.totalScore || 0), 0) / candidates.length).toFixed(1)
    : 0;

  return (
    <Layout className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <Content className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Logo size="md" showText={false} />
              <div>
                <Title level={2} className="!mb-2">Interviewer Dashboard</Title>
                <Text className="text-gray-600">Monitor and evaluate candidates</Text>
              </div>
            </div>
            <Button
              icon={<Home className="w-4 h-4" />}
              onClick={handleBackToHome}
            >
              Back to Home
            </Button>
          </div>

          {/* Room Info Card */}
          <Card className="shadow-lg mb-6 bg-gradient-to-r from-primary-500 to-cyan-500">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <Text className="text-white text-sm block mb-3">Interview Room Codes</Text>
                
                {/* Interviewer Code */}
                <div className="mb-3">
                  <Text className="text-white text-xs block mb-1 opacity-75">Interviewer Code (Your Access)</Text>
                  <div className="flex items-center gap-2">
                    <div className="bg-white bg-opacity-20 rounded px-3 py-1">
                      <span className="text-white font-mono font-bold text-lg">{room?.interviewerCode || roomCode}</span>
                    </div>
                    <Button
                      type="default"
                      size="small"
                      icon={<Copy className="w-3 h-3" />}
                      onClick={() => {
                        navigator.clipboard.writeText(room?.interviewerCode || roomCode);
                        message.success('Interviewer code copied!');
                      }}
                      className="bg-white bg-opacity-30 text-white border-white"
                    />
                  </div>
                </div>

                {/* Candidate Code */}
                <div>
                  <Text className="text-white text-xs block mb-1 opacity-75">Candidate Code (Share with Candidates)</Text>
                  <div className="flex items-center gap-2">
                    <div className="bg-white bg-opacity-20 rounded px-3 py-1">
                      <span className="text-white font-mono font-bold text-lg">{room?.candidateCode}</span>
                    </div>
                    <Button
                      type="default"
                      size="small"
                      icon={copied ? <CheckCircle className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      onClick={handleCopyCode}
                      className="bg-white text-primary-600 border-white"
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
                  <Users className="w-8 h-8 text-white mx-auto mb-1" />
                  <Text className="text-white text-sm">
                    {room?.candidates?.length || 0} Candidates
                  </Text>
                </div>
              </div>
            </div>
          </Card>

          {/* Statistics */}
          <Row gutter={16} className="mb-6">
            <Col xs={24} sm={8}>
              <Card className="shadow-sm">
                <Statistic
                  title="Total Candidates"
                  value={candidates.length}
                  prefix={<Users className="w-5 h-5 text-primary-600" />}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card className="shadow-sm">
                <Statistic
                  title="Completed Interviews"
                  value={completedCandidates}
                  suffix={`/ ${candidates.length}`}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card className="shadow-sm">
                <Statistic
                  title="Average Score"
                  value={avgScore}
                  suffix="/ 60"
                  valueStyle={{ color: '#0ea5e9' }}
                />
              </Card>
            </Col>
          </Row>

          {/* Main Content */}
          {selectedCandidate ? (
            <CandidateDetails
              candidate={selectedCandidate}
              onBack={handleBackToList}
            />
          ) : (
            <CandidateList onViewDetails={handleViewDetails} />
          )}
        </div>
      </Content>
    </Layout>
  );
};

export default InterviewerPage;
