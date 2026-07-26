import streamlit as st
import google.generativeai as genai
import os
import json
import re
from dotenv import load_dotenv

# Load environment variables from .env file if available
load_dotenv()

# Configure Streamlit page layout and title
st.set_page_config(
    page_title="QuizGen AI Pakistan",
    page_icon="🇵🇰",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS styling for QuizGen AI Pakistan
st.markdown("""
    <style>
    .main-header {
        color: #006600;
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        text-align: center;
        padding-bottom: 5px;
    }
    .sub-header {
        text-align: center;
        color: #4A5568;
        font-size: 1.1rem;
        margin-bottom: 25px;
    }
    .green-badge {
        background-color: #006600;
        color: white;
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 0.85rem;
        font-weight: 600;
    }
    .quiz-card {
        background-color: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 10px;
        padding: 20px;
        margin-bottom: 20px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    .explanation-box {
        background-color: #EFF6FF;
        border-left: 4px solid #2563EB;
        padding: 12px 16px;
        border-radius: 4px;
        margin-top: 10px;
        font-size: 0.95rem;
    }
    .correct-box {
        background-color: #F0FDF4;
        border-left: 4px solid #16A34A;
        padding: 12px 16px;
        border-radius: 4px;
        margin-top: 10px;
    }
    .incorrect-box {
        background-color: #FEF2F2;
        border-left: 4px solid #DC2626;
        padding: 12px 16px;
        border-radius: 4px;
        margin-top: 10px;
    }
    </style>
""", unsafe_allow_html=True)

# Application Header
st.markdown("<h1 class='main-header'>🇵🇰 QuizGen AI Pakistan</h1>", unsafe_allow_html=True)
st.markdown("<p class='sub-header'>AI-Powered MCQ Generator for Pakistani University Students (HEC, NUST, FAST, LUMS, PU, UET, GIKI)</p>", unsafe_allow_html=True)

# Function to clean and parse Gemini JSON response
def clean_and_parse_json(raw_text):
    """Clean markdown code block wrappers from Gemini output and parse JSON."""
    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\n?", "", cleaned, flags=re.IGNORECASE)
        cleaned = re.sub(r"\n?```$", "", cleaned)
    return json.loads(cleaned.strip())

# Initialize session state variables
if "quiz_data" not in st.session_state:
    st.session_state.quiz_data = None
if "user_answers" not in st.session_state:
    st.session_state.user_answers = {}
if "quiz_submitted" not in st.session_state:
    st.session_state.quiz_submitted = False

# Sidebar configuration and instructions
with st.sidebar:
    st.image("https://img.icons8.com/color/96/pakistan.png", width=64)
    st.title("About QuizGen AI")
    st.info(
        "QuizGen AI Pakistan creates university-level Multiple Choice Questions (MCQs) "
        "tailored for Pakistani curricula including Computer Science, Engineering, Medicine, "
        "CSS, and Islamic/Pakistan Studies."
    )
    
    # API Key check
    api_key = os.environ.get("GEMINI_API_KEY", "")
    if not api_key:
        api_key = st.text_input("Enter Gemini API Key", type="password", help="Get key from Google AI Studio")
        if api_key:
            genai.configure(api_key=api_key)
    else:
        genai.configure(api_key=api_key)
        st.success("✓ Gemini API Key Loaded from Environment")

    st.markdown("---")
    st.markdown("### Quick Topic Presets")
    preset_col1, preset_col2 = st.columns(2)
    with preset_col1:
        if st.button("DSA (FAST/NUST)"):
            st.session_state.preset_topic = "Data Structures & Algorithms"
        if st.button("Pak Affairs"):
            st.session_state.preset_topic = "Pakistan Affairs & History"
    with preset_col2:
        if st.button("Calculus II"):
            st.session_state.preset_topic = "Multivariable Calculus"
        if st.button("OOP in C++"):
            st.session_state.preset_topic = "Object-Oriented Programming C++"

# Main Form Controls using Columns
col1, col2, col3 = st.columns([2, 1, 1])

with col1:
    default_topic = st.session_state.get("preset_topic", "Operating Systems")
    topic = st.text_input("Subject / Topic Name", value=default_topic, placeholder="e.g. Operating Systems, Pakistan Economy, Organic Chemistry")

with col2:
    difficulty = st.selectbox("Difficulty Level", ["Easy", "Medium", "Hard"], index=1)

with col3:
    num_questions = st.number_input("Number of MCQs", min_value=1, max_value=20, value=5, step=1)

# Generate Quiz Button
if st.button("🚀 Generate Quiz", type="primary", use_container_width=True):
    if not topic.strip():
        st.warning("Please enter a subject or topic to generate questions.")
    else:
        # Check API configuration
        current_api_key = os.environ.get("GEMINI_API_KEY", "") or api_key
        if not current_api_key:
            st.error("Missing Gemini API Key. Please provide GEMINI_API_KEY in environment or sidebar.")
        else:
            with st.spinner(f"Generating {num_questions} {difficulty} MCQs on '{topic}' for Pakistani University Level..."):
                try:
                    # Initialize Gemini model
                    model = genai.GenerativeModel('gemini-1.5-flash')
                    
                    # Prompt as specified in rules
                    prompt = f"Generate {num_questions} MCQs on topic {topic} at {difficulty} level for Pakistani university students. Return in JSON format: [{{\"question\": \"...\", \"options\": [\"...\", \"...\", \"...\", \"...\"], \"answer\": \"...\", \"explanation\": \"...\"}}]"
                    
                    response = model.generate_content(
                        prompt,
                        generation_config=genai.GenerationConfig(
                            response_mime_type="application/json",
                            temperature=0.7
                        )
                    )
                    
                    # Clean and parse response
                    quiz_json = clean_and_parse_json(response.text)
                    
                    # Store in session state
                    st.session_state.quiz_data = quiz_json
                    st.session_state.user_answers = {}
                    st.session_state.quiz_submitted = False
                    st.success(f"Successfully generated {len(quiz_json)} questions!")
                except Exception as e:
                    st.error(f"Error generating quiz: {str(e)}")
                    st.info("Tip: Ensure your GEMINI_API_KEY is valid and has access to Gemini API.")

st.markdown("---")

# Display Quiz Questions
if st.session_state.quiz_data:
    st.subheader(f"📝 Quiz: {topic} ({difficulty} Level)")
    
    quiz = st.session_state.quiz_data
    
    # Render Quiz Form / Questions
    for idx, item in enumerate(quiz):
        q_num = idx + 1
        st.markdown(f"<div class='quiz-card'>", unsafe_allow_html=True)
        st.markdown(f"#### Q{q_num}. {item.get('question')}")
        
        options = item.get("options", [])
        
        # Radio button selection
        user_choice = st.radio(
            f"Select your answer for Question {q_num}:",
            options=options,
            key=f"q_{idx}",
            index=None if not st.session_state.quiz_submitted else options.index(st.session_state.user_answers.get(idx)) if st.session_state.user_answers.get(idx) in options else None,
            disabled=st.session_state.quiz_submitted
        )
        
        # Record user answer
        if user_choice and not st.session_state.quiz_submitted:
            st.session_state.user_answers[idx] = user_choice
            
        # Display results after submission
        if st.session_state.quiz_submitted:
            correct_answer = item.get("answer")
            user_selected = st.session_state.user_answers.get(idx)
            explanation = item.get("explanation", "No explanation provided.")
            
            if user_selected == correct_answer:
                st.markdown(f"<div class='correct-box'>✅ <b>Correct!</b> Your answer: <i>{user_selected}</i></div>", unsafe_allow_html=True)
            else:
                st.markdown(f"<div class='incorrect-box'>❌ <b>Incorrect.</b> Your answer: <i>{user_selected if user_selected else 'None selected'}</i><br/>Correct answer: <b>{correct_answer}</b></div>", unsafe_allow_html=True)
                
            st.markdown(f"<div class='explanation-box'>💡 <b>Explanation:</b> {explanation}</div>", unsafe_allow_html=True)
            
        st.markdown("</div>", unsafe_allow_html=True)

    # Action Buttons
    action_col1, action_col2 = st.columns([1, 1])
    
    with action_col1:
        if not st.session_state.quiz_submitted:
            if st.button("📊 Check Answers", type="primary", use_container_width=True):
                st.session_state.quiz_submitted = True
                st.rerun()

    with action_col2:
        if st.button("🔄 Reset / New Quiz", use_container_width=True):
            st.session_state.quiz_data = None
            st.session_state.user_answers = {}
            st.session_state.quiz_submitted = False
            st.rerun()

    # Score summary card on submission
    if st.session_state.quiz_submitted:
        correct_count = 0
        total_q = len(quiz)
        for idx, item in enumerate(quiz):
            if st.session_state.user_answers.get(idx) == item.get("answer"):
                correct_count += 1
                
        percentage = (correct_count / total_q) * 100 if total_q > 0 else 0
        
        st.markdown("---")
        st.markdown("### 🏆 Quiz Results Summary")
        
        score_col1, score_col2, score_col3 = st.columns(3)
        score_col1.metric("Score", f"{correct_count} / {total_q}")
        score_col2.metric("Percentage", f"{percentage:.1f}%")
        
        if percentage >= 80:
            grade = "🌟 Excellent (A Grade)"
        elif percentage >= 60:
            grade = "👍 Good Job (B Grade)"
        elif percentage >= 50:
            grade = "📈 Satisfactory (Pass)"
        else:
            grade = "⚠️ Needs Improvement"
            
        score_col3.metric("Grade", grade)
        st.progress(percentage / 100)

# Footer
st.markdown("---")
st.markdown(
    "<div style='text-align: center; color: #718096; font-size: 0.85rem;'>"
    "QuizGen AI Pakistan • Built for Pakistani University Students • Powered by Google Gemini & Streamlit"
    "</div>",
    unsafe_allow_html=True
)
