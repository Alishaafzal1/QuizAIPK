import React, { useState } from 'react';
import { Copy, Check, FileCode, Download, ExternalLink } from 'lucide-react';

const APP_PY_CONTENT = [
  'import streamlit as st',
  'import google.generativeai as genai',
  'import os',
  'import json',
  'import re',
  'from dotenv import load_dotenv',
  '',
  'load_dotenv()',
  '',
  'st.set_page_config(page_title="QuizGen AI Pakistan", page_icon="🇵🇰", layout="wide")',
  '',
  'st.markdown("<h1 style=\'color: #006600; text-align: center;\'>🇵🇰 QuizGen AI Pakistan</h1>", unsafe_allow_html=True)',
  'st.markdown("<p style=\'text-align: center; color: #4A5568;\'>AI-Powered MCQ Generator for Pakistani University Students</p>", unsafe_allow_html=True)',
  '',
  'def clean_and_parse_json(raw_text):',
  '    cleaned = raw_text.strip()',
  '    if cleaned.startswith("```"):',
  '        cleaned = re.sub(r"^```(?:json)?\\n?", "", cleaned, flags=re.IGNORECASE)',
  '        cleaned = re.sub(r"\\n?```$", "", cleaned)',
  '    return json.loads(cleaned.strip())',
  '',
  'if "quiz_data" not in st.session_state:',
  '    st.session_state.quiz_data = None',
  'if "user_answers" not in st.session_state:',
  '    st.session_state.user_answers = {}',
  'if "quiz_submitted" not in st.session_state:',
  '    st.session_state.quiz_submitted = False',
  '',
  'with st.sidebar:',
  '    st.title("About QuizGen AI")',
  '    st.info("MCQ Generator for Pakistani University Students (HEC/NUST/FAST/LUMS/PU/UET).")',
  '    api_key = os.environ.get("GEMINI_API_KEY", "")',
  '    if not api_key:',
  '        api_key = st.text_input("Enter Gemini API Key", type="password")',
  '        if api_key:',
  '            genai.configure(api_key=api_key)',
  '    else:',
  '        genai.configure(api_key=api_key)',
  '        st.success("✓ Gemini API Key Loaded")',
  '',
  'col1, col2, col3 = st.columns([2, 1, 1])',
  'with col1:',
  '    topic = st.text_input("Subject/Topic", value="Operating Systems")',
  'with col2:',
  '    difficulty = st.selectbox("Difficulty: Easy, Medium, Hard", ["Easy", "Medium", "Hard"], index=1)',
  'with col3:',
  '    num_questions = st.number_input("Number of Questions", min_value=1, max_value=20, value=5)',
  '',
  'if st.button("Generate Quiz"):',
  '    if not topic.strip():',
  '        st.warning("Please enter a subject or topic.")',
  '    else:',
  '        current_api_key = os.environ.get("GEMINI_API_KEY", "") or api_key',
  '        if not current_api_key:',
  '            st.error("Missing Gemini API Key.")',
  '        else:',
  '            with st.spinner(f"Generating {num_questions} {difficulty} MCQs on {topic}..."):',
  '                try:',
  '                    model = genai.GenerativeModel("gemini-1.5-flash")',
  '                    prompt = f"Generate {num_questions} MCQs on topic {topic} at {difficulty} level for Pakistani university students. Return in JSON format: [{{\\"question\\": \\"...\\", \\"options\\": [\\"a\\", \\"b\\", \\"c\\", \\"d\\"], \\"answer\\": \\"...\\", \\"explanation\\": \\"...\\"}}] "',
  '                    response = model.generate_content(',
  '                        prompt,',
  '                        generation_config=genai.GenerationConfig(response_mime_type="application/json")',
  '                    )',
  '                    quiz_json = clean_and_parse_json(response.text)',
  '                    st.session_state.quiz_data = quiz_json',
  '                    st.session_state.user_answers = {}',
  '                    st.session_state.quiz_submitted = False',
  '                    st.success("Quiz generated!")',
  '                except Exception as e:',
  '                    st.error(f"Error: {str(e)}")',
  '',
  'if st.session_state.quiz_data:',
  '    st.subheader(f"Quiz: {topic}")',
  '    quiz = st.session_state.quiz_data',
  '    for idx, item in enumerate(quiz):',
  '        st.markdown(f"#### Q{idx + 1}. {item.get(\'question\')}")',
  '        options = item.get("options", [])',
  '        user_choice = st.radio(f"Select answer for Q{idx + 1}:", options=options, key=f"q_{idx}")',
  '        if user_choice and not st.session_state.quiz_submitted:',
  '            st.session_state.user_answers[idx] = user_choice',
  '            ',
  '        if st.session_state.quiz_submitted:',
  '            correct_answer = item.get("answer")',
  '            user_selected = st.session_state.user_answers.get(idx)',
  '            explanation = item.get("explanation", "")',
  '            if user_selected == correct_answer:',
  '                st.success(f"Correct! Your answer: {user_selected}")',
  '            else:',
  '                st.error(f"Incorrect. Correct answer: {correct_answer}")',
  '            st.info(f"Explanation: {explanation}")',
  '',
  '    if not st.session_state.quiz_submitted:',
  '        if st.button("Check Answers"):',
  '            st.session_state.quiz_submitted = True',
  '            st.rerun()'
].join('\n');

const API_INDEX_PY_CONTENT = [
  'import os',
  'import json',
  'import re',
  'from fastapi import FastAPI, HTTPException',
  'from fastapi.middleware.cors import CORSMiddleware',
  'from pydantic import BaseModel',
  'import google.generativeai as genai',
  '',
  'app = FastAPI(title="QuizGen AI Pakistan API", version="1.0.0")',
  '',
  'app.add_middleware(',
  '    CORSMiddleware,',
  '    allow_origins=["*"],',
  '    allow_credentials=True,',
  '    allow_methods=["*"],',
  '    allow_headers=["*"],',
  ')',
  '',
  'class QuizRequest(BaseModel):',
  '    topic: str = "Operating Systems"',
  '    difficulty: str = "Medium"',
  '    num_questions: int = 5',
  '',
  'def clean_and_parse_json(raw_text: str):',
  '    cleaned = raw_text.strip()',
  '    if cleaned.startswith("```"):',
  '        cleaned = re.sub(r"^```(?:json)?\\n?", "", cleaned, flags=re.IGNORECASE)',
  '        cleaned = re.sub(r"\\n?```$", "", cleaned)',
  '    return json.loads(cleaned.strip())',
  '',
  '@app.get("/api/health")',
  'def health_check():',
  '    return {"status": "ok", "service": "QuizGen AI Pakistan Vercel Serverless API"}',
  '',
  '@app.post("/api/generate")',
  'def generate_quiz(req: QuizRequest):',
  '    api_key = os.environ.get("GEMINI_API_KEY")',
  '    if not api_key:',
  '        raise HTTPException(status_code=500, detail="GEMINI_API_KEY environment variable is not set on Vercel.")',
  '    ',
  '    try:',
  '        genai.configure(api_key=api_key)',
  '        model = genai.GenerativeModel("gemini-1.5-flash")',
  '        prompt = (',
  '            f"Generate {req.num_questions} MCQs on topic \'{req.topic}\' at {req.difficulty} level "',
  '            f"for Pakistani university students. "',
  '            f\'Return in JSON format: [{{"question": "...", "options": ["...", "...", "...", "..."], "answer": "...", "explanation": "..."}}]\'',
  '        )',
  '        response = model.generate_content(',
  '            prompt,',
  '            generation_config=genai.GenerationConfig(response_mime_type="application/json")',
  '        )',
  '        quiz_json = clean_and_parse_json(response.text)',
  '        return {"success": True, "count": len(quiz_json), "data": quiz_json}',
  '    except Exception as e:',
  '        raise HTTPException(status_code=500, detail=str(e))'
].join('\n');

const REQUIREMENTS_TXT = `streamlit==1.38.0
google-generativeai==0.8.3
python-dotenv==1.0.1
fastapi==0.115.0
uvicorn==0.30.6
pydantic==2.9.2`;

const VERCEL_JSON = `{
  "build": {
    "env": {
      "PYTHON_VERSION": "3.10"
    }
  },
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api/index.py"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}`;

const README_MD = `# 🇵🇰 QuizGen AI Pakistan

An AI-powered web application that generates customized Multiple Choice Questions (MCQs) for Pakistani university students using Google Gemini AI and Streamlit.

## 📌 Problem Statement
Pakistani university students preparing for midterms, terminal exams, entry tests (such as NUST NET, FAST NUCES, ECAT, MDCAT), and competitive exams (CSS, PMS) often lack targeted practice MCQs with explanations tailored to local university syllabi.

## 🛠️ Tech Stack
- Python 3.10 + Streamlit + FastAPI
- Google Generative AI (Gemini)
- Vercel Serverless & Streamlit Cloud

## 🌐 Deployment Guide (Vercel & Streamlit Cloud)

### 💡 Important Fact: Vercel & React
**Vercel natively supports React!** (In fact, Vercel is the creator of Next.js and the industry leader for hosting React and Vite web applications). When you deploy this repository to Vercel, it hosts the interactive React front-end automatically on its global Edge Network.

---

### Option A: Deploy on Vercel (React Frontend + Python Serverless API)
This codebase is pre-configured with \`vercel.json\` and \`/api/index.py\` (FastAPI + Gemini AI) for 100% Vercel compatibility:
1. Push code to GitHub and import the repository on [Vercel Dashboard](https://vercel.com/new).
2. Vercel will automatically build the React web app and configure the Python serverless runtime for \`/api/index.py\`.
3. In Vercel Project Settings -> **Environment Variables**, set:
   - Key: \`GEMINI_API_KEY\` | Value: \`your_google_gemini_api_key\`
4. Click **Deploy**!

---

### Option B: Deploy Streamlit (\`app.py\`) on Streamlit Community Cloud
Because Streamlit (\`app.py\`) relies on persistent WebSocket connections (which can time out on stateless serverless platforms like Vercel), the official zero-configuration hosting platform for pure Streamlit UI scripts is **Streamlit Community Cloud**:
1. Go to [share.streamlit.io](https://share.streamlit.io/) and select your GitHub repository.
2. Set Main file path to \`app.py\`.
3. In **Advanced Settings -> Secrets**, add: \`GEMINI_API_KEY = "your_key"\`.
4. Click **Deploy**!
`;

export function CodeViewer() {
  const [activeTab, setActiveTab] = useState<'app.py' | 'api/index.py' | 'requirements.txt' | 'vercel.json' | 'README.md'>('app.py');
  const [copied, setCopied] = useState(false);

  const getFileContent = () => {
    switch (activeTab) {
      case 'app.py':
        return APP_PY_CONTENT;
      case 'api/index.py':
        return API_INDEX_PY_CONTENT;
      case 'requirements.txt':
        return REQUIREMENTS_TXT;
      case 'vercel.json':
        return VERCEL_JSON;
      case 'README.md':
        return README_MD;
      default:
        return '';
    }
  };


  const handleCopy = () => {
    navigator.clipboard.writeText(getFileContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([getFileContent()], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = activeTab;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-4">
      {/* Vercel & Streamlit Architecture Clarification Banner */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
        <div className="font-bold text-[#006633] flex items-center gap-1.5 text-sm">
          <span>⚡ Vercel Compatibility & Architecture Guide</span>
        </div>
        <p>
          <strong>Did you know?</strong> Vercel natively supports React & Next.js! When you deploy this project to Vercel, it automatically builds and serves the interactive React web app on its global Edge CDN with zero configuration.
        </p>
        <p>
          For Python serverless compatibility, Vercel requires stateless HTTP endpoints. We have generated <code className="bg-white px-1.5 py-0.5 rounded border border-green-300 font-mono text-green-800 font-bold">api/index.py</code> (FastAPI) specifically for Vercel Serverless. For standalone Streamlit WebSocket UI scripts (<code className="bg-white px-1.5 py-0.5 rounded border border-green-300 font-mono text-green-800 font-bold">app.py</code>), we recommend deploying to <strong>Streamlit Community Cloud</strong> or Hugging Face Spaces.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden text-slate-100 shadow-xl">
        {/* File Tab Bar */}
        <div className="flex flex-wrap items-center justify-between bg-slate-950 px-4 py-2.5 border-b border-slate-800">
          <div className="flex items-center space-x-1 overflow-x-auto">
            {(['app.py', 'api/index.py', 'requirements.txt', 'vercel.json', 'README.md'] as const).map((fileName) => (
              <button
                key={fileName}
                id={`tab-file-${fileName.replace('.', '-').replace('/', '-')}`}
                onClick={() => setActiveTab(fileName)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  activeTab === fileName
                    ? 'bg-green-950 text-green-300 border border-green-800/50 font-medium'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <FileCode className="w-3.5 h-3.5 text-green-400" />
                {fileName}
              </button>
            ))}
          </div>

        <div className="flex items-center space-x-2 mt-2 sm:mt-0">
          <button
            id="btn-copy-code"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md transition-colors"
            title="Copy file content"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-400" />
                <span className="text-green-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            id="btn-download-file"
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-[#006633] hover:bg-[#004d26] text-white rounded-md transition-colors"
            title="Download file"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-4 overflow-x-auto font-mono text-xs sm:text-sm text-slate-300 max-h-96 leading-relaxed bg-slate-900/90">
        <pre className="whitespace-pre">{getFileContent()}</pre>
      </div>

      <div className="bg-slate-950 px-4 py-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <span>Vercel Deploy Ready: Python 3.10 + Streamlit + Gemini API</span>
        <span className="text-green-400 flex items-center gap-1 font-medium">
          <ExternalLink className="w-3 h-3" /> Ready for Vercel
        </span>
      </div>
    </div>
    </div>
  );
}
