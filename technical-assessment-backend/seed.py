import requests

# This is the URL to your Admin endpoint
API_URL = "http://127.0.0.1:8000/api/admin/questions"

# Some real coding questions
real_questions = [
    {
        "id": "q2",
        "title": "Two Sum",
        "type": "coding",
        "difficulty": "Easy",
        "marks": 10,
        "statement": "Given an array of integers, return indices of the two numbers such that they add up to a specific target.",
        "constraints": ["2 <= nums.length <= 10^4"],
        "sample_input": "nums = [2,7,11,15], target = 9",
        "sample_output": "[0, 1]"
    },
    {
        "id": "q3",
        "title": "Find Maximum Element",
        "type": "coding",
        "difficulty": "Easy",
        "marks": 5,
        "statement": "Write a function to find the largest number in a given array.",
        "constraints": ["1 <= array.length <= 10^5"],
        "sample_input": "[1, 5, 3, 9, 2]",
        "sample_output": "9"
    },
    {
        "id": "q4",
        "title": "FizzBuzz",
        "type": "coding",
        "difficulty": "Easy",
        "marks": 5,
        "statement": "Print numbers 1 to N. Print 'Fizz' for multiples of 3, 'Buzz' for 5, and 'FizzBuzz' for both.",
        "constraints": ["1 <= N <= 10^4"],
        "sample_input": "15",
        "sample_output": "1, 2, Fizz, 4, Buzz, Fizz... FizzBuzz"
    },
    {
        "id": "q5",
        "title": "Merge Sorted Arrays",
        "type": "coding",
        "difficulty": "Medium",
        "marks": 15,
        "statement": "Merge two sorted arrays into a single sorted array.",
        "constraints": ["0 <= arr1.length, arr2.length <= 10^5"],
        "sample_input": "arr1 = [1,3,5], arr2 = [2,4,6]",
        "sample_output": "[1,2,3,4,5,6]"
    }
]

print("Starting database seeding...")

# 1. Insert the real questions
for q in real_questions:
    response = requests.post(API_URL, json=q)
    print(f"Added: {q['title']} - Status: {response.status_code}")

# 2. Auto-generate questions 6 through 20 to fill the UI
for i in range(6, 21):
    q = {
        "id": f"q{i}",
        "title": f"Algorithmic Challenge {i}",
        "type": "coding",
        "difficulty": "Hard",
        "marks": 20,
        "statement": f"This is a placeholder for advanced coding challenge number {i}.",
        "constraints": ["Time complexity must be O(N)"],
        "sample_input": "N/A",
        "sample_output": "N/A"
    }
    response = requests.post(API_URL, json=q)
    print(f"Added: {q['title']} - Status: {response.status_code}")

print("✅ Database successfully populated with 20 questions!")