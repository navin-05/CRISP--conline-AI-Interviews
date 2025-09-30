# AI Interview Assistant - Complete Usage Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [API Key Setup](#api-key-setup)
3. [Interviewer Guide](#interviewer-guide)
4. [Candidate Guide](#candidate-guide)
5. [Troubleshooting](#troubleshooting)
6. [Best Practices](#best-practices)

---

## Getting Started

### Prerequisites
- Node.js 16+ installed
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Google Gemini API key

### Installation

```bash
# Clone or navigate to the project directory
cd Gemini-check

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will open at `http://localhost:3000`

---

## API Key Setup

### Option 1: In-App Configuration (Recommended)
1. Open the application
2. You'll see an API key input at the top
3. Click "Get your free API key from Google AI Studio" link
4. Sign in with your Google account
5. Create a new API key
6. Copy and paste it into the input field
7. Click "Save"

### Option 2: Environment Variable
1. Create a `.env` file in the project root
2. Add: `VITE_GEMINI_API_KEY=your_api_key_here`
3. Restart the development server

**Note**: The API key is stored in your browser's localStorage and never shared.

---

## Interviewer Guide

### Creating an Interview Space

1. **Navigate to Home Page**
   - You'll see two main options: "Create Interview Space" and "Join Interview Space"

2. **Click "Create Interview Space"**
   - A unique 6-character room code will be generated (e.g., `ABC123`)
   - You'll be automatically redirected to the Interviewer Dashboard

3. **Share the Room Code**
   - The room code is displayed prominently at the top
   - Click the "Copy" button to copy it to clipboard
   - Share this code with candidates via email, chat, etc.

### Using the Dashboard

#### Overview Section
- **Room Code Card**: Shows your unique code with copy button
- **Statistics**: 
  - Total Candidates: Number of people who joined
  - Completed Interviews: How many finished
  - Average Score: Mean score across all candidates

#### Candidate List
The main table shows all candidates with:
- **Rank**: Position based on score (top 3 get trophy icons)
- **Candidate Info**: Name and email
- **Score**: Total points and percentage
- **Status**: Current interview state
- **Questions**: Progress (e.g., 6/6)
- **Action**: "View" button for details

#### Search & Filter
- **Search Bar**: Type name, email, or phone to filter
- **Sort By**: Choose score, name, or date
- **Sort Order**: Ascending or descending

#### Viewing Candidate Details
1. Click "View" button on any candidate
2. You'll see:
   - **Profile Card**: Contact information and overall score
   - **AI Summary**: Recommendation (HIRE/MAYBE/REJECT), strengths, weaknesses
   - **Interview Transcript**: Complete Q&A history with scores and feedback
3. Click "Back to List" to return

### Best Practices for Interviewers
- ✅ Create the room before candidates join
- ✅ Keep the dashboard open during interviews
- ✅ Review AI summaries but use your judgment
- ✅ Check the complete transcript for context
- ✅ Compare candidates using the sort features

---

## Candidate Guide

### Joining an Interview

1. **Get the Room Code**
   - Your interviewer will provide a 6-character code

2. **Navigate to Home Page**
   - Click "Join Interview Space"

3. **Enter the Code**
   - Type or paste the 6-character code
   - Click "Join Room"
   - You'll be redirected to the Candidate Interview page

### Step 1: Upload Resume

1. **Upload Your Resume**
   - Drag and drop your resume file, OR
   - Click the upload area to browse files
   - Supported formats: PDF, DOCX, TXT

2. **Wait for Processing**
   - The AI will extract your information (5-10 seconds)
   - You'll see a loading spinner

3. **Review Extracted Information**
   - **Name**: Your full name
   - **Email**: Your email address
   - **Phone**: Your phone number
   - Fields highlighted in red are missing or empty

4. **Edit if Needed**
   - Click on any field to edit
   - All fields are required (marked with *)
   - Ensure accuracy before continuing

5. **Click "Continue to Interview"**
   - Button is disabled until all fields are filled

### Step 2: Complete the Interview

#### Interview Format
- **6 Questions Total**: 2 Easy, 2 Medium, 2 Hard
- **Timed**: Each question has a countdown timer
- **One at a Time**: Questions appear sequentially

#### Question Timers
- 🟢 **Easy**: 20 seconds
- 🟠 **Medium**: 60 seconds
- 🔴 **Hard**: 120 seconds (2 minutes)

#### Answering Questions

1. **Read the Question**
   - Appears in a blue bubble with difficulty tag
   - Timer starts immediately

2. **Type Your Answer**
   - Use the text area at the bottom
   - You can type as much as needed

3. **Watch the Timer**
   - Circular progress indicator shows time remaining
   - Timer changes color: Green → Yellow → Red

4. **Submit Your Answer**
   - Click "Submit Answer" button
   - Or wait for auto-submit when time expires

5. **View Feedback**
   - After submission, you'll see:
     - Your answer
     - Score (0-10)
     - AI feedback

6. **Next Question**
   - Automatically moves to next question
   - Progress bar shows your position (e.g., Question 2 of 6)

#### Tips for Better Scores
- ✅ Be specific and technical
- ✅ Mention relevant technologies
- ✅ Explain your reasoning
- ✅ Use proper terminology
- ✅ Answer within time limits for bonus points
- ❌ Don't leave answers blank
- ❌ Don't give one-word answers

### Step 3: View Results

After completing all 6 questions:

1. **Final Score**
   - Circular progress showing your percentage
   - Total points out of 60
   - Recommendation tag (HIRE/MAYBE/REJECT)

2. **Performance Summary**
   - Overall performance description
   - Your strengths (green checkmarks)
   - Areas for improvement (orange icons)
   - Detailed feedback paragraph

3. **Question Breakdown**
   - Each question with your answer
   - Individual scores and feedback
   - Time taken vs. time limit

4. **Click "Back to Home"**
   - Returns to the main page
   - Your data is saved for the interviewer

### Session Persistence

If you close the browser or refresh:

1. **Welcome Back Modal**
   - Appears when you return
   - Shows your progress

2. **Two Options**:
   - **Resume Interview**: Continue where you left off
   - **Start New Interview**: Begin fresh (loses progress)

---

## Troubleshooting

### Common Issues

#### "API key not configured"
- **Solution**: Configure your Gemini API key in the top section
- Check that the key is valid and active

#### "Failed to process resume"
- **Cause**: Unsupported file format or corrupted file
- **Solution**: 
  - Try converting to PDF or TXT
  - Ensure file is not password-protected
  - Check file size (should be < 10MB)

#### "Failed to generate question"
- **Cause**: API rate limit or network issue
- **Solution**:
  - Wait a few seconds and refresh
  - Check your internet connection
  - Verify API key has quota remaining

#### Timer not working
- **Cause**: Browser tab in background
- **Solution**: Keep the tab active during interview

#### Data not saving
- **Cause**: Browser privacy settings
- **Solution**: 
  - Enable localStorage in browser settings
  - Disable private/incognito mode
  - Clear cache and try again

#### Room code invalid
- **Cause**: Typo or expired room
- **Solution**:
  - Double-check the code (case-sensitive)
  - Ask interviewer for a new code
  - Ensure no extra spaces

---

## Best Practices

### For Interviewers
1. **Preparation**
   - Create room 5-10 minutes before interview
   - Test with a sample candidate first
   - Have backup questions ready

2. **During Interview**
   - Monitor dashboard for real-time updates
   - Don't interrupt candidates during timed questions
   - Take notes on standout answers

3. **After Interview**
   - Review full transcript, not just scores
   - Consider context (nervousness, time pressure)
   - Use AI summary as guidance, not absolute truth

### For Candidates
1. **Preparation**
   - Have resume ready in supported format
   - Test your internet connection
   - Find a quiet environment
   - Close unnecessary browser tabs

2. **During Interview**
   - Read questions carefully
   - Manage your time wisely
   - Be concise but thorough
   - Don't panic if time runs out

3. **Technical Tips**
   - Mention specific technologies
   - Explain your thought process
   - Use examples when possible
   - Admit if you don't know something

---

## Keyboard Shortcuts

- **Enter**: Submit answer (when in text area)
- **Tab**: Navigate between fields
- **Esc**: Close modals

---

## Data Privacy

- ✅ All data stored locally in your browser
- ✅ No server-side storage
- ✅ API calls only to Google Gemini
- ✅ You can clear data anytime (browser settings)
- ✅ No tracking or analytics

---

## Support

For issues or questions:
1. Check this guide first
2. Review the README.md
3. Check browser console for errors
4. Ensure API key is valid and has quota

---

## Version Information

- **Version**: 2.0.0
- **Last Updated**: 2025-09-30
- **Gemini Model**: gemini-2.5-flash
- **React Version**: 18.2.0
