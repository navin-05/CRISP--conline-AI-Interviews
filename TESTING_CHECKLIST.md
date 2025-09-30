# Testing Checklist - AI Interview Assistant

## Pre-Testing Setup

- [ ] Dependencies installed (`npm install`)
- [ ] Gemini API key configured
- [ ] Dev server running (`npm run dev`)
- [ ] Browser console open (F12)
- [ ] Network tab monitoring

---

## 1. API Key Configuration

### Test Cases
- [ ] **TC1.1**: Open app without API key
  - Expected: API key input shown at top
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC1.2**: Enter invalid API key
  - Expected: Error message on first API call
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC1.3**: Enter valid API key and save
  - Expected: Green "API Key Configured" message
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC1.4**: Refresh page with saved key
  - Expected: API key persists, input hidden
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC1.5**: Reset API key
  - Expected: Input shows again, key cleared
  - Status: ⬜ Pass / ⬜ Fail

---

## 2. Home Page & Room Management

### Test Cases
- [ ] **TC2.1**: Load home page
  - Expected: Two cards (Create/Join) displayed
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC2.2**: Click "Create Interview Space" without API key
  - Expected: Error message "Please configure API key"
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC2.3**: Click "Create Interview Space" with API key
  - Expected: 6-char code generated, redirect to interviewer page
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC2.4**: Enter invalid room code (less than 6 chars)
  - Expected: Error message "Invalid room code"
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC2.5**: Enter valid room code and join
  - Expected: Redirect to candidate or interviewer page
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC2.6**: Copy room code to clipboard
  - Expected: "Copied!" confirmation
  - Status: ⬜ Pass / ⬜ Fail

---

## 3. Candidate Workflow - Resume Upload

### Test Cases
- [ ] **TC3.1**: Navigate to candidate page
  - Expected: Steps indicator shows "Upload Resume"
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.2**: Upload TXT file
  - Expected: File processed, data extracted
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.3**: Upload PDF file
  - Expected: PDF parsed, text extracted
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.4**: Upload DOCX file
  - Expected: DOCX parsed, text extracted
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.5**: Upload unsupported file (e.g., .jpg)
  - Expected: Error message about unsupported format
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.6**: AI extraction completes
  - Expected: Name, email, phone fields populated
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.7**: Missing field in resume
  - Expected: Field empty, highlighted in red
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.8**: Edit extracted fields
  - Expected: Fields editable, changes saved
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.9**: Click "Continue" with empty required fields
  - Expected: Button disabled or warning message
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC3.10**: Click "Continue" with all fields filled
  - Expected: Move to interview step
  - Status: ⬜ Pass / ⬜ Fail

---

## 4. Candidate Workflow - Interview

### Test Cases
- [ ] **TC4.1**: Interview starts
  - Expected: First question (Easy) generated and displayed
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.2**: Timer starts automatically
  - Expected: 20s countdown begins
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.3**: Timer visual feedback
  - Expected: Progress circle updates, color changes
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.4**: Type answer in text area
  - Expected: Text input works, no lag
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.5**: Submit answer before timeout
  - Expected: Answer saved, scored, next question loads
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.6**: Let timer expire
  - Expected: Auto-submit warning, answer submitted
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.7**: View score and feedback
  - Expected: Score (0-10) and feedback displayed
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.8**: Progress through all 6 questions
  - Expected: 2 Easy → 2 Medium → 2 Hard
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.9**: Progress bar updates
  - Expected: Shows "Question X of 6"
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC4.10**: Complete all questions
  - Expected: Redirect to results page
  - Status: ⬜ Pass / ⬜ Fail

---

## 5. Candidate Workflow - Results

### Test Cases
- [ ] **TC5.1**: Results page loads
  - Expected: Trophy icon, total score displayed
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC5.2**: Score visualization
  - Expected: Circular progress with percentage
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC5.3**: AI recommendation shown
  - Expected: HIRE/MAYBE/REJECT tag with color
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC5.4**: Performance summary displayed
  - Expected: Overall performance text
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC5.5**: Strengths listed
  - Expected: Green checkmarks, bullet points
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC5.6**: Weaknesses listed
  - Expected: Orange icons, bullet points
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC5.7**: Question breakdown shown
  - Expected: All 6 questions with answers and scores
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC5.8**: Click "Back to Home"
  - Expected: Return to home page, data saved
  - Status: ⬜ Pass / ⬜ Fail

---

## 6. Interviewer Dashboard

### Test Cases
- [ ] **TC6.1**: Dashboard loads
  - Expected: Room code displayed at top
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.2**: Statistics cards shown
  - Expected: Total candidates, completed, average score
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.3**: Candidate list table
  - Expected: Columns for rank, name, score, status, actions
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.4**: No candidates yet
  - Expected: Empty state message
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.5**: Candidate completes interview
  - Expected: Appears in list automatically
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.6**: Ranking by score
  - Expected: Top 3 get trophy icons
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.7**: Search by name
  - Expected: List filters in real-time
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.8**: Search by email
  - Expected: List filters correctly
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.9**: Sort by score (desc)
  - Expected: Highest score first
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.10**: Sort by name (asc)
  - Expected: Alphabetical order
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC6.11**: Click "View" on candidate
  - Expected: Navigate to detailed view
  - Status: ⬜ Pass / ⬜ Fail

---

## 7. Interviewer - Candidate Details

### Test Cases
- [ ] **TC7.1**: Details page loads
  - Expected: Profile card with info
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC7.2**: Score circle displayed
  - Expected: Circular progress with total score
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC7.3**: AI summary card shown
  - Expected: Recommendation, strengths, weaknesses
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC7.4**: Interview transcript displayed
  - Expected: Timeline with all Q&A
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC7.5**: Individual question scores
  - Expected: Each question shows score/10
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC7.6**: Feedback for each answer
  - Expected: AI feedback text visible
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC7.7**: Click "Back to List"
  - Expected: Return to candidate list
  - Status: ⬜ Pass / ⬜ Fail

---

## 8. Session Persistence

### Test Cases
- [ ] **TC8.1**: Start interview, refresh page
  - Expected: Welcome Back modal appears
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC8.2**: Modal shows correct progress
  - Expected: Current question number displayed
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC8.3**: Click "Resume Interview"
  - Expected: Continue from where left off
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC8.4**: Click "Start New Interview"
  - Expected: Reset to beginning, data cleared
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC8.5**: Close browser, reopen
  - Expected: Data persists, can resume
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC8.6**: Complete interview, refresh
  - Expected: Results still visible
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC8.7**: Interviewer dashboard data persists
  - Expected: Candidates still listed after refresh
  - Status: ⬜ Pass / ⬜ Fail

---

## 9. Error Handling

### Test Cases
- [ ] **TC9.1**: Network error during API call
  - Expected: Error message, graceful handling
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC9.2**: Invalid API response
  - Expected: Error caught, user notified
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC9.3**: File parsing fails
  - Expected: Error message, can retry
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC9.4**: Timer malfunction
  - Expected: Fallback mechanism works
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC9.5**: localStorage full
  - Expected: Warning message
  - Status: ⬜ Pass / ⬜ Fail

---

## 10. Responsive Design

### Test Cases
- [ ] **TC10.1**: Mobile view (< 640px)
  - Expected: Layout adapts, no horizontal scroll
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC10.2**: Tablet view (640-1024px)
  - Expected: Grid adjusts appropriately
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC10.3**: Desktop view (> 1024px)
  - Expected: Full layout displayed
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC10.4**: Portrait/landscape orientation
  - Expected: Adapts smoothly
  - Status: ⬜ Pass / ⬜ Fail

---

## 11. Browser Compatibility

### Test Cases
- [ ] **TC11.1**: Chrome/Edge (latest)
  - Expected: All features work
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC11.2**: Firefox (latest)
  - Expected: All features work
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC11.3**: Safari (latest)
  - Expected: All features work
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC11.4**: Mobile browsers
  - Expected: Touch interactions work
  - Status: ⬜ Pass / ⬜ Fail

---

## 12. Performance

### Test Cases
- [ ] **TC12.1**: Initial page load
  - Expected: < 3 seconds
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC12.2**: Route transitions
  - Expected: Smooth, no lag
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC12.3**: Large candidate list (10+)
  - Expected: Table renders quickly
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC12.4**: Memory usage
  - Expected: No memory leaks
  - Status: ⬜ Pass / ⬜ Fail

---

## 13. Accessibility

### Test Cases
- [ ] **TC13.1**: Keyboard navigation
  - Expected: Tab through all interactive elements
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC13.2**: Screen reader compatibility
  - Expected: ARIA labels present
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC13.3**: Color contrast
  - Expected: Meets WCAG AA standards
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC13.4**: Focus indicators
  - Expected: Visible focus states
  - Status: ⬜ Pass / ⬜ Fail

---

## 14. Edge Cases

### Test Cases
- [ ] **TC14.1**: Empty resume file
  - Expected: Handles gracefully
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC14.2**: Very long answers (1000+ chars)
  - Expected: Displays correctly
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC14.3**: Special characters in input
  - Expected: Sanitized, no XSS
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC14.4**: Multiple tabs open
  - Expected: Data syncs correctly
  - Status: ⬜ Pass / ⬜ Fail

- [ ] **TC14.5**: Rapid button clicks
  - Expected: No duplicate submissions
  - Status: ⬜ Pass / ⬜ Fail

---

## Test Summary

### Overall Results
- **Total Test Cases**: 100+
- **Passed**: ___
- **Failed**: ___
- **Blocked**: ___
- **Not Tested**: ___

### Critical Issues Found
1. ___________________________
2. ___________________________
3. ___________________________

### Minor Issues Found
1. ___________________________
2. ___________________________
3. ___________________________

### Recommendations
- ___________________________
- ___________________________
- ___________________________

---

## Sign-off

**Tester Name**: _______________  
**Date**: _______________  
**Status**: ⬜ Ready for Production / ⬜ Needs Fixes  
**Signature**: _______________
