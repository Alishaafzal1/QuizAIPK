# 🇵🇰 QuizGen AI Pakistan

An AI-powered web application that generates customized Multiple Choice Questions (MCQs) for Pakistani university students (HEC, NUST, FAST, LUMS, PU, UET, GIKI, COMSATS, and CSS candidates) using Google Gemini AI and Streamlit.

---

## 📌 Problem Statement

Pakistani university students preparing for midterms, terminal exams, entry tests (such as NUST NET, FAST NUCES, ECAT, MDCAT), and competitive exams (CSS, PMS) often lack targeted practice MCQs with explanations tailored to local university syllabi. Traditional test banks are static, repetitive, or lack clear step-by-step reasoning. 

**QuizGen AI Pakistan** solves this by leveraging AI to generate instant, customizable quizzes with immediate grading and detailed concept explanations for any subject or topic.

---

## 🔗 Live Demo

- **Live App**: [QuizGen AI Pakistan on Vercel](https://quizgen-ai-pakistan.vercel.app) *(Replace with your actual Vercel deployment URL)*
- **GitHub Repository**: `https://github.com/your-username/quizgen-ai-pakistan`

---

## ✨ Features

- **🎓 Tailored for Pakistani University Syllabi**: Generates subject-specific MCQs for Computer Science, Electrical/Civil Engineering, MBBS/Medicine, Pakistan Studies, Islamic Studies, Calculus, CSS, and Business Administration.
- **⚙️ Customizable Parameters**:
  - **Topic/Subject Name**: Enter any topic (e.g., *Data Structures & Algorithms*, *Pakistan Economy*, *Organic Chemistry*).
  - **Difficulty Scaling**: Choose between **Easy**, **Medium**, and **Hard** levels.
  - **Question Count**: Select between 1 and 20 MCQs per quiz.
- **🤖 Powered by Google Gemini AI**: Fast, intelligent MCQ generation formatted in clean JSON structure.
- **⚡ Interactive Evaluation**: Answer questions on an intuitive Streamlit interface and get instant auto-graded results.
- **💡 Step-by-Step Explanations**: Understand *why* an answer is correct with clear explanation boxes for every question.
- **🚀 One-Click Vercel Ready**: Pre-configured with `vercel.json` for seamless deployment.

---

## 🤖 AI Prompt Used

When generating quizzes, the application sends the following structured prompt to the Gemini API (`google-generativeai`):

```text
Generate {num} MCQs on topic {topic} at {difficulty} level for Pakistani university students. Return in JSON format: [{"question": "...", "options": ["...", "...", "...", "..."], "answer": "...", "explanation": "..."}]
```

---

## 🛠️ Tech Stack

- **Language**: Python 3.10
- **Frontend / Framework**: [Streamlit](https://streamlit.io/) (v1.38.0)
- **AI Model & SDK**: [Google Generative AI](https://pypi.org/project/google-generativeai/) (`google-generativeai` v0.8.3, Gemini 1.5 Flash / 2.0)
- **Environment Management**: `python-dotenv` (v1.0.1)
- **Deployment Platform**: [Vercel](https://vercel.com) via Serverless Python runtime (`vercel.json`)

---

## 🚀 How to Run Locally

### 1. Prerequisites
- Python 3.10 installed on your system.
- A Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/).

### 2. Clone Repository & Navigate
```bash
git clone https://github.com/your-username/quizgen-ai-pakistan.git
cd quizgen-ai-pakistan
```

### 3. Create Virtual Environment & Install Dependencies
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Set Environment Variables
Create a `.env` file in the project root:
```env
GEMINI_API_KEY="your_google_gemini_api_key_here"
```

### 5. Launch the Streamlit App
```bash
streamlit run app.py
```
Open your browser and navigate to `http://localhost:8501`.

---

## 🌐 Deployment Guide (Vercel & Streamlit Cloud)

### 💡 Important Fact: Vercel & React
**Vercel natively supports React!** (In fact, Vercel is the creator of Next.js and the industry leader for hosting React and Vite web applications). When you deploy this repository to Vercel, it hosts the interactive React front-end automatically on its global Edge Network.

---

### Option A: Deploy on Vercel (React Frontend + Python Serverless API)
This codebase is pre-configured with `vercel.json` and `/api/index.py` (FastAPI + Gemini AI) for 100% Vercel compatibility:
1. **Push Code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for QuizGen AI Pakistan"
   git branch -M main
   git remote add origin https://github.com/your-username/quizgen-ai-pakistan.git
   git push -u origin main
   ```
2. **Import into Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/new) and import your GitHub repository.
   - Vercel will automatically build the Vite React SPA and configure the Python serverless runtime for `/api/index.py`.
3. **Set Environment Variable**:
   - In Vercel Project Settings -> **Environment Variables**:
     - Key: `GEMINI_API_KEY`
     - Value: `your_google_gemini_api_key`
4. **Deploy**: Click **Deploy**. Your interactive web app and Python serverless API will be live instantly!

---

### Option B: Deploy Streamlit (`app.py`) on Streamlit Community Cloud
Because Streamlit (`app.py`) relies on persistent WebSocket connections (which can time out on stateless serverless platforms like AWS Lambda / Vercel), the official zero-configuration hosting platform for pure Streamlit UI scripts is **Streamlit Community Cloud**:
1. Go to [share.streamlit.io](https://share.streamlit.io/).
2. Click **New app** and select your GitHub repository.
3. Set Main file path to `app.py`.
4. In **Advanced Settings -> Secrets**, add:
   ```toml
   GEMINI_API_KEY = "your_google_gemini_api_key"
   ```
5. Click **Deploy**!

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
