from sqlalchemy import Column, Integer, String, JSON
from database import Base

class AssessmentResult(Base):
    __tablename__ = "assessment_results"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    score = Column(Integer)
    answers = Column(JSON)  # This lets you save the full JSON of answers
    status = Column(String)

class Question(Base):
    __tablename__ = "questions"
    
    # We use String for ID here so you can name them "q1", "q2", etc.
    id = Column(String, primary_key=True, index=True)
    title = Column(String)
    type = Column(String)       # e.g., "coding" or "mcq"
    difficulty = Column(String) # e.g., "Medium"
    marks = Column(Integer)
    statement = Column(String)
    constraints = Column(JSON)  # JSON allows us to save a list of constraints
    sample_input = Column(String)
    sample_output = Column(String)