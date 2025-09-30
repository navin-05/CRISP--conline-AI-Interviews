import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Input, Button, message, Divider, Typography } from 'antd';
import { Plus, LogIn, Users, Sparkles } from 'lucide-react';
import { createRoom, joinRoom } from '../store/roomSlice';
import { generateRoomCode, generateInterviewerCode, generateCandidateCode, isValidRoomCode, getRoleFromCode, getRoomIdFromCode } from '../utils/roomCodeGenerator';
import Logo from '../components/Logo';

const { Title, Text } = Typography;

const HomePage = ({ apiKey }) => {
  const [joinCode, setJoinCode] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const rooms = useSelector((state) => state.room.rooms);

  const handleCreateRoom = () => {
    setIsCreating(true);
    const roomId = generateRoomCode(); // Base room ID
    const interviewerCode = generateInterviewerCode();
    const candidateCode = generateCandidateCode();
    
    dispatch(createRoom({ roomId, interviewerCode, candidateCode }));
    dispatch(joinRoom({ roomId, roomCode: interviewerCode, role: 'interviewer' }));
    
    message.success({
      content: (
        <div>
          <div className="font-bold mb-2">Room Created Successfully!</div>
          <div className="text-sm">
            <div>Interviewer Code: <span className="font-mono font-bold text-blue-600">{interviewerCode}</span></div>
            <div>Candidate Code: <span className="font-mono font-bold text-green-600">{candidateCode}</span></div>
          </div>
        </div>
      ),
      duration: 8
    });
    
    setTimeout(() => {
      navigate('/interviewer');
    }, 500);
  };

  const handleJoinRoom = () => {
    const code = joinCode.toUpperCase().trim();
    
    if (!isValidRoomCode(code)) {
      message.error('Invalid room code format. Use format: INT-XXXXXX or CAN-XXXXXX');
      return;
    }

    const role = getRoleFromCode(code);
    
    if (!role) {
      message.error('Invalid room code. Please check and try again.');
      return;
    }
    
    const roomId = getRoomIdFromCode(code);
    
    // Find the room by checking if any room has matching codes
    const existingRoom = Object.entries(rooms).find(([id, room]) => 
      room.interviewerCode === code || room.candidateCode === code
    );
    
    if (!existingRoom) {
      message.error('Room not found. Please check the code or create a new room.');
      return;
    }

    dispatch(joinRoom({ roomId: existingRoom[0], roomCode: code, role }));
    
    message.success(`Joined as ${role}!`);
    setTimeout(() => {
      navigate(role === 'interviewer' ? '/interviewer' : '/candidate');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-6">
            <Logo size="xl" showText={true} />
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary-600" />
            <Text className="text-gray-600 text-lg">
              Powered by Gemini AI - Smart Technical Interviews
            </Text>
          </div>
        </div>

        {/* Main Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Create Room Card */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-10 h-10 text-white" />
              </div>
              <Title level={3} className="!mb-2">Create Interview Space</Title>
              <Text className="text-gray-600 block mb-6">
                Start a new interview session and get a unique room code
              </Text>
              <Button
                type="primary"
                size="large"
                onClick={handleCreateRoom}
                loading={isCreating}
                icon={<Plus className="w-5 h-5" />}
                className="w-full"
              >
                Create New Room
              </Button>
            </div>
          </Card>

          {/* Join Room Card */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogIn className="w-10 h-10 text-white" />
              </div>
              <Title level={3} className="!mb-2">Join Interview Space</Title>
              <Text className="text-gray-600 block mb-6">
                Enter the room code to join as candidate or interviewer
              </Text>
              <Input
                size="large"
                placeholder="Enter room code (e.g., INT-ABC123 or CAN-XYZ789)"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                onPressEnter={handleJoinRoom}
                className="mb-4"
              />
              <Button
                type="primary"
                size="large"
                onClick={handleJoinRoom}
                disabled={!joinCode.trim()}
                icon={<LogIn className="w-5 h-5" />}
                className="w-full"
                style={{ background: '#10b981', borderColor: '#10b981' }}
              >
                Join Room
              </Button>
            </div>
          </Card>
        </div>

        <Divider />

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="text-center p-4 bg-white rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <Text className="font-semibold block mb-1">Resume Analysis</Text>
            <Text className="text-xs text-gray-600">AI extracts key information automatically</Text>
          </div>

          <div className="text-center p-4 bg-white rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <Text className="font-semibold block mb-1">Timed Questions</Text>
            <Text className="text-xs text-gray-600">6 questions with adaptive difficulty</Text>
          </div>

          <div className="text-center p-4 bg-white rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <Text className="font-semibold block mb-1">AI Scoring</Text>
            <Text className="text-xs text-gray-600">Instant feedback and evaluation</Text>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
