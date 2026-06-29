from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

"""PYDANTIC MODELS!!!"""
class Answer(BaseModel):
    question_id: str
    answer: Optional[str] = None #multiple choice
    code: Optional[str] = None #for coding questions

class AssessmentSubmission(BaseModel):
    user_id: str
    answers: List[Answer]


"""ROUTES!!!!!!!!"""

@app.get("/")
def read_root():
    return {"status": "Backend is running!"}

# candidate fetches their assessment
@app.get("/api/assessment/{user_id}")
def get_assessment(user_id: str):
    return {
        "user_id": user_id,
        "assessment_metadata": {
            "duration": 90,
            "total_questions": 1,
            "passing_score": 70
        },
        "questions": [
            {
                "id": "q1",
                "title": "Reverse a String",
                "type": "coding",
                "difficulty": "Medium",
                "marks": 10,
                "statement": "Write a function that reverses a given string.",
                "constraints": ["String length <= 10^5", "String contains only alphanumeric characters."],
                "sample_input": "'hello'",
                "sample_output": "'olleh'"
            }
        ]
    }

# the POST route!
@app.post("/api/submit")
def submit_assessment(submission: AssessmentSubmission):
    # In the future, we will save this to PostgreSQL here, for now, we just print it in vscode to see if it works
    print(f"Received submission from User: {submission.user_id}")
    print(f"Answers provided: {len(submission.answers)}")
    
    return {"status": "success", "message": "Assessment submitted for evaluation."}