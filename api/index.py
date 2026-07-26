import os
import json
import re
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai

app = FastAPI(title="QuizGen AI Pakistan API", version="1.0.0")

# Enable CORS for front-end integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuizRequest(BaseModel):
    topic: str = "Operating Systems"
    difficulty: str = "Medium"
    num_questions: int = 5

def clean_and_parse_json(raw_text: str):
    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\n?", "", cleaned, flags=re.IGNORECASE)
        cleaned = re.sub(r"\n?```$", "", cleaned)
    return json.loads(cleaned.strip())

@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "QuizGen AI Pakistan Vercel Serverless API", "python_version": "3.10"}

@app.post("/api/generate")
def generate_quiz(req: QuizRequest):
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY environment variable is not set on Vercel.")
    
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-1.5-flash")
        prompt = (
            f"Generate {req.num_questions} MCQs on topic '{req.topic}' at {req.difficulty} level "
            f"for Pakistani university students (HEC/NUST/FAST/LUMS/PU/UET standards). "
            f'Return in JSON format: [{{"question": "...", "options": ["...", "...", "...", "..."], "answer": "...", "explanation": "..."}}]'
        )
        response = model.generate_content(
            prompt,
            generation_config=genai.GenerationConfig(response_mime_type="application/json")
        )
        quiz_json = clean_and_parse_json(response.text)
        return {"success": True, "topic": req.topic, "difficulty": req.difficulty, "count": len(quiz_json), "data": quiz_json}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
