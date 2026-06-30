from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker

# This is the address to your local Postgres database
# Format: postgresql://username:password@host:port/database_name
# (By default on Mac Postgres.app, your username is your mac username, no password needed)
SQLALCHEMY_DATABASE_URL = "postgresql://akki@localhost/technical_assessment_database"

# The Engine is what actually talks to the database
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# The Session is what you use to make queries (like saving or fetching data)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# The Base is the blueprint we will use to create our database tables later
Base = declarative_base()

# A helper function to open and close the database connection safely
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Add this to the very bottom of database.py
if __name__ == "__main__":
    # If this runs without crashing, the connection works!
    print("Attempting to connect to the database...")
    engine.connect()
    print("Successfully connected to the database!")