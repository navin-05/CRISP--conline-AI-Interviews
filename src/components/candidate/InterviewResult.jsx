import { Card, Button } from 'antd';
import { CheckCircle, Sparkles, Mail, Clock } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const InterviewResult = ({ onBackToHome }) => {
  const { profile } = useSelector((state) => state.candidate);
  const navigate = useNavigate();

  const handleBackHome = () => {
    if (onBackToHome) {
      onBackToHome();
    } else {
      navigate('/');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Animated Success Icon */}
      <div className="text-center mb-8 animate-fadeIn">
        <div className="relative inline-block">
          {/* Animated rings */}
          <div className="absolute inset-0 animate-ping">
            <div className="w-32 h-32 bg-green-400 rounded-full opacity-20"></div>
          </div>
          <div className="absolute inset-0 animate-pulse">
            <div className="w-32 h-32 bg-green-300 rounded-full opacity-30"></div>
          </div>
          
          {/* Main icon */}
          <div className="relative w-32 h-32 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl animate-bounceIn">
            <CheckCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
          </div>
        </div>
        
        <h1 className="text-5xl font-bold text-gray-800 mb-4 animate-slideUp">
          Thank You! 🎉
        </h1>
        <p className="text-xl text-gray-600 animate-slideUp animation-delay-100">
          Your interview has been successfully submitted
        </p>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slideUp animation-delay-200">
        {/* Card 1 */}
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-green-500">
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Submitted Successfully</h3>
            <p className="text-sm text-gray-600">
              All your answers have been recorded
            </p>
          </div>
        </Card>

        {/* Card 2 */}
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-blue-500">
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Under Review</h3>
            <p className="text-sm text-gray-600">
              Our team will evaluate your responses
            </p>
          </div>
        </Card>

        {/* Card 3 */}
        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-purple-500">
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">We'll Contact You</h3>
            <p className="text-sm text-gray-600">
              Results will be sent to your email
            </p>
          </div>
        </Card>
      </div>

      {/* Candidate Info */}
      <Card className="shadow-lg mb-8 bg-gradient-to-r from-blue-50 to-cyan-50 animate-slideUp animation-delay-300">
        <div className="py-6 px-8">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-primary-600" />
            <h3 className="text-xl font-bold text-gray-800">Interview Details</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600 font-medium">Candidate Name:</span>
              <span className="text-gray-800 font-semibold">{profile.name || 'N/A'}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600 font-medium">Email:</span>
              <span className="text-gray-800 font-semibold">{profile.email || 'N/A'}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600 font-medium">Status:</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                <CheckCircle className="w-4 h-4" />
                Completed
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Message Card */}
      <Card className="shadow-lg mb-8 animate-slideUp animation-delay-400">
        <div className="py-8 px-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">What Happens Next?</h3>
          <div className="max-w-2xl mx-auto space-y-4 text-left">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-bold">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Evaluation</h4>
                <p className="text-gray-600">Our AI system and hiring team will review your responses thoroughly.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-bold">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Assessment</h4>
                <p className="text-gray-600">Your technical skills and problem-solving abilities will be assessed.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-bold">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Notification</h4>
                <p className="text-gray-600">We'll send you an email with the results and next steps within 2-3 business days.</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Action Button */}
      <div className="text-center animate-slideUp animation-delay-500">
        <Button
          type="primary"
          size="large"
          onClick={handleBackHome}
          className="px-8 py-6 h-auto text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
          style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
            borderColor: 'transparent'
          }}
        >
          Back to Home
        </Button>
        <p className="text-sm text-gray-500 mt-4">
          Thank you for your time and effort. Good luck! 🍀
        </p>
      </div>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }

        .animate-bounceIn {
          animation: bounceIn 0.8s ease-out;
        }

        .animation-delay-100 {
          animation-delay: 0.1s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
};

export default InterviewResult;
