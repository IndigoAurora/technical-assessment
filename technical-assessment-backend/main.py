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

class QuestionCreate(BaseModel):
    id: str
    title: str
    type: str
    difficulty: str
    marks: int
    statement: str
    constraints: List[str]
    sample_input: str
    sample_output: str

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
def get_assessment(user_id: str, db: Session = Depends(get_db)):

    db_questions = db.query(models.Question).all()

    return {
        "user_id": user_id,
        "assessment_metadata": {
            "duration": 90,
            "total_questions": len(db_questions),
            "passing_score": 70
        },
        "questions": db_questions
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

# --- ADMIN DASHBOARD ROUTES ---

@app.post("/api/admin/questions")
def create_question(question: QuestionCreate, db: Session = Depends(get_db)):
    # Package the incoming data into our SQLAlchemy blueprint
    new_question = models.Question(
        id=question.id,
        title=question.title,
        type=question.type,
        difficulty=question.difficulty,
        marks=question.marks,
        statement=question.statement,
        constraints=question.constraints,
        sample_input=question.sample_input,
        sample_output=question.sample_output
    )
    
    db.add(new_question)
    db.commit()
    db.refresh(new_question)
    
    return {"status": "success", "message": f"Question '{question.title}' added to database!"}

@app.get("/api/admin/dashboard")
def get_dashboard_stats(db: Session = Depends(get_db)):
    total_questions = db.query(models.Question).count()
    total_candidates = db.query(models.AssessmentResult).count()
    
    return {
        "total_candidates": total_candidates,
        "total_assessments": 1, 
        "total_questions": total_questions,
        "today_candidates": total_candidates, 
        "today_assessments": 1,
        "today_questions": total_questions,
        "violations_today": 0 
    }

@app.get("/api/admin/results")
def get_all_results(db: Session = Depends(get_db)):
    all_results = db.query(models.AssessmentResult).all()
    
    if not all_results:
        return {
            "status": "success", 
            "stats": {"total_assessments": 0, "passed": 0, "failed": 0},
            "data": []
        }
    
    passed_count = sum(1 for r in all_results if r.status == "passed_to_interview")
    failed_count = len(all_results) - passed_count
    
    return {
        "status": "success",
        "stats": {
            "total_assessments": len(all_results),
            "passed": passed_count,
            "failed": failed_count
        },
        "data": all_results
    }

@app.get("/api/admin/results/{user_id}")
def get_candidate_details(user_id: str, db: Session = Depends(get_db)):
    candidate_result = db.query(models.AssessmentResult).filter(models.AssessmentResult.user_id == user_id).first()
    
    if not candidate_result:
        return {"status": "error", "message": "Candidate results not found."}
        
    return {
        "status": "success",
        "data": {
            "user_id": candidate_result.user_id,
            "final_score": candidate_result.score,
            "status": candidate_result.status,
            "submitted_code": candidate_result.answers 
        }
    }

@app.get("/api/admin/candidates")
def get_all_candidates(db: Session = Depends(get_db)):
    all_results = db.query(models.AssessmentResult).all()
    
    return {
        "status": "success",
        "total_candidates": len(all_results),
        "data": all_results
    }

@app.get("/api/admin/questions")
def get_all_admin_questions(db: Session = Depends(get_db)):
    all_questions = db.query(models.Question).all()
    
    return {
        "status": "success",
        "total_questions": len(all_questions),
        "data": all_questions
    }