# CRISP - AI Interview Assistant

**C**omprehensive **R**eal-time **I**ntelligent **S**mart **P**latform

A comprehensive AI-powered interview platform that automates technical assessments with intelligent question generation, real-time evaluation, and detailed candidate analytics. Powered by Google Gemini AI.

## Features

### 🎯 Core Features
- **Smart Room Management**: Create/join interview spaces with unique codes
- **Dual Roles**: Separate interfaces for candidates and interviewers
- **AI Resume Parsing**: Automatic extraction of candidate information (PDF/DOCX/TXT)
- **Dynamic Question Generation**: AI generates 6 questions (2 Easy, 2 Medium, 2 Hard)
- **Timed Assessments**: Auto-submit with countdown timers (Easy: 20s, Medium: 60s, Hard: 120s)
- **Real-time Scoring**: Instant AI evaluation with detailed feedback
- **Comprehensive Dashboard**: Interviewer view with candidate rankings and analytics
- **Session Persistence**: Resume interrupted sessions with "Welcome Back" modal
- **Search & Sort**: Advanced filtering for candidate management

### 👤 Candidate Workflow
1. Join interview space with room code
2. Upload resume (AI extracts name, email, phone)
3. Complete profile with editable fields
4. Answer 6 AI-generated technical questions
5. View detailed results and AI feedback

### 👨‍💼 Interviewer Workflow
1. Create interview space (get unique code)
2. Share code with candidates
3. Monitor real-time candidate progress
4. View detailed candidate profiles
5. Access complete interview transcripts
6. Review AI evaluations and recommendations

## Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router DOM
- **State Management**: Redux Toolkit + Redux Persist
- **UI Library**: Ant Design
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI**: Google Gemini API (gemini-2.5-flash)
- **File Parsing**: PDF.js + Mammoth.js
- **Build Tool**: Vite

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Gemini API Key

1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

3. Add your API key to `.env`:

```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Run the Application

```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Usage

### For Interviewers
1. Click **"Create Interview Space"** on the home page
2. Copy the generated 6-character room code
3. Share the code with candidates
4. Monitor candidates in real-time from the dashboard
5. View detailed evaluations and chat histories

### For Candidates
1. Click **"Join Interview Space"** and enter the room code
2. Upload your resume (PDF, DOCX, or TXT)
3. Review and complete your profile information
4. Answer 6 AI-generated questions within time limits
5. View your final score and detailed feedback

## Supported File Formats

- PDF (.pdf) - Full text extraction
- Word Documents (.docx) - Complete parsing
- Text Files (.txt) - Direct text reading

## Project Structure

```
ai-interview-assistant/
├── src/
│   ├── components/
│   │   ├── candidate/
│   │   │   ├── ResumeUpload.jsx      # Resume upload & parsing
│   │   │   ├── InterviewChat.jsx     # Timed interview interface
│   │   │   └── InterviewResult.jsx   # Final results display
│   │   ├── interviewer/
│   │   │   ├── CandidateList.jsx     # Dashboard candidate list
│   │   │   └── CandidateDetails.jsx  # Detailed candidate view
│   │   ├── ApiKeyInput.jsx           # API key configuration
│   │   └── WelcomeBackModal.jsx      # Session resume modal
│   ├── pages/
│   │   ├── HomePage.jsx              # Landing page
│   │   ├── CandidatePage.jsx         # Candidate workflow
│   │   └── InterviewerPage.jsx       # Interviewer dashboard
│   ├── services/
│   │   └── geminiService.js          # Gemini API integration
│   ├── store/
│   │   ├── store.js                  # Redux store configuration
│   │   ├── roomSlice.js              # Room management
│   │   ├── candidateSlice.js         # Candidate state
│   │   └── interviewerSlice.js       # Interviewer state
│   ├── utils/
│   │   ├── fileParser.js             # PDF/DOCX parsing
│   │   └── roomCodeGenerator.js      # Room code utilities
│   ├── App.jsx                       # Main app with routing
│   ├── main.jsx                      # Application entry point
│   └── index.css                     # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## License

MIT
