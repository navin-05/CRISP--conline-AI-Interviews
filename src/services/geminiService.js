import { GoogleGenerativeAI } from '@google/generative-ai';
import { parseFile } from '../utils/fileParser';

class GeminiService {
  constructor() {
    this.genAI = null;
    this.model = null;
  }

  initialize(apiKey) {
    if (!apiKey) {
      throw new Error('API key is required');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }

  async extractResumeData(fileContent, fileName) {
    if (!this.model) {
      throw new Error('Gemini API not initialized. Please provide an API key.');
    }

    try {
      const prompt = `You are a resume parser. Extract the following information from the resume text below:
- Full Name
- Email Address
- Phone Number

Return ONLY a valid JSON object with these exact keys: "name", "email", "phone"
If any field is not found, use an empty string "".
Do not include any markdown formatting, code blocks, or additional text.

Resume content:
${fileContent}`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Clean up the response - remove markdown code blocks if present
      let cleanedText = text.trim();
      cleanedText = cleanedText.replace(/```json\n?/g, '');
      cleanedText = cleanedText.replace(/```\n?/g, '');
      cleanedText = cleanedText.trim();

      // Parse the JSON response
      const extractedData = JSON.parse(cleanedText);

      // Validate the response structure
      if (!extractedData || typeof extractedData !== 'object') {
        throw new Error('Invalid response format from Gemini API');
      }

      // Ensure all required fields exist
      return {
        name: extractedData.name || '',
        email: extractedData.email || '',
        phone: extractedData.phone || ''
      };
    } catch (error) {
      console.error('Error extracting resume data:', error);
      throw new Error(`Failed to extract resume data: ${error.message}`);
    }
  }

  async readFileContent(file) {
    try {
      return await parseFile(file);
    } catch (error) {
      console.error('Error reading file:', error);
      throw error;
    }
  }

  async generateQuestion(difficulty, previousQuestions = []) {
    if (!this.model) {
      throw new Error('Gemini API not initialized. Please provide an API key.');
    }

    try {
      const difficultySpecs = {
        easy: { timeLimit: 20, description: 'basic concepts and syntax' },
        medium: { timeLimit: 60, description: 'intermediate problem-solving and design patterns' },
        hard: { timeLimit: 120, description: 'advanced algorithms, system design, and optimization' }
      };

      const spec = difficultySpecs[difficulty.toLowerCase()];
      const previousQuestionsText = previousQuestions.length > 0
        ? `\n\nPreviously asked questions (do NOT repeat these):\n${previousQuestions.map((q, i) => `${i + 1}. ${q.question}`).join('\n')}`
        : '';

      const prompt = `You are an expert technical interviewer for a Full Stack Developer role (React/Node.js).

Generate ONE UNIQUE ${difficulty.toUpperCase()} difficulty multiple-choice question about ${spec.description}.

CRITICAL REQUIREMENTS:
- The question MUST be completely different from any previously asked questions
- Focus on React (frontend) or Node.js (backend) technologies
- Question should be clear, specific, and answerable in ${spec.timeLimit} seconds
- For ${difficulty} level, make it appropriate for that skill level
- Use different topics, concepts, and wording than previous questions
- Generate a truly unique question (Session ID: ${Date.now()})
- Create 4 options (A, B, C, D) with only ONE correct answer
- Make the incorrect options plausible but clearly wrong to an expert

Return ONLY a valid JSON object with this exact structure:
{
  "question": "Your UNIQUE question here (DO NOT include any numbers or IDs in the question text)",
  "difficulty": "${difficulty}",
  "timeLimit": ${spec.timeLimit},
  "options": [
    "Option A text",
    "Option B text",
    "Option C text",
    "Option D text"
  ],
  "correctAnswer": 0,
  "expectedKeywords": ["keyword1", "keyword2", "keyword3"]
}

IMPORTANT: 
- The "question" field should contain ONLY the interview question text, no IDs or timestamps.
- "correctAnswer" should be the index (0-3) of the correct option in the options array.
- Make sure options are shuffled and the correct answer isn't always in the same position.

Do not include any markdown formatting, code blocks, or additional text.${previousQuestionsText}`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      let cleanedText = text.trim();
      cleanedText = cleanedText.replace(/```json\n?/g, '');
      cleanedText = cleanedText.replace(/```\n?/g, '');
      cleanedText = cleanedText.trim();

      const questionData = JSON.parse(cleanedText);

      // Clean up question text - remove any IDs or timestamps that might have been included
      let cleanQuestion = questionData.question;
      // Remove leading numbers/IDs (like "1759214798441: ")
      cleanQuestion = cleanQuestion.replace(/^\d+:\s*/, '');
      // Remove any standalone long numbers
      cleanQuestion = cleanQuestion.replace(/\b\d{10,}\b:?\s*/g, '');
      cleanQuestion = cleanQuestion.trim();

      return {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        question: cleanQuestion,
        difficulty: questionData.difficulty,
        timeLimit: questionData.timeLimit,
        options: questionData.options || [],
        correctAnswer: questionData.correctAnswer,
        expectedKeywords: questionData.expectedKeywords || [],
        answer: null,
        timeSpent: 0,
        score: 0,
        feedback: null
      };
    } catch (error) {
      console.error('Error generating question:', error);
      throw new Error(`Failed to generate question: ${error.message}`);
    }
  }

  async scoreAnswer(question, answer, timeSpent) {
    if (!this.model) {
      throw new Error('Gemini API not initialized. Please provide an API key.');
    }

    try {
      // For MCQ, check if answer is correct
      const isCorrect = parseInt(answer) === question.correctAnswer;
      const selectedOption = question.options[parseInt(answer)];
      const correctOption = question.options[question.correctAnswer];

      const prompt = `You are an expert technical interviewer evaluating a candidate's multiple-choice answer.

Question: ${question.question}
Difficulty: ${question.difficulty}
Options:
${question.options.map((opt, idx) => `${idx}. ${opt}`).join('\n')}

Correct Answer: ${question.correctAnswer} - ${correctOption}
Candidate Selected: ${answer} - ${selectedOption}
Is Correct: ${isCorrect ? 'YES' : 'NO'}
Time Limit: ${question.timeLimit} seconds
Time Taken: ${timeSpent} seconds

Evaluate the answer and return ONLY a valid JSON object with this exact structure:
{
  "score": <number between 0-10>,
  "feedback": "<brief 1-2 sentence feedback explaining why the answer is correct/incorrect>",
  "keyPointsCovered": <number of key points covered>
}

Scoring criteria for MCQ:
- Correct answer: 8 points base score
- Incorrect answer: 0 points base score
- Time efficiency bonus: +2 points if answered quickly (within 50% of time limit)
- Maximum score: 10 points

Do not include any markdown formatting, code blocks, or additional text.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      let cleanedText = text.trim();
      cleanedText = cleanedText.replace(/```json\n?/g, '');
      cleanedText = cleanedText.replace(/```\n?/g, '');
      cleanedText = cleanedText.trim();

      const scoreData = JSON.parse(cleanedText);

      return {
        score: scoreData.score || 0,
        feedback: scoreData.feedback || 'No feedback available',
        keyPointsCovered: scoreData.keyPointsCovered || 0
      };
    } catch (error) {
      console.error('Error scoring answer:', error);
      throw new Error(`Failed to score answer: ${error.message}`);
    }
  }

  async generateFinalSummary(candidateProfile, questions) {
    if (!this.model) {
      throw new Error('Gemini API not initialized. Please provide an API key.');
    }

    try {
      const totalScore = questions.reduce((sum, q) => sum + (q.score || 0), 0);
      const maxScore = questions.length * 10;
      const percentage = ((totalScore / maxScore) * 100).toFixed(1);

      const questionsText = questions.map((q, i) => 
        `Q${i + 1} (${q.difficulty}): ${q.question}\nAnswer: ${q.answer || 'No answer'}\nScore: ${q.score}/10\nFeedback: ${q.feedback}`
      ).join('\n\n');

      const prompt = `You are an expert technical interviewer creating a final evaluation summary.

Candidate: ${candidateProfile.name}
Total Score: ${totalScore}/${maxScore} (${percentage}%)

Interview Questions and Responses:
${questionsText}

Create a comprehensive summary and return ONLY a valid JSON object with this exact structure:
{
  "overallPerformance": "<1-2 sentences about overall performance>",
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "recommendation": "<HIRE/MAYBE/REJECT with brief reason>",
  "detailedFeedback": "<2-3 sentences of detailed feedback>"
}

Do not include any markdown formatting, code blocks, or additional text.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      let cleanedText = text.trim();
      cleanedText = cleanedText.replace(/```json\n?/g, '');
      cleanedText = cleanedText.replace(/```\n?/g, '');
      cleanedText = cleanedText.trim();

      const summaryData = JSON.parse(cleanedText);

      return {
        totalScore,
        maxScore,
        percentage: parseFloat(percentage),
        ...summaryData
      };
    } catch (error) {
      console.error('Error generating summary:', error);
      throw new Error(`Failed to generate summary: ${error.message}`);
    }
  }
}

export default new GeminiService();
