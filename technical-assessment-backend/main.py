from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
#new imports
import models
from database import engine, get_db
from sqlalchemy.orm import Session

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # Kajal's exact React URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)# this build the tables from models.py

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
def submit_assessment(submission: AssessmentSubmission, db: Session = Depends(get_db)):

    total_score = 0
    feedback = "Good effort!"

    total_score = len(submission.answers) * 10 
    
    if total_score > 50:
        status = "passed_to_interview"
        feedback = f"Excellent work! You scored {total_score}. Moving to interview stage."
    else:
        status = "failed"
        feedback = f"You scored {total_score}. Please study and try again."
    
    # answers list into a standard dictionary so JSON can store it and it is saved to database!!
    new_result = models.AssessmentResult(
        user_id=submission.user_id,
        score=total_score,
        answers=[answer.dict() for answer in submission.answers], 
        status=status
    )
    
    db.add(new_result)
    db.commit()
    db.refresh(new_result)
    
    return {"status": "success", "message": "Assessment graded and saved!"}

# THE RESULTS ENDPOINT
@app.get("/api/results/{user_id}")
def get_results(user_id: str, db: Session = Depends(get_db)):
    
    # Search the database for the specific user's results
    result = db.query(models.AssessmentResult).filter(models.AssessmentResult.user_id == user_id).first()
    
    if not result:
        return {"error": "No results found for this user."}
        
    return {
        "user_id": result.user_id,
        "score": result.score,
        "status": result.status,
        "feedback": "Test evaluated successfully based on rubric."
    }