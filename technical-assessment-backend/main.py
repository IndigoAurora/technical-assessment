from fastapi import FastAPI

app = FastAPI()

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