import React, { useState } from 'react';
import { Copy, Check, FileCode, Download, ExternalLink } from 'lucide-react';

const STATIC_INDEX_HTML_CONTENT = [
  '<!DOCTYPE html>',
  '<html lang="en" class="h-full bg-[#F3F4F6]">',
  '<head>',
  '  <meta charset="UTF-8" />',
  '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
  '  <title>🇵🇰 QuizGen AI Pakistan - HEC & University MCQ Generator</title>',
  '  <script src="https://cdn.tailwindcss.com"></script>',
  '  <script>',
  '    tailwind.config = {',
  '      theme: { extend: { colors: { pakgreen: "#006633", pakdark: "#004d26" } } }',
  '    }',
  '  </script>',
  '  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />',
  '  <style>body { font-family: "Plus Jakarta Sans", sans-serif; }</style>',
  '</head>',
  '<body class="min-h-screen flex flex-col text-slate-800 select-none">',
  '',
  '  <header class="h-16 flex items-center justify-between px-4 sm:px-8 bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">',
  '    <div class="flex items-center space-x-3">',
  '      <div class="w-8 h-8 bg-pakgreen rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm">🇵🇰</div>',
  '      <h1 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900">QuizGen <span class="text-pakgreen">AI</span> Pakistan</h1>',
  '    </div>',
  '    <span class="text-xs font-medium px-3 py-1 bg-green-100 text-pakgreen rounded-full border border-green-200">✨ Gemini 1.5 Flash Connected</span>',
  '  </header>',
  '',
  '  <main class="flex-1 max-w-4xl w-full mx-auto px-4 py-8 space-y-6">',
  '    <div class="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm">',
  '      <h2 class="text-lg font-bold text-slate-900 mb-6">📖 Configure MCQ Generator</h2>',
  '      <div class="grid grid-cols-1 md:grid-cols-12 gap-5 mb-6">',
  '        <div class="md:col-span-6">',
  '          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Subject / Topic</label>',
  '          <input type="text" id="topicInput" value="Operating Systems" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-md focus:ring-2 focus:ring-pakgreen outline-none text-sm font-medium" />',
  '        </div>',
  '        <div class="md:col-span-3">',
  '          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Difficulty</label>',
  '          <select id="diffInput" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-md text-sm font-medium">',
  '            <option value="Easy">Easy</option>',
  '            <option value="Medium" selected>Medium</option>',
  '            <option value="Hard">Hard</option>',
  '          </select>',
  '        </div>',
  '        <div class="md:col-span-3">',
  '          <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Questions</label>',
  '          <input type="number" id="numInput" value="5" min="1" max="20" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-md text-sm font-medium" />',
  '        </div>',
  '      </div>',
  '      <button onclick="generateQuiz()" id="btnGenerate" class="w-full py-3 bg-pakgreen hover:bg-pakdark text-white font-bold rounded-md shadow-sm transition-colors">✨ Generate Quiz with Gemini AI</button>',
  '      <div id="errorBox" class="hidden mt-4 p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm"></div>',
  '    </div>',
  '',
  '    <div id="loadingBox" class="hidden bg-white p-12 rounded-xl border border-slate-200 shadow-sm text-center space-y-4">',
  '      <div class="inline-block w-10 h-10 border-4 border-pakgreen border-t-transparent rounded-full animate-spin"></div>',
  '      <p class="text-base font-semibold text-slate-800">Generating Pakistani University standard MCQs...</p>',
  '    </div>',
  '',
  '    <div id="quizContainer" class="hidden space-y-6">',
  '      <div class="flex items-center justify-between pb-3 border-b border-slate-200">',
  '        <h2 class="text-base font-bold text-slate-800 uppercase tracking-tight">Quiz: <span id="displayTopic" class="text-pakgreen"></span></h2>',
  '        <button onclick="resetQuiz()" class="px-3 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-md text-xs font-semibold">🔄 New Quiz</button>',
  '      </div>',
  '      <div id="scoreBox" class="hidden bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">',
  '        <div class="flex items-center gap-3">',
  '          <div id="scoreBadge" class="w-12 h-12 rounded-lg bg-pakgreen text-white flex items-center justify-center font-bold text-lg">0/0</div>',
  '          <div><h3 class="font-bold text-slate-900">Quiz Completed!</h3><p class="text-xs text-slate-500">Auto-graded with Gemini explanations</p></div>',
  '        </div>',
  '        <span id="scorePercent" class="text-2xl font-black text-pakgreen">0%</span>',
  '      </div>',
  '      <div id="questionsList" class="space-y-6"></div>',
  '      <div id="submitBar" class="pt-2 flex justify-end">',
  '        <button onclick="submitQuiz()" class="px-6 py-2.5 bg-slate-900 text-white font-semibold rounded-md shadow-sm hover:bg-slate-800 text-sm">🏆 Check Answers & Grade</button>',
  '      </div>',
  '    </div>',
  '  </main>',
  '',
  '  <script>',
  '    let currentQuizData = []; let userAnswers = {}; let isSubmitted = false;',
  '    async function generateQuiz() {',
  '      const topic = document.getElementById("topicInput").value.trim();',
  '      const difficulty = document.getElementById("diffInput").value;',
  '      const num_questions = parseInt(document.getElementById("numInput").value) || 5;',
  '      if (!topic) return alert("Please enter a topic");',
  '      document.getElementById("quizContainer").classList.add("hidden");',
  '      document.getElementById("loadingBox").classList.remove("hidden");',
  '      try {',
  '        const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic, difficulty, num_questions }) });',
  '        const result = await res.json();',
  '        if (!res.ok || !result.success) throw new Error(result.detail || "Failed to generate");',
  '        currentQuizData = result.data; userAnswers = {}; isSubmitted = false;',
  '        renderQuiz(topic, difficulty);',
  '      } catch (err) { alert(err.message); }',
  '      finally { document.getElementById("loadingBox").classList.add("hidden"); }',
  '    }',
  '    function renderQuiz(topic, difficulty) {',
  '      document.getElementById("displayTopic").innerText = topic;',
  '      const listEl = document.getElementById("questionsList"); listEl.innerHTML = "";',
  '      currentQuizData.forEach((q, qIdx) => {',
  '        let optionsHtml = q.options.map((opt, oIdx) => `<button onclick="selectOption(${qIdx}, \\"${opt.replace(/\"/g, "&quot;")}\\")" id="btn-q${qIdx}-o${oIdx}" class="w-full text-left p-4 rounded-lg border border-slate-200 hover:border-pakgreen hover:bg-green-50 text-sm font-medium transition-all">${opt}</button>`).join("");',
  '        listEl.innerHTML += `<div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4"><p class="font-bold">Q${qIdx+1}. ${q.question}</p><div class="grid gap-2">${optionsHtml}</div><div id="expl-q${qIdx}" class="hidden p-4 bg-green-50 border-l-4 border-pakgreen text-xs text-slate-700">💡 <b>Answer:</b> ${q.answer}<br/>${q.explanation||""}</div></div>`;',
  '      });',
  '      document.getElementById("quizContainer").classList.remove("hidden");',
  '    }',
  '    function selectOption(qIdx, opt) {',
  '      if (isSubmitted) return; userAnswers[qIdx] = opt;',
  '      currentQuizData[qIdx].options.forEach((o, oIdx) => {',
  '        const btn = document.getElementById(`btn-q${qIdx}-o${oIdx}`);',
  '        btn.className = o === opt ? "w-full text-left p-4 rounded-lg border-2 border-pakgreen bg-green-50 font-bold text-sm" : "w-full text-left p-4 rounded-lg border border-slate-200 hover:border-pakgreen hover:bg-green-50 text-sm font-medium";',
  '      });',
  '    }',
  '    function submitQuiz() {',
  '      if (isSubmitted) return; isSubmitted = true; let score = 0;',
  '      currentQuizData.forEach((q, qIdx) => {',
  '        if (userAnswers[qIdx] === q.answer) score++;',
  '        document.getElementById(`expl-q${qIdx}`).classList.remove("hidden");',
  '      });',
  '      document.getElementById("scoreBadge").innerText = `${score}/${currentQuizData.length}`;',
  '      document.getElementById("scorePercent").innerText = `${Math.round((score/currentQuizData.length)*100)}%`;',
  '      document.getElementById("scoreBox").classList.remove("hidden");',
  '    }',
  '    function resetQuiz() { document.getElementById("quizContainer").classList.add("hidden"); document.getElementById("scoreBox").classList.add("hidden"); }',
  '  </script>',
  '</body>',
  '</html>'
].join('\n');

const MAIN_PY_CONTENT = [
  'import os',
  'import uvicorn',
  'from fastapi.responses import FileResponse',
  'from api.index import app',
  '',
  '@app.get("/")',
  'def serve_home():',
  '    html_path = os.path.join(os.path.dirname(__file__), "static", "index.html")',
  '    if os.path.exists(html_path):',
  '        return FileResponse(html_path)',
  '    return {"status": "ok", "message": "QuizGen AI Pakistan Server Running. Place index.html in /static/"}',
  '',
  'if __name__ == "__main__":',
  '    print("🇵🇰 Starting QuizGen AI Pakistan (HTML + Python Serverless Architecture)...")',
  '    print("🌐 Open http://localhost:8000 in your web browser!")',
  '    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)'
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

const REQUIREMENTS_TXT = `fastapi==0.115.0
uvicorn==0.30.6
pydantic==2.9.2
google-generativeai==0.8.3
python-dotenv==1.0.1`;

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
      "destination": "/static/index.html"
    }
  ]
}`;

const README_MD = `# 🇵🇰 QuizGen AI Pakistan (Pure HTML + Python Serverless Architecture)

An AI-powered web application that generates customized Multiple Choice Questions (MCQs) for Pakistani university students using Google Gemini AI, pure HTML5/Tailwind CSS, and Python FastAPI Serverless backend.

## 📌 Problem Statement
Pakistani university students preparing for midterms, terminal exams, entry tests (such as NUST NET, FAST NUCES, ECAT, MDCAT), and competitive exams (CSS, PMS) often lack targeted practice MCQs with explanations tailored to local university syllabi.

## 🛠️ Tech Stack (Zero Streamlit Dependency)
- **Frontend**: Pure HTML5, Tailwind CSS via CDN, Vanilla JavaScript (\`/static/index.html\`)
- **Backend API**: Python 3.10 + FastAPI (\`/api/index.py\`)
- **AI Engine**: Google Generative AI (Gemini 1.5 Flash)
- **Hosting**: 100% Native Vercel Edge & Serverless Functions

## 🌐 How to Deploy on Vercel (1-Click Ready)
Because we have removed Streamlit and converted the frontend to pure HTML/CSS/JS with a stateless Python Serverless API, this repository is **100% natively compatible with Vercel**:

1. **Push Code to GitHub**:
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit: Pure HTML + Python Serverless"
   git branch -M main
   git remote add origin https://github.com/your-username/quizgen-ai-pakistan.git
   git push -u origin main
   \`\`\`
2. **Import into Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/new) and import your GitHub repository.
   - Vercel will automatically detect \`vercel.json\`, serving \`/static/index.html\` at root and \`/api/index.py\` as a Python serverless function!
3. **Set Environment Variable on Vercel**:
   - In Vercel Project Settings -> **Environment Variables**:
     - Key: \`GEMINI_API_KEY\` | Value: \`your_google_gemini_api_key\`
4. **Deploy**: Click **Deploy**. Your app will be live globally within 30 seconds!

---

## 💻 How to Run Locally on Your Laptop
1. Install Python 3.10+:
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`
2. Set your Gemini API key:
   \`\`\`bash
   export GEMINI_API_KEY="your_api_key_here" # On Windows PowerShell: $env:GEMINI_API_KEY="your_key"
   \`\`\`
3. Run the local launcher:
   \`\`\`bash
   python main.py
   \`\`\`
4. Open your web browser at \`http://localhost:8000\`!
`;

export function CodeViewer() {
  const [activeTab, setActiveTab] = useState<'static/index.html' | 'api/index.py' | 'main.py' | 'requirements.txt' | 'vercel.json' | 'README.md'>('static/index.html');
  const [copied, setCopied] = useState(false);

  const getFileContent = () => {
    switch (activeTab) {
      case 'static/index.html':
        return STATIC_INDEX_HTML_CONTENT;
      case 'api/index.py':
        return API_INDEX_PY_CONTENT;
      case 'main.py':
        return MAIN_PY_CONTENT;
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
    element.download = activeTab.replace('/', '_');
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-4">
      {/* Vercel & Streamlit Architecture Clarification Banner */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
        <div className="font-bold text-[#006633] flex items-center gap-1.5 text-sm">
          <span>⚡ Pure HTML + Python Serverless Architecture (100% Vercel Native)</span>
        </div>
        <p>
          <strong>Streamlit has been completely removed!</strong> As requested, we have converted the UI to a lightweight, responsive <strong>pure HTML5 + Tailwind CSS + Vanilla JavaScript</strong> application (<code className="bg-white px-1.5 py-0.5 rounded border border-green-300 font-mono text-green-800 font-bold">static/index.html</code>) powered by a stateless Python FastAPI serverless endpoint (<code className="bg-white px-1.5 py-0.5 rounded border border-green-300 font-mono text-green-800 font-bold">api/index.py</code>).
        </p>
        <p>
          This architecture is <strong>100% natively compatible with Vercel</strong> with zero timeouts, instant cold starts, and zero WebSocket dependencies! You can also run it locally on your machine anytime using <code className="bg-white px-1.5 py-0.5 rounded border border-green-300 font-mono text-green-800 font-bold">python main.py</code>.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden text-slate-100 shadow-xl">
        {/* File Tab Bar */}
        <div className="flex flex-wrap items-center justify-between bg-slate-950 px-4 py-2.5 border-b border-slate-800">
          <div className="flex items-center space-x-1 overflow-x-auto">
            {(['static/index.html', 'api/index.py', 'main.py', 'requirements.txt', 'vercel.json', 'README.md'] as const).map((fileName) => (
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
        <span>Vercel Deploy Ready: Pure HTML5 + Python FastAPI Serverless + Gemini AI</span>
        <span className="text-green-400 flex items-center gap-1 font-medium">
          <ExternalLink className="w-3 h-3" /> Ready for Vercel
        </span>
      </div>
    </div>
    </div>
  );
}
