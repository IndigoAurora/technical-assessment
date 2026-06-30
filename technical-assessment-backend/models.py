from sqlalchemy import Column, Integer, String, JSON
from database import Base

class AssessmentResult(Base):
    __tablename__ = "assessment_results"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    score = Column(Integer)
    answers = Column(JSON)  # This lets you save the full JSON of answers
    status = Column(String)