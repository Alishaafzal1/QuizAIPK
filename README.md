# 🇵🇰 QuizGen AI Pakistan (Pure HTML + Python Serverless Architecture)

An AI-powered web application that generates customized Multiple Choice Questions (MCQs) for Pakistani university students (HEC, NUST, FAST, LUMS, PU, UET, GIKI, COMSATS, and CSS candidates) using Google Gemini AI, pure HTML5/Tailwind CSS, and Python FastAPI Serverless backend.

---

## 📌 Problem Statement

Pakistani university students preparing for midterms, terminal exams, entry tests (such as NUST NET, FAST NUCES, ECAT, MDCAT), and competitive exams (CSS, PMS) often lack targeted practice MCQs with explanations tailored to local university syllabi. Traditional test banks are static, repetitive, or lack clear step-by-step reasoning. 

**QuizGen AI Pakistan** solves this by leveraging AI to generate instant, customizable quizzes with immediate grading and detailed concept explanations for any subject or topic.

---

## 🔗 Live Demo & Architecture

- **Architecture**: **Zero Streamlit Dependency** — Converted to 100% pure HTML5 + Tailwind CSS + Vanilla JS (`/static/index.html`) communicating with a stateless Python FastAPI Serverless backend (`/api/index.py`).
- **Live Deploy**: Fully ready for 1-Click deployment on Vercel's global Edge & Serverless network.

---

## ✨ Features

- **🎓 Tailored for Pakistani University Syllabi**: Generates subject-specific MCQs for Computer Science, Electrical/Civil Engineering, MBBS/Medicine, Pakistan Studies, Islamic Studies, Calculus, CSS, and Business Administration.
- **⚙️ Customizable Parameters**:
  - **Topic/Subject Name**: Enter any topic (e.g., *Data Structures & Algorithms*, *Pakistan Economy*, *Organic Chemistry*).
  - **Difficulty Scaling**: Choose between **Easy**, **Medium**, and **Hard** levels.
  - **Question Count**: Select between 1 and 20 MCQs per quiz.
- **🤖 Powered by Google Gemini AI**: Fast, intelligent MCQ generation formatted in clean JSON structure.
- **⚡ Interactive Evaluation**: Answer questions on an intuitive HTML5 interface and get instant auto-graded results.
- **💡 Step-by-Step Explanations**: Understand *why* an answer is correct with clear explanation boxes for every question.
- **🚀 One-Click Vercel Ready**: Pre-configured with `vercel.json` for seamless zero-config serverless deployment.

---

## 🤖 AI Prompt Used

When generating quizzes, the application sends the following structured prompt to the Gemini API (`google-generativeai`):

```text
Generate {num} MCQs on topic {topic} at {difficulty} level for Pakistani university students. Return in JSON format: [{"question": "...", "options": ["...", "...", "...", "..."], "answer": "...", "explanation": "..."}]
```

---

## 🛠️ Tech Stack (Zero Streamlit Dependency)

- **Language**: Python 3.10
- **Frontend / UI**: Pure HTML5, Tailwind CSS (via CDN), Vanilla JavaScript (`/static/index.html`)
- **Backend API**: FastAPI (v0.115.0) + Uvicorn (`/api/index.py`, `/main.py`)
- **AI Model & SDK**: [Google Generative AI](https://pypi.org/project/google-generativeai/) (`google-generativeai` v0.8.3, Gemini 1.5 Flash)
- **Deployment Platform**: [Vercel](https://vercel.com) via Serverless Python runtime (`vercel.json`)

---

## 🚀 How to Run Locally on Your Laptop

### 1. Prerequisites
- Python 3.10+ installed on your system.
- A Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/).

### 2. Clone Repository & Navigate
```bash
git clone https://github.com/your-username/quizgen-ai-pakistan.git
cd quizgen-ai-pakistan
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Set Environment Variable
```bash
export GEMINI_API_KEY="your_google_gemini_api_key_here" # On Windows PowerShell: $env:GEMINI_API_KEY="your_key"
```

### 5. Launch Local Server
```bash
python main.py
```
Open your browser and navigate to `http://localhost:8000`!

---

## 🌐 How to Deploy on Vercel (1-Click Ready)

Because we have removed Streamlit and converted the frontend to pure HTML/CSS/JS with a stateless Python Serverless API, this repository is **100% natively compatible with Vercel**:

1. **Push Code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Pure HTML + Python Serverless"
   git branch -M main
   git remote add origin https://github.com/your-username/quizgen-ai-pakistan.git
   git push -u origin main
   ```
2. **Import into Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/new) and import your GitHub repository.
   - **IMPORTANT FOR VERCEL SETTINGS**: When configuring the project, set **Framework Preset** to **Other** (or **None**). If your project previously had Streamlit settings or an old build command, go to **Settings -> General** in Vercel, scroll to **Build & Development Settings**, toggle **Override** OFF, and leave Build Command / Output Directory empty!
   - Vercel will automatically detect `vercel.json`, serving `/static/index.html` at root and `/api/index.py` as a stateless Python serverless function!
3. **Set Environment Variable on Vercel**:
   - In Vercel Project Settings -> **Environment Variables**:
     - Key: `GEMINI_API_KEY`
     - Value: `your_google_gemini_api_key`
4. **Deploy**: Click **Deploy**. Your app will be live globally within 30 seconds!

---

## 📸 Screenshots & UI Design

### 1. Main Form Controls
Input Topic Name, Difficulty Level (Easy / Medium / Hard), and Number of Questions (1-20). Quick topic presets available for FAST, NUST, LUMS, PU, and UET students.

### 2. Generated MCQs
Interactive question cards with custom radio buttons and clean green/white Pakistani accent header.

### 3. Instant Grading & Explanations
Instant performance card with score percentage, grade badges, correct vs incorrect status, and blue highlight explanation callouts.

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
