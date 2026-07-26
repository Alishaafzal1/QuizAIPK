import os
import uvicorn
from fastapi.responses import FileResponse
from api.index import app

@app.get("/")
def serve_home():
    html_path = os.path.join(os.path.dirname(__file__), "static", "index.html")
    if os.path.exists(html_path):
        return FileResponse(html_path)
    return {"status": "ok", "message": "QuizGen AI Pakistan Server Running. Place index.html in /static/"}

if __name__ == "__main__":
    print("🇵🇰 Starting QuizGen AI Pakistan (HTML + Python Serverless Architecture)...")
    print("🌐 Open http://localhost:8000 in your web browser!")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
