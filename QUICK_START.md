# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### Step 2: Configure the Application

You have two options:

**Option A: Enter API key in the UI (Recommended)**
- Just run the app and enter your API key in the configuration section
- The key will be saved in your browser's localStorage

**Option B: Use environment variable**
1. Create a `.env` file in the project root
2. Add your API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

### Step 3: Run the Application

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 📝 How to Use

1. **Configure API Key**: Enter your Gemini API key in the configuration section (if not using .env)
2. **Upload Resume**: Drag and drop or click to upload a resume file
3. **Wait for Processing**: The AI will automatically extract information
4. **Review & Edit**: Check the extracted data and make any necessary edits
5. **Data Persistence**: Your data is automatically saved locally

## 📄 Supported File Formats

- PDF (`.pdf`)
- Word Documents (`.doc`, `.docx`)
- Text Files (`.txt`)

## 🎯 What Gets Extracted

- Full Name
- Email Address
- Phone Number

## 💡 Tips

- For best results, use well-formatted resumes
- The AI works with various resume layouts and formats
- You can edit any extracted field directly
- Data persists across browser sessions
- Click "Clear" to reset and start over

## 🔧 Troubleshooting

**API Key Issues:**
- Make sure your API key is valid
- Check that you've enabled the Gemini API in Google Cloud Console

**File Upload Issues:**
- Ensure the file is in a supported format
- Try with a text-based resume first for testing

**Extraction Issues:**
- Some resume formats may be harder to parse
- Try converting your resume to plain text format
- Ensure the resume contains the information you're trying to extract

## 🏗️ Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 📚 Tech Stack

- **Frontend**: React 18 + Vite
- **State Management**: Redux Toolkit + Redux Persist
- **UI Components**: Ant Design
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI**: Google Gemini API

## 🔒 Security Note

Your API key is stored locally in your browser and never sent to any third-party servers (except Google's Gemini API for processing).
