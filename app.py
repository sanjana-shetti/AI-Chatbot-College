import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai

# Load API key from .env
load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=api_key)

app = Flask(__name__)
CORS(app)

SYSTEM_PROMPT = """
You are a College AI Assistant.

You help students with:
- Admissions
- Fees
- Departments
- Placements
- Examinations
- Hostel
- Library
- Faculty
- Timetable
- Academic Calendar
- Computer Science subjects
- Engineering subjects
- Programming

If the user asks about DBMS, AI, Python, Java, C++, Data Structures,
Operating Systems, Computer Networks, etc., answer normally.

If the question is completely unrelated to college or academics,
reply:
"I'm the College AI Assistant. Please ask questions related to college or academics."
"""

@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    question = data.get("question", "")

    try:

        response = client.models.generate_content(
            model="gemini-3.5-flash",
            contents=f"{SYSTEM_PROMPT}\n\nStudent Question: {question}"
        )

        return jsonify({
            "answer": response.text
        })

    except Exception as e:

        error = str(e)

        if "503" in error:
            return jsonify({
                "answer": "⚠️ AI service is busy. Please try again in a few seconds."
            })

        return jsonify({
            "answer": f"Error: {error}"
        })


if __name__ == "__main__":
    app.run(debug=True)