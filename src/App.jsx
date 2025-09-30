import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, Layout } from 'antd';
import HomePage from './pages/HomePage';
import CandidatePage from './pages/CandidatePage';
import InterviewerPage from './pages/InterviewerPage';

// Fixed Gemini API Key
const GEMINI_API_KEY = 'AIzaSyCEiKQ9eFQa_Msm-CgDJMle9wDh4jy0cCU';

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#0ea5e9',
          borderRadius: 8,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        },
      }}
    >
      <Router>
        <Layout className="min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage apiKey={GEMINI_API_KEY} />} />
            <Route path="/candidate" element={<CandidatePage apiKey={GEMINI_API_KEY} />} />
            <Route path="/interviewer" element={<InterviewerPage apiKey={GEMINI_API_KEY} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </ConfigProvider>
  );
}

export default App;
